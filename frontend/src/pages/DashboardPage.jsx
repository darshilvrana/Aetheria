import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  BookOpen,
  Bookmark,
  History,
  Award,
  SlidersHorizontal,
  Bell,
  Settings,
  Flame,
  Clock,
  CheckCircle2,
  Trash2,
  ChevronRight,
  Crown,
  Shield,
  Sword,
  Globe,
  Sparkles,
  LogOut,
  FileEdit,
  AlertCircle,
  Check,
  LayoutDashboard,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { apiClient } from '../services/api';
import { CANONICAL_PLAYER_RANKS } from '../data/playerProgression';
import {
  FONT_FAMILY_OPTIONS,
  FONT_SIZE_STEPS,
  LINE_SPACING_OPTIONS,
  READER_BG_COLORS,
  READER_THEMES,
  READING_WIDTH_OPTIONS,
} from '../data/readerOptions';
import { UserAvatar } from '../components/ui/UserAvatar';
import { DashboardSettingsTab } from '../components/dashboard/DashboardSettingsTab';

const TABS = [
  { id: 'overview', label: 'Archive Overview', icon: LayoutDashboard },
  { id: 'library', label: 'Personal Library', icon: Bookmark },
  { id: 'history', label: 'Reading History', icon: History },
  { id: 'achievements', label: 'Achievements & Stats', icon: Award },
  { id: 'preferences', label: 'Reader Preferences', icon: SlidersHorizontal },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'settings', label: 'Account Settings', icon: Settings },
];

function formatDuration(seconds = 0) {
  const s = Math.max(0, Number(seconds) || 0);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  if (h > 0) return `${h}h ${m}m`;
  if (m > 0) return `${m}m`;
  return `${s}s`;
}

export function DashboardPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = TABS.some((t) => t.id === searchParams.get('tab'))
    ? searchParams.get('tab')
    : 'overview';
  const [activeTab, setActiveTab] = useState(initialTab);
  const [libraryFilter, setLibraryFilter] = useState('all'); // 'all' | 'reading' | 'completed' | 'bookmarks' | 'character' | 'kingdom' | 'artifact' | 'lore'
  const [notifFilter, setNotifFilter] = useState('all');

  const {
    user,
    logout,
    readerPrefs,
    updateReaderPrefs,
    refreshReaderSummary,
    setUnreadNotifications,
  } = useAuth();

  const [dashboard, setDashboard] = useState(null);
  const [loadingDash, setLoadingDash] = useState(true);
  const [dashError, setDashError] = useState('');

  useEffect(() => {
    const paramTab = searchParams.get('tab');
    if (paramTab && TABS.some((t) => t.id === paramTab)) {
      setActiveTab(paramTab);
    }
  }, [searchParams]);

  const selectTab = (tabId) => {
    setActiveTab(tabId);
    setSearchParams(tabId === 'overview' ? {} : { tab: tabId });
  };

  const fetchDashboard = useCallback(async (signal) => {
    setLoadingDash(true);
    setDashError('');
    try {
      const data = await apiClient.getDashboard(signal);
      setDashboard(data);
      if (Array.isArray(data?.notifications)) {
        setUnreadNotifications(data.notifications.filter((n) => !n.isRead).length);
      }
    } catch (err) {
      if (err.name === 'AbortError') return;
      setDashError(err.message || 'Unable to load your personal Aetheria archive.');
    } finally {
      setLoadingDash(false);
    }
  }, [setUnreadNotifications]);

  useEffect(() => {
    document.title = `${user?.displayName || user?.username || 'Reader'} Archive | Aetheria`;
    const controller = new AbortController();
    fetchDashboard(controller.signal);
    return () => controller.abort();
  }, [fetchDashboard, user?.displayName, user?.username]);

  const unlockedAchievements = useMemo(
    () => (dashboard?.achievements || []).filter((a) => a.unlocked),
    [dashboard]
  );
  const latestTitle =
    unlockedAchievements.length > 0
      ? unlockedAchievements[unlockedAchievements.length - 1].readerTitle
      : 'Initiate Reader';

  const commandRank = useMemo(() => {
    const idx = dashboard?.progression?.currentRankIndex ?? 0;
    return CANONICAL_PLAYER_RANKS[idx] || CANONICAL_PLAYER_RANKS[0];
  }, [dashboard]);

  const stats = dashboard?.stats || {};
  const continueItem = dashboard?.continueReading || null;
  const lastRead = dashboard?.lastReadChapter || null;
  const lastOpened = dashboard?.lastOpenedChapter || null;
  const lastCompleted = dashboard?.lastCompletedChapter || null;

  const progressList = dashboard?.progressList || [];
  const currentlyReadingChapters = progressList.filter((p) => !p.isCompleted && p.percent > 0);
  const completedChapters = progressList.filter((p) => p.isCompleted);
  const bookmarks = dashboard?.bookmarks || [];
  const libraryItems = dashboard?.libraryItems || [];
  const notifications = dashboard?.notifications || [];

  const handleToggleChapterComplete = async (chapterId, nextCompleted) => {
    try {
      await apiClient.setChapterComplete(chapterId, nextCompleted);
      await Promise.all([fetchDashboard(), refreshReaderSummary()]);
    } catch {
      // Ignore error
    }
  };

  const handleRemoveBookmark = async (chapterId) => {
    try {
      await apiClient.deleteBookmark(chapterId);
      fetchDashboard();
    } catch {
      // Ignore
    }
  };

  const handleRemoveLibrary = async (itemType, itemId) => {
    try {
      await apiClient.removeFromLibrary(itemType, itemId);
      await Promise.all([fetchDashboard(), refreshReaderSummary()]);
    } catch {
      // Ignore
    }
  };

  const handleMarkAllRead = async () => {
    try {
      await apiClient.markAllNotificationsRead();
      setUnreadNotifications(0);
      fetchDashboard();
    } catch {
      // Ignore
    }
  };

  if (loadingDash && !dashboard) {
    return (
      <main className="min-h-screen bg-void-950 text-white pt-28 pb-20 px-4">
        <div className="max-w-5xl mx-auto p-12 rounded-2xl bg-void-900 border border-gray-800 text-center space-y-3">
          <div className="w-9 h-9 mx-auto rounded-full border-2 border-gold-500/30 border-t-gold-400 animate-spin" />
          <p className="font-mono text-xs uppercase tracking-widest text-gold-400">
            Synchronizing Your Personal Archive...
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-void-950 text-slate-100 pt-24 pb-20 px-4 sm:px-6 lg:px-10">
      <div className="max-w-7xl mx-auto space-y-6">
        {dashError && (
          <div className="p-4 rounded-xl bg-rose-950/35 border border-rose-500/45 flex items-center gap-2 text-xs text-rose-200">
            <AlertCircle className="w-4 h-4 text-rose-400" />
            <span>{dashError}</span>
          </div>
        )}

        {/* Premium Personal Archive Header */}
        <section className="rounded-3xl p-[1px] bg-gradient-to-r from-gold-500/40 via-emerald-500/25 to-gold-500/40 shadow-2xl">
          <div className="rounded-3xl bg-void-900/95 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-start sm:items-center gap-4 sm:gap-5">
              <UserAvatar user={dashboard?.user || user} size="xl" />
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-gold-500/15 border border-gold-500/40 text-[10.5px] font-mono font-bold text-gold-300 uppercase">
                    {latestTitle}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-[10.5px] font-mono text-emerald-300 font-bold">
                    {commandRank.title}
                  </span>
                  {user?.emailVerified ? (
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-[10px] font-mono text-emerald-400">
                      Email Verified
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => selectTab('settings')}
                      className="px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/40 text-[10px] font-mono text-amber-300 hover:bg-amber-500/25 cursor-pointer"
                    >
                      Verify Email →
                    </button>
                  )}
                </div>

                <h1 className="font-serif text-2xl sm:text-3xl font-extrabold text-white truncate">
                  {dashboard?.user?.displayName || user?.displayName || user?.username}
                </h1>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-gray-400">
                  <span>@{user?.username}</span>
                  <span>•</span>
                  <span>{user?.email}</span>
                  {user?.country && (
                    <>
                      <span>•</span>
                      <span>{user.country}</span>
                    </>
                  )}
                  <span>•</span>
                  <span>Joined {new Date(user?.createdAt || Date.now()).toLocaleDateString()}</span>
                </div>

                {user?.bio && (
                  <p className="text-xs text-gray-300 font-sans max-w-2xl pt-1 leading-relaxed">
                    {user.bio}
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              {continueItem && (
                <Link
                  to={`/chapters/${continueItem.chapterId}?resume=1`}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-amber-500 via-gold-500 to-amber-400 text-void-950 font-serif font-extrabold text-xs uppercase tracking-wider shadow-[0_0_24px_rgba(245,158,11,0.35)] hover:brightness-110 transition-all"
                >
                  <BookOpen className="w-4 h-4" />
                  Continue Reading
                </Link>
              )}

              {user?.role === 'admin' && (
                <Link
                  to="/admin"
                  className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-void-950 border border-gold-500/40 text-gold-300 hover:bg-gold-500/15 font-mono text-xs uppercase"
                >
                  <FileEdit className="w-4 h-4" /> CMS
                </Link>
              )}

              <button
                type="button"
                onClick={logout}
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-void-950 border border-gray-800 hover:border-rose-500/45 text-gray-300 hover:text-rose-300 font-mono text-xs uppercase cursor-pointer transition-colors"
              >
                <LogOut className="w-4 h-4" /> Sign Out
              </button>
            </div>
          </div>
        </section>

        {/* Responsive Shell: Sidebar + Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Desktop Navigation Sidebar */}
          <aside className="lg:col-span-3 lg:sticky lg:top-24 space-y-2">
            <div className="flex lg:flex-col overflow-x-auto lg:overflow-visible gap-1.5 pb-2 lg:pb-0">
              {TABS.map((t) => {
                const Icon = t.icon;
                const active = activeTab === t.id;
                const unreadCount =
                  t.id === 'notifications'
                    ? notifications.filter((n) => !n.isRead).length
                    : 0;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => selectTab(t.id)}
                    className={`shrink-0 flex items-center justify-between gap-2.5 px-4 py-3 rounded-xl text-xs font-mono uppercase tracking-wider border transition-all cursor-pointer ${
                      active
                        ? 'bg-gold-500/15 border-gold-500/50 text-gold-300 font-bold shadow-[0_0_16px_rgba(245,158,11,0.12)]'
                        : 'bg-void-900/75 border-gray-800/80 text-gray-400 hover:text-white hover:border-gray-700'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="w-4 h-4 shrink-0" />
                      <span>{t.label}</span>
                    </span>
                    {unreadCount > 0 && (
                      <span className="px-2 py-0.5 rounded-full bg-emerald-500 text-void-950 text-[10px] font-bold">
                        {unreadCount}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Main Dashboard Panel */}
          <div className="lg:col-span-9 space-y-6">
            {/* ==================== TAB 1: OVERVIEW ==================== */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                {/* CONTINUE READING HERO CARD */}
                <div className="p-6 sm:p-7 rounded-2xl bg-void-900/90 border border-gold-500/40 shadow-2xl space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-emerald-400 font-bold">
                      <Sparkles className="w-3.5 h-3.5" /> Synchronized Webnovel Session
                    </span>
                    {continueItem?.lastReadAt && (
                      <span className="text-[11px] font-mono text-gray-400">
                        Last Synced: {new Date(continueItem.lastReadAt).toLocaleString()}
                      </span>
                    )}
                  </div>

                  {continueItem ? (
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
                      <div className="space-y-2 flex-1">
                        <div className="text-xs font-mono text-gold-300">
                          {continueItem.chapterLabel} • {continueItem.arcTitle}
                          {continueItem.isNextAfterCompleted && ' • Next Unread Chapter'}
                        </div>
                        <h2 className="font-serif text-xl sm:text-2xl font-extrabold text-white">
                          {continueItem.title}
                        </h2>
                        <p className="text-xs text-gray-400">
                          {continueItem.sectionTitle
                            ? `Saved Section: ${continueItem.sectionTitle}`
                            : continueItem.subtitle}
                        </p>
                        <div className="pt-1 space-y-1 max-w-md">
                          <div className="flex justify-between text-[11px] font-mono">
                            <span className="text-emerald-400 font-bold">
                              {continueItem.resumePercent ?? continueItem.percent}% Saved Position
                            </span>
                            {continueItem.paragraphIndex > 0 && (
                              <span className="text-gray-400">
                                Paragraph #{continueItem.paragraphIndex + 1}
                              </span>
                            )}
                          </div>
                          <div className="h-2 rounded-full bg-void-950 border border-gray-800 overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-emerald-400 to-gold-400"
                              style={{ width: `${continueItem.resumePercent ?? continueItem.percent}%` }}
                            />
                          </div>
                        </div>
                      </div>

                      <Link
                        to={`/chapters/${continueItem.chapterId}?resume=1`}
                        className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-gradient-to-r from-amber-500 via-gold-500 to-amber-400 text-void-950 font-serif font-extrabold text-sm uppercase tracking-wider shadow-[0_0_28px_rgba(245,158,11,0.4)] hover:brightness-110 transition-all shrink-0"
                      >
                        <BookOpen className="w-4 h-4" />
                        CONTINUE READING
                        <ChevronRight className="w-4 h-4" />
                      </Link>
                    </div>
                  ) : (
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <h2 className="font-serif text-xl font-bold text-white">
                          Begin Volume One: The Unwritten Absolute
                        </h2>
                        <p className="text-xs text-gray-400 mt-1">
                          Open Chapter 1 to begin automatic scroll-depth tracking across every device.
                        </p>
                      </div>
                      <Link
                        to="/chapters/1"
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-gold-400 text-void-950 font-serif font-bold text-xs uppercase tracking-wider shrink-0"
                      >
                        Start Chapter 1 <ChevronRight className="w-4 h-4" />
                      </Link>
                    </div>
                  )}
                </div>

                {/* Distinct Opened vs Read vs Completed Tracking Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    {
                      label: 'Last Chapter Actually Read',
                      entry: lastRead,
                      accent: 'border-emerald-500/35 text-emerald-400',
                      empty: 'No scrolled reading recorded yet',
                    },
                    {
                      label: 'Last Chapter Opened',
                      entry: lastOpened,
                      accent: 'border-gold-500/35 text-gold-400',
                      empty: 'No chapter opened yet',
                    },
                    {
                      label: 'Last Completed Chapter',
                      entry: lastCompleted,
                      accent: 'border-purple-500/35 text-purple-300',
                      empty: 'Mark or finish a chapter to record',
                    },
                  ].map((card) => (
                    <div
                      key={card.label}
                      className={`p-4 rounded-2xl bg-void-900/80 border ${card.accent} space-y-2 flex flex-col justify-between`}
                    >
                      <div className="space-y-1">
                        <span className="text-[10px] font-mono uppercase tracking-wider font-bold block">
                          {card.label}
                        </span>
                        {card.entry ? (
                          <>
                            <h3 className="font-serif text-sm font-bold text-white truncate">
                              {card.entry.title}
                            </h3>
                            <p className="text-[11px] font-mono text-gray-400">
                              {card.entry.chapterLabel} • {card.entry.percent}%
                            </p>
                          </>
                        ) : (
                          <p className="text-xs text-gray-500">{card.empty}</p>
                        )}
                      </div>
                      {card.entry && (
                        <Link
                          to={`/chapters/${card.entry.chapterId}?resume=1`}
                          className="text-[11px] font-mono text-gold-300 hover:underline inline-flex items-center gap-1 pt-1"
                        >
                          Open Chapter <ChevronRight className="w-3 h-3" />
                        </Link>
                      )}
                    </div>
                  ))}
                </div>

                {/* 4 Key Stats + Volume Progress */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    {
                      icon: CheckCircle2,
                      label: 'Chapters Completed',
                      value: `${stats.completedChapters || 0} / ${stats.publishedChaptersTotal || 110}`,
                      sub: `${stats.overallProgressPercent || 0}% of Volume One`,
                      color: 'text-emerald-400',
                    },
                    {
                      icon: BookOpen,
                      label: 'Words Read',
                      value: (stats.totalWordsRead || 0).toLocaleString(),
                      sub: 'Completed canonical manuscripts',
                      color: 'text-gold-400',
                    },
                    {
                      icon: Clock,
                      label: 'Reading Time',
                      value: formatDuration(stats.totalSecondsRead || 0),
                      sub: 'Tracked across active sessions',
                      color: 'text-sky-400',
                    },
                    {
                      icon: Flame,
                      label: 'Reading Streak',
                      value: `${stats.currentStreak || 0} Day${(stats.currentStreak || 0) === 1 ? '' : 's'}`,
                      sub: `Best Streak: ${stats.longestStreak || 0} days`,
                      color: 'text-amber-400',
                    },
                  ].map((st) => {
                    const Icon = st.icon;
                    return (
                      <div
                        key={st.label}
                        className="p-4 rounded-2xl bg-void-900/80 border border-gray-800 space-y-1.5"
                      >
                        <div className="flex items-center justify-between text-[10.5px] font-mono text-gray-400 uppercase">
                          <span>{st.label}</span>
                          <Icon className={`w-4 h-4 ${st.color}`} />
                        </div>
                        <div className="font-serif text-xl font-extrabold text-white">{st.value}</div>
                        <div className="text-[11px] text-gray-500">{st.sub}</div>
                      </div>
                    );
                  })}
                </div>

                {/* Recent Reading History Snapshot */}
                <div className="p-6 rounded-2xl bg-void-900/80 border border-gray-800 space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="font-serif text-lg font-bold text-white">Recent Reading Activity</h2>
                    <button
                      type="button"
                      onClick={() => selectTab('history')}
                      className="text-xs font-mono text-gold-400 hover:text-gold-300 cursor-pointer"
                    >
                      View Full History →
                    </button>
                  </div>
                  {(dashboard?.history || []).length === 0 ? (
                    <p className="text-xs text-gray-500 font-mono">
                      No reading history logged yet. Start reading any chapter to synchronize timeline logs.
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {(dashboard?.history || []).slice(0, 6).map((h) => (
                        <Link
                          key={h.id}
                          to={`/chapters/${h.chapterId}?resume=1`}
                          className="p-3 rounded-xl bg-void-950 border border-gray-800/80 hover:border-gold-500/40 flex flex-wrap items-center justify-between gap-2 text-xs transition-colors"
                        >
                          <div className="min-w-0">
                            <span className="font-mono text-[10px] uppercase px-2 py-0.5 rounded bg-gold-500/10 text-gold-300 mr-2">
                              {h.action}
                            </span>
                            <span className="font-serif font-bold text-gray-100">{h.title}</span>
                            {h.sectionTitle && (
                              <span className="text-gray-500 ml-2">• {h.sectionTitle}</span>
                            )}
                          </div>
                          <div className="font-mono text-[11px] text-gray-400 shrink-0">
                            {h.percent}% • {new Date(h.recordedAt).toLocaleString()}
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* ==================== TAB 2: PERSONAL LIBRARY ==================== */}
            {activeTab === 'library' && (
              <div className="space-y-5">
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'all', label: 'All Library' },
                    { id: 'reading', label: `Currently Reading (${currentlyReadingChapters.length})` },
                    { id: 'completed', label: `Completed (${completedChapters.length})` },
                    { id: 'bookmarks', label: `Bookmarks (${bookmarks.length})` },
                    { id: 'character', label: `Characters (${libraryItems.filter((i) => i.itemType === 'character').length})` },
                    { id: 'kingdom', label: `Kingdoms (${libraryItems.filter((i) => i.itemType === 'kingdom').length})` },
                    { id: 'artifact', label: `Artifacts (${libraryItems.filter((i) => i.itemType === 'artifact').length})` },
                    { id: 'lore', label: `Lore (${libraryItems.filter((i) => i.itemType === 'lore').length})` },
                  ].map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setLibraryFilter(f.id)}
                      className={`px-3 py-1.5 rounded-xl text-[11px] font-mono border cursor-pointer transition-colors ${
                        libraryFilter === f.id
                          ? 'bg-gold-500 text-void-950 border-gold-400 font-bold'
                          : 'bg-void-900 border-gray-800 text-gray-400 hover:text-white'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>

                {/* Bookmarked Chapters */}
                {(libraryFilter === 'all' || libraryFilter === 'bookmarks') && (
                  <div className="p-6 rounded-2xl bg-void-900/80 border border-gray-800 space-y-3">
                    <h2 className="font-serif text-base font-bold text-white flex items-center gap-2">
                      <Bookmark className="w-4 h-4 text-gold-400" /> Bookmarked Chapter Spots ({bookmarks.length})
                    </h2>
                    {bookmarks.length === 0 ? (
                      <p className="text-xs text-gray-500">
                        Use "Save Spot" inside the Reader Terminal while reading a chapter to bookmark an exact line.
                      </p>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {bookmarks.map((bm) => (
                          <div
                            key={bm.chapterId}
                            className="p-4 rounded-xl bg-void-950 border border-gray-800 flex items-center justify-between gap-3"
                          >
                            <div className="min-w-0">
                              <div className="text-[11px] font-mono text-gold-400">
                                {bm.chapterLabel || `Chapter ${bm.chapterId}`} • {bm.percent}% Saved
                              </div>
                              <h3 className="font-serif font-bold text-sm text-white truncate">
                                {bm.title || `Chapter ${bm.chapterId}`}
                              </h3>
                              {bm.sectionTitle && (
                                <p className="text-[11px] text-gray-400 truncate">{bm.sectionTitle}</p>
                              )}
                            </div>
                            <div className="flex items-center gap-1.5 shrink-0">
                              <Link
                                to={`/chapters/${bm.chapterId}?resume=bookmark`}
                                className="px-3 py-1.5 rounded-lg bg-gold-500/15 border border-gold-500/40 text-gold-300 text-[11px] font-mono"
                              >
                                Jump
                              </Link>
                              <button
                                type="button"
                                onClick={() => handleRemoveBookmark(bm.chapterId)}
                                className="p-1.5 rounded-lg bg-void-900 border border-gray-800 text-gray-400 hover:text-rose-400 cursor-pointer"
                                title="Remove bookmark"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Currently Reading & Completed Chapters */}
                {(libraryFilter === 'all' || libraryFilter === 'reading' || libraryFilter === 'completed') && (
                  <div className="p-6 rounded-2xl bg-void-900/80 border border-gray-800 space-y-3">
                    <h2 className="font-serif text-base font-bold text-white flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-emerald-400" />
                      {libraryFilter === 'completed'
                        ? `Completed Chapters (${completedChapters.length})`
                        : libraryFilter === 'reading'
                        ? `Currently Reading (${currentlyReadingChapters.length})`
                        : `Synchronized Chapters (${progressList.length})`}
                    </h2>
                    <div className="space-y-2.5">
                      {(libraryFilter === 'completed'
                        ? completedChapters
                        : libraryFilter === 'reading'
                        ? currentlyReadingChapters
                        : progressList
                      ).map((ch) => (
                        <div
                          key={ch.chapterId}
                          className="p-4 rounded-xl bg-void-950 border border-gray-800 flex flex-wrap items-center justify-between gap-3"
                        >
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2 text-[11px] font-mono">
                              <span className="text-gold-400 font-bold">{ch.chapterLabel}</span>
                              <span className="text-gray-500">• {ch.percent}%</span>
                              {ch.isCompleted && (
                                <span className="text-emerald-400 font-bold">✓ Completed</span>
                              )}
                            </div>
                            <h3 className="font-serif font-bold text-sm text-white truncate">{ch.title}</h3>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleToggleChapterComplete(ch.chapterId, !ch.isCompleted)}
                              className="px-3 py-1.5 rounded-lg bg-void-900 border border-gray-700 hover:border-emerald-500/50 text-[11px] font-mono text-gray-300 cursor-pointer"
                            >
                              {ch.isCompleted ? 'Unmark Completed' : 'Mark Completed'}
                            </button>
                            <Link
                              to={`/chapters/${ch.chapterId}?resume=1`}
                              className="px-3 py-1.5 rounded-lg bg-gold-500 text-void-950 font-mono text-[11px] font-bold"
                            >
                              Open
                            </Link>
                          </div>
                        </div>
                      ))}
                      {progressList.length === 0 && (
                        <p className="text-xs text-gray-500">No chapters tracked in your library yet.</p>
                      )}
                    </div>
                  </div>
                )}

                {/* Saved World Entities (Characters, Kingdoms, Artifacts, Lore) */}
                {(libraryFilter === 'all' || ['character', 'kingdom', 'artifact', 'lore'].includes(libraryFilter)) && (
                  <div className="p-6 rounded-2xl bg-void-900/80 border border-gray-800 space-y-3">
                    <h2 className="font-serif text-base font-bold text-white flex items-center gap-2">
                      <Crown className="w-4 h-4 text-gold-400" /> Favorite Realms, Leaders, Relics & Lore
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {libraryItems
                        .filter((it) =>
                          libraryFilter === 'all' ? it.itemType !== 'chapter' : it.itemType === libraryFilter
                        )
                        .map((item) => {
                          const Icon =
                            item.itemType === 'character'
                              ? Crown
                              : item.itemType === 'kingdom'
                              ? Globe
                              : item.itemType === 'artifact'
                              ? Sword
                              : Shield;
                          return (
                            <div
                              key={`${item.itemType}:${item.itemId}`}
                              className="p-4 rounded-xl bg-void-950 border border-gray-800 flex items-center justify-between gap-3"
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                <div className="w-9 h-9 rounded-lg bg-void-900 border border-gold-500/25 flex items-center justify-center shrink-0">
                                  <Icon className="w-4 h-4 text-gold-400" />
                                </div>
                                <div className="min-w-0">
                                  <span className="text-[10px] font-mono uppercase text-emerald-400">
                                    {item.itemType}
                                  </span>
                                  <h3 className="font-serif font-bold text-sm text-white truncate">
                                    {item.title}
                                  </h3>
                                  {item.subtitle && (
                                    <p className="text-[11px] text-gray-400 truncate">{item.subtitle}</p>
                                  )}
                                </div>
                              </div>
                              <div className="flex items-center gap-1.5 shrink-0">
                                <Link
                                  to={item.href}
                                  className="px-2.5 py-1.5 rounded-lg bg-void-900 border border-gray-700 hover:border-gold-400 text-[11px] font-mono text-gold-300"
                                >
                                  Inspect
                                </Link>
                                <button
                                  type="button"
                                  onClick={() => handleRemoveLibrary(item.itemType, item.itemId)}
                                  className="p-1.5 rounded-lg bg-void-900 border border-gray-800 text-gray-400 hover:text-rose-400 cursor-pointer"
                                  title="Remove from library"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          );
                        })}
                    </div>
                    {libraryItems.filter((it) =>
                      libraryFilter === 'all' ? it.itemType !== 'chapter' : it.itemType === libraryFilter
                    ).length === 0 && (
                      <p className="text-xs text-gray-500">
                        Use the Bookmark button on Supremes, Kingdoms, Reliquary Artifacts, or Lore entries to save favorites here.
                      </p>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* ==================== TAB 3: READING HISTORY ==================== */}
            {activeTab === 'history' && (
              <div className="p-6 rounded-2xl bg-void-900/85 border border-gray-800 space-y-4">
                <h2 className="font-serif text-lg font-bold text-white">
                  Chronological Reading History ({(dashboard?.history || []).length})
                </h2>
                <div className="space-y-2.5">
                  {(dashboard?.history || []).map((h) => (
                    <div
                      key={h.id}
                      className="p-4 rounded-xl bg-void-950 border border-gray-800 flex flex-wrap items-center justify-between gap-3 text-xs"
                    >
                      <div className="space-y-0.5 min-w-0">
                        <div className="flex items-center gap-2 font-mono text-[10.5px]">
                          <span
                            className={`px-2 py-0.5 rounded uppercase font-bold ${
                              h.action === 'completed'
                                ? 'bg-emerald-500/15 text-emerald-300'
                                : h.action === 'read'
                                ? 'bg-gold-500/15 text-gold-300'
                                : 'bg-gray-800 text-gray-300'
                            }`}
                          >
                            {h.action}
                          </span>
                          <span className="text-gray-400">{h.chapterLabel}</span>
                          {h.durationSeconds > 0 && (
                            <span className="text-sky-400">{formatDuration(h.durationSeconds)}</span>
                          )}
                        </div>
                        <div className="font-serif font-bold text-sm text-white">{h.title}</div>
                        {h.sectionTitle && (
                          <div className="text-[11px] text-gray-400">{h.sectionTitle}</div>
                        )}
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <span className="font-mono text-gray-400">
                          {h.percent}% • {new Date(h.recordedAt).toLocaleString()}
                        </span>
                        <Link
                          to={`/chapters/${h.chapterId}?resume=1`}
                          className="px-3 py-1.5 rounded-lg bg-gold-500/15 border border-gold-500/40 text-gold-300 font-mono text-[11px]"
                        >
                          Resume
                        </Link>
                      </div>
                    </div>
                  ))}
                  {(dashboard?.history || []).length === 0 && (
                    <p className="text-xs text-gray-500">Your reading timeline will populate as you read chapters.</p>
                  )}
                </div>
              </div>
            )}

            {/* ==================== TAB 4: ACHIEVEMENTS & STATS ==================== */}
            {activeTab === 'achievements' && (
              <div className="space-y-5">
                <div className="p-6 rounded-2xl bg-void-900/85 border border-gold-500/35 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <span className="text-[10.5px] font-mono uppercase tracking-widest text-gold-400 font-bold">
                      Highest Unlocked Reader Title
                    </span>
                    <h2 className="font-serif text-2xl font-extrabold text-white mt-1">{latestTitle}</h2>
                    <p className="text-xs text-gray-400 mt-0.5">
                      Unlocked {unlockedAchievements.length} of {(dashboard?.achievements || []).length} canonical archive milestones.
                    </p>
                  </div>
                  <div className="px-4 py-2 rounded-xl bg-void-950 border border-gray-800 text-xs font-mono text-emerald-400">
                    Longest Streak: {stats.longestStreak || 0} Days
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {(dashboard?.achievements || []).map((ach) => {
                    const pct = Math.min(100, Math.round(((ach.currentValue || 0) / ach.threshold) * 100));
                    return (
                      <div
                        key={ach.id}
                        className={`p-5 rounded-2xl border space-y-3 ${
                          ach.unlocked
                            ? 'bg-void-900/90 border-gold-500/45 shadow-[0_0_24px_rgba(245,158,11,0.08)]'
                            : 'bg-void-950/80 border-gray-800/80 opacity-80'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <span
                              className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded font-bold ${
                                ach.unlocked
                                  ? 'bg-emerald-500/20 text-emerald-300'
                                  : 'bg-gray-800 text-gray-400'
                              }`}
                            >
                              {ach.unlocked ? `Title: ${ach.readerTitle}` : `${ach.tier} Tier`}
                            </span>
                            <h3 className="font-serif text-base font-bold text-white mt-2">{ach.title}</h3>
                          </div>
                          {ach.unlocked && <Check className="w-5 h-5 text-emerald-400 shrink-0" />}
                        </div>
                        <p className="text-xs text-gray-400">{ach.description}</p>
                        <div className="space-y-1">
                          <div className="flex justify-between text-[10.5px] font-mono text-gray-400">
                            <span>
                              {Math.min(ach.currentValue || 0, ach.threshold).toLocaleString()} /{' '}
                              {ach.threshold.toLocaleString()}
                            </span>
                            <span>{pct}%</span>
                          </div>
                          <div className="h-1.5 rounded-full bg-void-950 overflow-hidden">
                            <div
                              className={`h-full ${ach.unlocked ? 'bg-emerald-400' : 'bg-gold-500/70'}`}
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ==================== TAB 5: READING PREFERENCES ==================== */}
            {activeTab === 'preferences' && (
              <div className="space-y-6">
                <div className="p-6 rounded-2xl bg-void-900/85 border border-gray-800 space-y-6">
                  <div className="border-b border-gray-800 pb-3">
                    <h2 className="font-serif text-lg font-bold text-white">
                      Cross-Device Reader Terminal Preferences
                    </h2>
                    <p className="text-xs text-gray-400">
                      Every adjustment saves automatically to your Aetheria account and applies across every device.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {/* Font Family */}
                    <div className="space-y-2">
                      <span className="text-[11px] font-mono uppercase text-gray-400 block">Font Family</span>
                      <div className="grid grid-cols-2 gap-2">
                        {FONT_FAMILY_OPTIONS.map((f) => (
                          <button
                            key={f.id}
                            type="button"
                            onClick={() => updateReaderPrefs({ fontFamily: f.id })}
                            className={`py-2 px-3 rounded-xl border text-xs cursor-pointer ${
                              readerPrefs.fontFamily === f.id
                                ? 'bg-gold-500/20 border-gold-400 text-gold-300 font-bold'
                                : 'bg-void-950 border-gray-800 text-gray-300'
                            }`}
                          >
                            {f.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Font Size */}
                    <div className="space-y-2">
                      <span className="text-[11px] font-mono uppercase text-gray-400 block">
                        Font Size ({FONT_SIZE_STEPS[readerPrefs.fontSizeIndex]?.label})
                      </span>
                      <div className="grid grid-cols-5 gap-1.5">
                        {FONT_SIZE_STEPS.map((st, idx) => (
                          <button
                            key={st.id}
                            type="button"
                            onClick={() => updateReaderPrefs({ fontSizeIndex: idx })}
                            className={`py-2 rounded-xl border text-xs font-mono cursor-pointer ${
                              readerPrefs.fontSizeIndex === idx
                                ? 'bg-gold-500 text-void-950 border-gold-400 font-bold'
                                : 'bg-void-950 border-gray-800 text-gray-300'
                            }`}
                          >
                            {st.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Line Spacing */}
                    <div className="space-y-2">
                      <span className="text-[11px] font-mono uppercase text-gray-400 block">Line Spacing</span>
                      <div className="grid grid-cols-3 gap-2">
                        {LINE_SPACING_OPTIONS.map((o) => (
                          <button
                            key={o.id}
                            type="button"
                            onClick={() => updateReaderPrefs({ lineSpacing: o.id })}
                            className={`py-2 rounded-xl border text-xs font-mono cursor-pointer ${
                              readerPrefs.lineSpacing === o.id
                                ? 'bg-gold-500/20 border-gold-400 text-gold-300 font-bold'
                                : 'bg-void-950 border-gray-800 text-gray-300'
                            }`}
                          >
                            {o.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Reading Width */}
                    <div className="space-y-2">
                      <span className="text-[11px] font-mono uppercase text-gray-400 block">Reading Width</span>
                      <div className="grid grid-cols-3 gap-2">
                        {READING_WIDTH_OPTIONS.map((w) => (
                          <button
                            key={w.id}
                            type="button"
                            onClick={() => updateReaderPrefs({ readingWidth: w.id })}
                            className={`py-2 rounded-xl border text-xs font-mono cursor-pointer ${
                              readerPrefs.readingWidth === w.id
                                ? 'bg-gold-500/20 border-gold-400 text-gold-300 font-bold'
                                : 'bg-void-950 border-gray-800 text-gray-300'
                            }`}
                          >
                            {w.label.split(' ')[0]}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Reader Paper Mode & Background Color */}
                    <div className="space-y-2">
                      <span className="text-[11px] font-mono uppercase text-gray-400 block">
                        Paper Mode & Theme
                      </span>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {READER_THEMES.map((t) => (
                          <button
                            key={t.id}
                            type="button"
                            onClick={() =>
                              updateReaderPrefs({ readerTheme: t.id, readingMode: t.mode, backgroundColor: 'default' })
                            }
                            className={`py-2 px-2 rounded-xl border text-[11px] font-mono flex items-center justify-center gap-1.5 cursor-pointer ${
                              readerPrefs.readerTheme === t.id
                                ? 'bg-gold-500/20 border-gold-400 text-gold-300 font-bold'
                                : 'bg-void-950 border-gray-800 text-gray-300'
                            }`}
                          >
                            <span className={`w-2.5 h-2.5 rounded-full border ${t.swatchClass}`} />
                            {t.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <span className="text-[11px] font-mono uppercase text-gray-400 block">
                        Background Override Swatch
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {READER_BG_COLORS.map((bg) => (
                          <button
                            key={bg.id}
                            type="button"
                            onClick={() => updateReaderPrefs({ backgroundColor: bg.id })}
                            className={`px-3 py-2 rounded-xl border text-[11px] font-mono cursor-pointer ${
                              readerPrefs.backgroundColor === bg.id
                                ? 'bg-gold-500/20 border-gold-400 text-gold-300 font-bold'
                                : 'bg-void-950 border-gray-800 text-gray-300'
                            }`}
                          >
                            {bg.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Text Align & Animations */}
                    <div className="space-y-2">
                      <span className="text-[11px] font-mono uppercase text-gray-400 block">Text Alignment</span>
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          { id: 'left', label: 'Left Aligned' },
                          { id: 'justify', label: 'Justified Editorial' },
                        ].map((a) => (
                          <button
                            key={a.id}
                            type="button"
                            onClick={() => updateReaderPrefs({ textAlign: a.id })}
                            className={`py-2 rounded-xl border text-xs font-mono cursor-pointer ${
                              readerPrefs.textAlign === a.id
                                ? 'bg-gold-500/20 border-gold-400 text-gold-300 font-bold'
                                : 'bg-void-950 border-gray-800 text-gray-300'
                            }`}
                          >
                            {a.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <span className="text-[11px] font-mono uppercase text-gray-400 block">
                        Interface & Motion
                      </span>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => updateReaderPrefs({ reducedMotion: !readerPrefs.reducedMotion })}
                          className={`py-2 px-3 rounded-xl border text-xs font-mono cursor-pointer ${
                            readerPrefs.reducedMotion
                              ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
                              : 'bg-void-950 border-gray-800 text-gray-300'
                          }`}
                        >
                          Reduced Motion: {readerPrefs.reducedMotion ? 'ON' : 'OFF'}
                        </button>
                        <button
                          type="button"
                          onClick={() => updateReaderPrefs({ showLoreLinks: !readerPrefs.showLoreLinks })}
                          className={`py-2 px-3 rounded-xl border text-xs font-mono cursor-pointer ${
                            readerPrefs.showLoreLinks
                              ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
                              : 'bg-void-950 border-gray-800 text-gray-300'
                          }`}
                        >
                          Lore Links: {readerPrefs.showLoreLinks ? 'ON' : 'OFF'}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Live Prose Preview */}
                <div
                  className={`p-6 rounded-2xl border transition-all ${
                    (READER_THEMES.find((t) => t.id === readerPrefs.readerTheme) || READER_THEMES[0]).articleClass
                  } ${
                    (READER_BG_COLORS.find((b) => b.id === readerPrefs.backgroundColor) || READER_BG_COLORS[0]).className
                  } ${
                    (FONT_FAMILY_OPTIONS.find((f) => f.id === readerPrefs.fontFamily) || FONT_FAMILY_OPTIONS[0]).className
                  } ${
                    (FONT_SIZE_STEPS[readerPrefs.fontSizeIndex] || FONT_SIZE_STEPS[1]).textClass
                  } ${
                    (LINE_SPACING_OPTIONS.find((l) => l.id === readerPrefs.lineSpacing) || LINE_SPACING_OPTIONS[1]).className
                  } ${readerPrefs.textAlign === 'justify' ? 'text-justify' : 'text-left'}`}
                >
                  <div className="text-[10.5px] font-mono uppercase tracking-widest opacity-70 mb-2">
                    Live Reader Terminal Preview
                  </div>
                  <p>
                    Above the brass tethers of Astraveth, the morning gale carried ozone and salt from the Stormhaven lanes. Aetherion-Zero adjusted the fractured brass barometer on his wrist, sensing every subtle harmonic inside the dying zephyr circuit before the first warning bell rang.
                  </p>
                </div>
              </div>
            )}

            {/* ==================== TAB 6: NOTIFICATIONS ==================== */}
            {activeTab === 'notifications' && (
              <div className="p-6 rounded-2xl bg-void-900/85 border border-gray-800 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-800 pb-3">
                  <div className="flex flex-wrap gap-1.5">
                    {['all', 'unread', 'new_chapter', 'milestone', 'security'].map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setNotifFilter(cat)}
                        className={`px-3 py-1 rounded-lg text-[11px] font-mono uppercase cursor-pointer ${
                          notifFilter === cat
                            ? 'bg-gold-500 text-void-950 font-bold'
                            : 'bg-void-950 border border-gray-800 text-gray-400'
                        }`}
                      >
                        {cat.replace('_', ' ')}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={handleMarkAllRead}
                    className="px-3 py-1.5 rounded-lg bg-void-950 border border-emerald-500/40 text-emerald-300 text-xs font-mono cursor-pointer"
                  >
                    Mark All Read
                  </button>
                </div>

                <div className="space-y-2.5">
                  {notifications
                    .filter((n) => {
                      if (notifFilter === 'unread') return !n.isRead;
                      if (notifFilter !== 'all') return n.category === notifFilter;
                      return true;
                    })
                    .map((n) => (
                      <div
                        key={n.id}
                        className={`p-4 rounded-xl border flex flex-wrap items-center justify-between gap-3 ${
                          n.isRead
                            ? 'bg-void-950/60 border-gray-800/70 opacity-75'
                            : 'bg-void-950 border-gold-500/40'
                        }`}
                      >
                        <div className="space-y-1 flex-1 min-w-0">
                          <div className="flex items-center gap-2 text-[10.5px] font-mono">
                            <span className="uppercase px-2 py-0.5 rounded bg-gold-500/15 text-gold-300">
                              {n.category.replace('_', ' ')}
                            </span>
                            <span className="text-gray-500">{new Date(n.createdAt).toLocaleString()}</span>
                          </div>
                          <h3 className="font-serif font-bold text-sm text-white">{n.title}</h3>
                          <p className="text-xs text-gray-400">{n.message}</p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          {n.href && (
                            <Link
                              to={n.href}
                              className="px-3 py-1.5 rounded-lg bg-void-900 border border-gray-700 text-gold-300 text-[11px] font-mono"
                            >
                              Open
                            </Link>
                          )}
                          {!n.isRead && (
                            <button
                              type="button"
                              onClick={async () => {
                                await apiClient.markNotificationRead(n.id);
                                fetchDashboard();
                              }}
                              className="px-2.5 py-1.5 rounded-lg bg-emerald-500/15 text-emerald-300 text-[11px] font-mono cursor-pointer"
                            >
                              Read
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  {notifications.length === 0 && (
                    <p className="text-xs text-gray-500">No archive notifications yet.</p>
                  )}
                </div>
              </div>
            )}

            {/* ==================== TAB 7: ACCOUNT SETTINGS ==================== */}
            {activeTab === 'settings' && (
              <DashboardSettingsTab dashboard={dashboard} onRefresh={fetchDashboard} />
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
