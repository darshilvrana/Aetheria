import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { apiClient, setStoredAuthToken } from '../services/api';
import { DEFAULT_READER_PREFS, normalizeReaderPrefs } from '../data/readerOptions';

const PROGRESS_KEY = 'aetheria_reading_progress_v1';
const READER_PREFS_KEY = 'aetheria_reader_prefs_v1';

function loadLocalPrefs() {
  if (typeof window === 'undefined') return DEFAULT_READER_PREFS;
  try {
    const raw = JSON.parse(window.localStorage.getItem(READER_PREFS_KEY) || '{}');
    return normalizeReaderPrefs(raw);
  } catch {
    return DEFAULT_READER_PREFS;
  }
}

export function loadLocalProgressMap() {
  if (typeof window === 'undefined') return {};
  try {
    const parsed = JSON.parse(window.localStorage.getItem(PROGRESS_KEY) || '{}');
    if (!parsed || typeof parsed !== 'object') return {};
    return parsed;
  } catch {
    return {};
  }
}

async function mergeGuestReadingProgress() {
  try {
    const parsed = loadLocalProgressMap();
    const entries = {};
    for (const [chapterIdStr, val] of Object.entries(parsed)) {
      const chapterId = Number(chapterIdStr);
      if (!Number.isInteger(chapterId) || chapterId <= 0) continue;
      if (typeof val === 'number' && Number.isFinite(val)) {
        entries[chapterId] = { percent: Math.min(100, Math.max(0, Math.round(val))) };
      } else if (val && typeof val === 'object' && Number.isFinite(Number(val.percent))) {
        entries[chapterId] = {
          percent: Math.min(100, Math.max(0, Math.round(Number(val.percent)))),
          scrollY: Number.isFinite(Number(val.scrollY)) ? Math.max(0, Math.round(Number(val.scrollY))) : 0,
          paragraphIndex: Number.isFinite(Number(val.paragraphIndex)) ? Math.max(0, Math.round(Number(val.paragraphIndex))) : 0,
          sectionId: val.sectionId || null,
          sectionTitle: val.sectionTitle || null,
          updatedAt: Number(val.updatedAt) || Date.now(),
        };
      }
    }

    if (Object.keys(entries).length > 0) {
      await apiClient.mergeProgress(entries);
    }
  } catch {
    // Non-fatal: preserve local guest storage
  }
}

const AuthContext = createContext({
  user: null,
  loading: false,
  authModalOpen: false,
  authModalMode: 'login',
  continueReading: null,
  lastReadChapter: null,
  lastOpenedChapter: null,
  lastCompletedChapter: null,
  streak: { currentStreak: 0, longestStreak: 0, totalReadingSeconds: 0 },
  readerPrefs: DEFAULT_READER_PREFS,
  libraryItems: [],
  unreadNotifications: 0,
  lastRecoveryCode: '',
  openAuthModal: () => {},
  closeAuthModal: () => {},
  clearRecoveryCode: () => {},
  login: async () => {},
  register: async () => {},
  logout: async () => {},
  refreshUser: async () => {},
  refreshReaderSummary: async () => {},
  updateUserLocal: () => {},
  updateReaderPrefs: () => {},
  isSavedInLibrary: () => false,
  toggleLibraryItem: async () => {},
});

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState('login');
  const [lastRecoveryCode, setLastRecoveryCode] = useState('');

  const [continueReading, setContinueReading] = useState(null);
  const [lastReadChapter, setLastReadChapter] = useState(null);
  const [lastOpenedChapter, setLastOpenedChapter] = useState(null);
  const [lastCompletedChapter, setLastCompletedChapter] = useState(null);
  const [streak, setStreak] = useState({ currentStreak: 0, longestStreak: 0, totalReadingSeconds: 0 });
  const [readerPrefs, setReaderPrefs] = useState(loadLocalPrefs);
  const [libraryItems, setLibraryItems] = useState([]);
  const [unreadNotifications, setUnreadNotifications] = useState(0);
  const prefSyncTimerRef = useRef(null);

  const hydrateAuthenticatedReaderState = useCallback(async () => {
    try {
      const [contRes, prefsRes, libRes, notifRes] = await Promise.allSettled([
        apiClient.getContinueReading(),
        apiClient.getReadingPreferences(),
        apiClient.getLibrary(),
        apiClient.getNotifications(),
      ]);

      if (contRes.status === 'fulfilled' && contRes.value) {
        setContinueReading(contRes.value.continueReading || null);
        setLastReadChapter(contRes.value.lastReadChapter || null);
        setLastOpenedChapter(contRes.value.lastOpenedChapter || null);
        setLastCompletedChapter(contRes.value.lastCompletedChapter || null);
        if (contRes.value.streak) setStreak(contRes.value.streak);
      }

      if (prefsRes.status === 'fulfilled' && prefsRes.value?.preferences) {
        const normalized = normalizeReaderPrefs(prefsRes.value.preferences);
        setReaderPrefs(normalized);
        try {
          window.localStorage.setItem(READER_PREFS_KEY, JSON.stringify(normalized));
        } catch {
          // Ignore storage write issue
        }
      }

      if (libRes.status === 'fulfilled' && Array.isArray(libRes.value?.items)) {
        setLibraryItems(libRes.value.items);
      }

      if (notifRes.status === 'fulfilled' && Array.isArray(notifRes.value?.notifications)) {
        setUnreadNotifications(notifRes.value.notifications.filter((n) => !n.isRead).length);
      }
    } catch {
      // Non-fatal background sync
    }
  }, []);

  const refreshUser = useCallback(async () => {
    try {
      const data = await apiClient.getMe();
      setUser(data.user || null);
      if (data.user) {
        await hydrateAuthenticatedReaderState();
      }
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, [hydrateAuthenticatedReaderState]);

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  const openAuthModal = useCallback((mode = 'login') => {
    setAuthModalMode(mode);
    setAuthModalOpen(true);
  }, []);

  const closeAuthModal = useCallback(() => {
    setAuthModalOpen(false);
  }, []);

  const login = useCallback(
    async ({ email, password, rememberMe = false }) => {
      const res = await apiClient.login({ email, password, rememberMe });
      if (res.token) setStoredAuthToken(res.token, rememberMe);
      setUser(res.user);
      await mergeGuestReadingProgress();
      await hydrateAuthenticatedReaderState();
      setAuthModalOpen(false);
      return res;
    },
    [hydrateAuthenticatedReaderState]
  );

  const register = useCallback(
    async ({ username, displayName, email, password, rememberMe = true, adminCode }) => {
      const res = await apiClient.register({
        username,
        displayName,
        email,
        password,
        rememberMe,
        adminCode,
      });
      if (res.token) setStoredAuthToken(res.token, rememberMe);
      if (res.recoveryCode) setLastRecoveryCode(res.recoveryCode);
      setUser(res.user);
      await mergeGuestReadingProgress();
      await hydrateAuthenticatedReaderState();
      setAuthModalOpen(false);
      return res;
    },
    [hydrateAuthenticatedReaderState]
  );

  const logout = useCallback(async () => {
    try {
      await apiClient.logout();
    } catch {
      // Ignore network failures when clearing local session
    }
    setStoredAuthToken('');
    setUser(null);
    setContinueReading(null);
    setLastReadChapter(null);
    setLastOpenedChapter(null);
    setLastCompletedChapter(null);
    setLibraryItems([]);
    setUnreadNotifications(0);
    setLastRecoveryCode('');
  }, []);

  const updateUserLocal = useCallback((nextUser) => {
    setUser(nextUser);
  }, []);

  const updateReaderPrefs = useCallback(
    (updater) => {
      setReaderPrefs((prev) => {
        const rawNext = typeof updater === 'function' ? updater(prev) : { ...prev, ...updater };
        const next = normalizeReaderPrefs(rawNext);
        try {
          window.localStorage.setItem(READER_PREFS_KEY, JSON.stringify(next));
        } catch {
          // Ignore quota issues
        }
        if (user) {
          clearTimeout(prefSyncTimerRef.current);
          prefSyncTimerRef.current = setTimeout(() => {
            apiClient.saveReadingPreferences(next).catch(() => {});
          }, 300);
        }
        return next;
      });
    },
    [user]
  );

  const libraryLookup = useMemo(() => {
    const set = new Set();
    for (const item of libraryItems) {
      set.add(`${item.itemType}:${item.itemId}`);
    }
    return set;
  }, [libraryItems]);

  const isSavedInLibrary = useCallback(
    (itemType, itemId) => libraryLookup.has(`${itemType}:${String(itemId)}`),
    [libraryLookup]
  );

  const toggleLibraryItem = useCallback(
    async ({ itemType, itemId, title, subtitle = '', href, meta = {} }) => {
      if (!user) {
        openAuthModal('login');
        return { requiresAuth: true, saved: false };
      }
      const key = `${itemType}:${String(itemId)}`;
      const exists = libraryLookup.has(key);
      if (exists) {
        await apiClient.removeFromLibrary(itemType, String(itemId));
        setLibraryItems((prev) =>
          prev.filter((it) => !(it.itemType === itemType && it.itemId === String(itemId)))
        );
        return { saved: false };
      }
      const res = await apiClient.addToLibrary({
        itemType,
        itemId: String(itemId),
        title,
        subtitle,
        href,
        meta,
      });
      if (res?.item) {
        setLibraryItems((prev) => [res.item, ...prev]);
      }
      return { saved: true };
    },
    [user, libraryLookup, openAuthModal]
  );

  const refreshReaderSummary = useCallback(async () => {
    if (!user) return;
    await hydrateAuthenticatedReaderState();
  }, [user, hydrateAuthenticatedReaderState]);

  const value = useMemo(
    () => ({
      user,
      loading,
      authModalOpen,
      authModalMode,
      continueReading,
      lastReadChapter,
      lastOpenedChapter,
      lastCompletedChapter,
      streak,
      readerPrefs,
      libraryItems,
      unreadNotifications,
      setUnreadNotifications,
      lastRecoveryCode,
      clearRecoveryCode: () => setLastRecoveryCode(''),
      openAuthModal,
      closeAuthModal,
      login,
      register,
      logout,
      refreshUser,
      refreshReaderSummary,
      updateUserLocal,
      updateReaderPrefs,
      isSavedInLibrary,
      toggleLibraryItem,
    }),
    [
      user,
      loading,
      authModalOpen,
      authModalMode,
      continueReading,
      lastReadChapter,
      lastOpenedChapter,
      lastCompletedChapter,
      streak,
      readerPrefs,
      libraryItems,
      unreadNotifications,
      lastRecoveryCode,
      openAuthModal,
      closeAuthModal,
      login,
      register,
      logout,
      refreshUser,
      refreshReaderSummary,
      updateUserLocal,
      updateReaderPrefs,
      isSavedInLibrary,
      toggleLibraryItem,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
