import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { apiClient, setStoredAuthToken } from '../services/api';

const AuthContext = createContext({
  user: null,
  loading: false,
  authModalOpen: false,
  authModalMode: 'login',
  openAuthModal: () => {},
  closeAuthModal: () => {},
  login: async () => {},
  register: async () => {},
  logout: async () => {},
  refreshUser: async () => {},
});

const PROGRESS_KEY = 'aetheria_reading_progress_v1';

async function mergeGuestReadingProgress() {
  try {
    const raw = window.localStorage.getItem(PROGRESS_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return;
    const entries = Object.entries(parsed)
      .map(([chapterId, percent]) => ({
        chapterId: Number(chapterId),
        percent: Number(percent),
      }))
      .filter((item) => Number.isInteger(item.chapterId) && item.chapterId > 0 && Number.isFinite(item.percent));

    if (entries.length > 0) {
      await apiClient.mergeProgress(entries);
    }
  } catch {
    // Non-fatal: keep guest localStorage intact
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState('login');

  const refreshUser = useCallback(async () => {
    try {
      const data = await apiClient.getMe();
      setUser(data.user || null);
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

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

  const login = useCallback(async ({ email, password }) => {
    const res = await apiClient.login({ email, password });
    if (res.token) setStoredAuthToken(res.token);
    setUser(res.user);
    await mergeGuestReadingProgress();
    setAuthModalOpen(false);
    return res.user;
  }, []);

  const register = useCallback(async ({ username, email, password, adminCode }) => {
    const res = await apiClient.register({ username, email, password, adminCode });
    if (res.token) setStoredAuthToken(res.token);
    setUser(res.user);
    await mergeGuestReadingProgress();
    setAuthModalOpen(false);
    return res.user;
  }, []);

  const logout = useCallback(async () => {
    try {
      await apiClient.logout();
    } catch {
      // Ignore network failures when clearing local session
    }
    setStoredAuthToken('');
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        authModalOpen,
        authModalMode,
        openAuthModal,
        closeAuthModal,
        login,
        register,
        logout,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
