import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { useParams, Link, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { CHAPTERS_DATA } from '../data/chapters.js';
import { resolveChapterDossier } from '../data/worldGraph.js';
import { NOVEL_CONTINUITY_LEDGER } from '../data/novel/continuity.js';
import { useAudioContext } from '../context/AudioContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { ArtifactThumbnail } from '../components/ui/ArtifactVisual.jsx';
import { apiClient } from '../services/api.js';
import {
  FONT_FAMILY_OPTIONS,
  FONT_SIZE_STEPS,
  LINE_SPACING_OPTIONS,
  READING_WIDTH_OPTIONS,
  READER_THEMES,
  READER_BG_COLORS,
} from '../data/readerOptions.js';
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Calendar,
  ArrowLeft,
  Sparkles,
  ExternalLink,
  X,
  BookOpen,
  ListOrdered,
  Minus,
  Plus,
  Bookmark,
  ArrowUp,
  ArrowDown,
  PanelLeft,
  PanelRight,
  SlidersHorizontal,
  Eye,
  EyeOff,
  MessageSquare,
  Send,
  Trash2,
  RefreshCw,
  CheckCircle2,
  User,
} from 'lucide-react';

const READING_PROGRESS_KEY = 'aetheria_reading_progress_v1';
const READER_BOOKMARKS_KEY = 'aetheria_reader_bookmarks_v1';

function escapeRegExp(string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function ChapterReaderPage() {
  const params = useParams();
  const [searchParams] = useSearchParams();
  const resumeMode = searchParams.get('resume');
  const rawId = params.chapterId || params.id || '1';
  const { playHover, playClick } = useAudioContext();
  const {
    user,
    openAuthModal,
    readerPrefs: prefs,
    updateReaderPrefs: setPrefs,
    refreshReaderSummary,
  } = useAuth();
  const [activeLoreRef, setActiveLoreRef] = useState(null);
  const [readPercent, setReadPercent] = useState(0);
  const [isChapterCompleted, setIsChapterCompleted] = useState(false);
  const [activeSectionId, setActiveSectionId] = useState(null);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [bookmark, setBookmark] = useState(null);
  const [resumedBanner, setResumedBanner] = useState(null);
  const [markingComplete, setMarkingComplete] = useState(false);

  const fallbackMeta = useMemo(
    () =>
      CHAPTERS_DATA.find((c) => c.id === parseInt(rawId, 10) || c.slug === String(rawId).toLowerCase()) || null,
    [rawId]
  );

  const [fetchedChapter, setFetchedChapter] = useState(null);
  const [apiNeighbors, setApiNeighbors] = useState({ prevChapter: null, nextChapter: null });
  const [chapterLoading, setChapterLoading] = useState(true);
  const [chapterError, setChapterError] = useState('');
  const [comments, setComments] = useState([]);
  const [commentBody, setCommentBody] = useState('');
  const [commentSubmitting, setCommentSubmitting] = useState(false);
  const [commentError, setCommentError] = useState('');
  const lastSyncedPctRef = useRef(-1);
  const progressSyncTimerRef = useRef(null);
  const pendingSecondsRef = useRef(0);
  const latestPositionRef = useRef({
    percent: 0,
    scrollY: 0,
    paragraphIndex: 0,
    sectionId: null,
    sectionTitle: null,
  });
  const restoredForChapterRef = useRef(null);
  const remoteBookmarkRef = useRef(null);

  const loadChapterFromApi = useCallback(
    async (signal) => {
      setChapterLoading(true);
      setChapterError('');
      try {
        const res = await apiClient.getChapter(rawId, signal);
        setFetchedChapter(res.chapter || null);
        setApiNeighbors({
          prevChapter: res.prevChapter || null,
          nextChapter: res.nextChapter || null,
        });
      } catch (err) {
        if (err.name === 'AbortError') return;
        setFetchedChapter(null);
        setChapterError(err.message || 'Could not load chapter text from server.');
      } finally {
        setChapterLoading(false);
      }
    },
    [rawId]
  );

  useEffect(() => {
    const controller = new AbortController();
    lastSyncedPctRef.current = -1;
    loadChapterFromApi(controller.signal);
    return () => controller.abort();
  }, [loadChapterFromApi]);

  const chapter = fetchedChapter || fallbackMeta;
  const chapterDossier = useMemo(() => resolveChapterDossier(rawId, chapter), [rawId, chapter]);
  const chapterId = chapter?.id || parseInt(rawId, 10);
  const canonicalLoreIndex = chapterDossier?.loreIndex || [];
  const continuityEntry = NOVEL_CONTINUITY_LEDGER.chronologyOrder.find((e) => e.chapterId === chapterId) || null;

  // Fetch chapter comments when chapterId resolves
  useEffect(() => {
    if (!chapterId) return;
    const controller = new AbortController();
    apiClient
      .getChapterComments(chapterId, controller.signal)
      .then((res) => setComments(res?.comments || []))
      .catch(() => setComments([]));
    return () => controller.abort();
  }, [chapterId]);

  // Load chapter bookmark (cloud + local) and emit initial 'opened' signal on chapter change
  useEffect(() => {
    restoredForChapterRef.current = null;
    remoteBookmarkRef.current = null;
    setResumedBanner(null);
    setIsChapterCompleted(false);
    pendingSecondsRef.current = 0;

    if (chapter) {
      document.title = `${chapter.title} | Aetheria Reader`;
      window.scrollTo({ top: 0, behavior: 'auto' });
      setActiveSectionId(chapter.sections?.[0]?.id || null);
      try {
        const allBookmarks = JSON.parse(localStorage.getItem(READER_BOOKMARKS_KEY) || '{}');
        setBookmark(allBookmarks[chapter.id] || null);
      } catch {
        setBookmark(null);
      }
      if (user) {
        apiClient
          .saveProgress(chapter.id, {
            percent: 0,
            scrollY: 0,
            paragraphIndex: 0,
            eventType: 'opened',
          })
          .catch(() => {});
      }
    } else if (!chapterLoading) {
      document.title = 'Chapter Not Found | Aetheria';
    }
  }, [chapter?.id, chapterLoading, user]);

  // Fetch bookmark + saved remote position and restore exact reading spot once prose renders
  useEffect(() => {
    if (!chapter?.id || chapterLoading || !Array.isArray(chapter.content) || chapter.content.length === 0) {
      return;
    }
    if (restoredForChapterRef.current === chapter.id) return;

    let cancelled = false;
    const controller = new AbortController();

    const restoreSavedPosition = async () => {
      let targetPos = null;

      if (user) {
        try {
          const [progRes, bmRes] = await Promise.allSettled([
            apiClient.getProgress(controller.signal),
            apiClient.getBookmarks(controller.signal),
          ]);
          const remoteBm =
            bmRes.status === 'fulfilled' ? bmRes.value?.bookmarks?.[chapter.id] || null : null;
          if (remoteBm && !cancelled) {
            remoteBookmarkRef.current = remoteBm;
            setBookmark(remoteBm);
          }

          const remoteProg =
            progRes.status === 'fulfilled' ? progRes.value?.progress?.[chapter.id] || null : null;
          if (remoteProg && !cancelled) {
            setIsChapterCompleted(Boolean(remoteProg.isCompleted));
          }

          if (resumeMode === 'bookmark' && remoteBm) {
            targetPos = {
              scrollY: remoteBm.scrollY || 0,
              percent: remoteBm.percent || 0,
              sectionTitle: remoteBm.sectionTitle || chapter.title,
            };
          } else if (remoteProg && (resumeMode || ((remoteProg.resumePercent ?? remoteProg.percent) > 2 && !remoteProg.isCompleted))) {
            targetPos = {
              scrollY: remoteProg.scrollY || 0,
              paragraphIndex: remoteProg.paragraphIndex || 0,
              percent: remoteProg.resumePercent ?? remoteProg.percent ?? 0,
              sectionTitle: remoteProg.sectionTitle || chapter.title,
            };
          }
        } catch {
          // Fallback cleanly to local storage
        }
      }

      if (!targetPos) {
        try {
          if (resumeMode === 'bookmark') {
            const allBm = JSON.parse(localStorage.getItem(READER_BOOKMARKS_KEY) || '{}');
            const localBm = allBm[chapter.id];
            if (localBm) targetPos = localBm;
          } else {
            const stored = JSON.parse(localStorage.getItem(READING_PROGRESS_KEY) || '{}');
            const localEntry = stored[chapter.id];
            if (
              localEntry &&
              typeof localEntry === 'object' &&
              (resumeMode || (localEntry.percent > 2 && localEntry.percent < 95))
            ) {
              targetPos = localEntry;
            }
          }
        } catch {
          // Ignore storage error
        }
      }

      if (cancelled) return;
      restoredForChapterRef.current = chapter.id;

      if (targetPos && ((targetPos.scrollY || 0) > 80 || (targetPos.paragraphIndex || 0) > 0 || (targetPos.percent || 0) > 2)) {
        requestAnimationFrame(() => {
          if (cancelled) return;
          if ((targetPos.scrollY || 0) > 80) {
            window.scrollTo({ top: targetPos.scrollY, behavior: 'auto' });
          } else if ((targetPos.paragraphIndex || 0) > 0) {
            const el = document.getElementById(`para-${targetPos.paragraphIndex}`);
            if (el) el.scrollIntoView({ behavior: 'auto', block: 'start' });
          } else if ((targetPos.percent || 0) > 2) {
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            if (docHeight > 0) {
              window.scrollTo({ top: Math.round((docHeight * targetPos.percent) / 100), behavior: 'auto' });
            }
          }
          setReadPercent(targetPos.percent || 0);
          setResumedBanner({
            percent: targetPos.percent || 0,
            sectionTitle: targetPos.sectionTitle || '',
          });
        });
      }
    };

    restoreSavedPosition();
    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [chapter?.id, chapterLoading, chapter?.content, chapter?.title, user, resumeMode]);

  // Live scroll-based reading progress, active paragraph/section, periodic reading-time heartbeat & reliable exit flush
  useEffect(() => {
    if (!chapter || !Array.isArray(chapter.content) || chapter.content.length === 0) return;

    const findNearestParagraphIndex = () => {
      let bestIdx = 0;
      const step = Math.max(1, Math.floor(chapter.content.length / 40));
      for (let i = 0; i < chapter.content.length; i += step) {
        const el = document.getElementById(`para-${i}`);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200) bestIdx = i;
        }
      }
      return bestIdx;
    };

    const flushSync = (keepalive = false, eventType = 'read') => {
      if (!user) return;
      const pos = latestPositionRef.current;
      const duration = Math.min(600, pendingSecondsRef.current);
      if (pos.percent === 0 && pos.scrollY <= 30 && duration === 0) return;
      pendingSecondsRef.current = 0;
      lastSyncedPctRef.current = pos.percent;
      apiClient
        .saveProgress(
          chapter.id,
          {
            ...pos,
            durationSeconds: duration,
            clientUpdatedAt: Date.now(),
            eventType,
          },
          { keepalive }
        )
        .then((res) => {
          if (res?.isCompleted) setIsChapterCompleted(true);
        })
        .catch(() => {});
    };

    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      let pct = latestPositionRef.current.percent;
      if (docHeight > 0) {
        pct = Math.min(100, Math.max(0, Math.round((window.scrollY / docHeight) * 100)));
        setReadPercent(pct);
      }

      let currentId = chapter.sections?.[0]?.id || null;
      let currentTitle = chapter.sections?.[0]?.title || chapter.title;
      if (chapter.sections?.length) {
        for (const sec of chapter.sections) {
          const el = document.getElementById(`para-${sec.paragraphIndex}`);
          if (el) {
            const rect = el.getBoundingClientRect();
            if (rect.top <= 160) {
              currentId = sec.id;
              currentTitle = sec.title;
            }
          }
        }
        setActiveSectionId(currentId);
      }

      const paraIdx = findNearestParagraphIndex();
      latestPositionRef.current = {
        percent: pct,
        scrollY: Math.max(0, Math.round(window.scrollY)),
        paragraphIndex: paraIdx,
        sectionId: currentId,
        sectionTitle: currentTitle,
      };

      try {
        const stored = JSON.parse(localStorage.getItem(READING_PROGRESS_KEY) || '{}');
        const prev = stored[chapter.id];
        stored[chapter.id] = {
          percent: Math.max(pct, typeof prev === 'object' ? prev?.percent || 0 : Number(prev) || 0),
          scrollY: latestPositionRef.current.scrollY,
          paragraphIndex: paraIdx,
          sectionId: currentId,
          sectionTitle: currentTitle,
          updatedAt: Date.now(),
        };
        localStorage.setItem(READING_PROGRESS_KEY, JSON.stringify(stored));
      } catch {
        // Ignore storage quota
      }

      if (user && (Math.abs(pct - lastSyncedPctRef.current) >= 4 || pct >= 95)) {
        clearTimeout(progressSyncTimerRef.current);
        progressSyncTimerRef.current = setTimeout(
          () => flushSync(false, pct >= 95 ? 'completed' : 'read'),
          pct >= 95 ? 250 : 1200
        );
      }
    };

    const secondTicker = setInterval(() => {
      if (document.visibilityState === 'visible') {
        pendingSecondsRef.current += 1;
        if (pendingSecondsRef.current >= 20) {
          flushSync(false, 'heartbeat');
        }
      }
    }, 1000);

    const handleVisibilityOrHide = () => {
      if (document.visibilityState === 'hidden') {
        flushSync(true, 'leave');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('pagehide', handleVisibilityOrHide);
    document.addEventListener('visibilitychange', handleVisibilityOrHide);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('pagehide', handleVisibilityOrHide);
      document.removeEventListener('visibilitychange', handleVisibilityOrHide);
      clearInterval(secondTicker);
      clearTimeout(progressSyncTimerRef.current);
      flushSync(true, 'leave');
    };
  }, [chapter, user]);

  const adjustFontSize = useCallback((delta) => {
    playClick();
    setPrefs((prev) => ({
      ...prev,
      fontSizeIndex: Math.min(FONT_SIZE_STEPS.length - 1, Math.max(0, prev.fontSizeIndex + delta))
    }));
  }, [playClick]);

  const scrollToSection = useCallback((sec) => {
    playClick();
    const el = document.getElementById(`para-${sec.paragraphIndex}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setMobileDrawerOpen(false);
  }, [playClick]);

  const handleSaveBookmark = useCallback(() => {
    if (!chapter) return;
    playClick();
    const activeSec = chapter.sections?.find((s) => s.id === activeSectionId);
    const entry = {
      scrollY: Math.round(window.scrollY),
      percent: readPercent,
      sectionTitle: activeSec?.title || chapter.title,
      savedAt: Date.now()
    };
    setBookmark(entry);
    try {
      const allBookmarks = JSON.parse(localStorage.getItem(READER_BOOKMARKS_KEY) || '{}');
      allBookmarks[chapter.id] = entry;
      localStorage.setItem(READER_BOOKMARKS_KEY, JSON.stringify(allBookmarks));
    } catch {
      // Ignore storage error
    }
    if (user) {
      apiClient.saveBookmark(chapter.id, entry).catch(() => {});
    }
  }, [chapter, activeSectionId, readPercent, playClick, user]);

  const handleJumpToBookmark = useCallback(() => {
    if (!bookmark) return;
    playClick();
    window.scrollTo({ top: bookmark.scrollY, behavior: 'smooth' });
    setMobileDrawerOpen(false);
  }, [bookmark, playClick]);

  const handleClearBookmark = useCallback(() => {
    if (!chapter) return;
    playClick();
    setBookmark(null);
    try {
      const allBookmarks = JSON.parse(localStorage.getItem(READER_BOOKMARKS_KEY) || '{}');
      delete allBookmarks[chapter.id];
      localStorage.setItem(READER_BOOKMARKS_KEY, JSON.stringify(allBookmarks));
    } catch {
      // Ignore storage error
    }
    if (user) {
      apiClient.deleteBookmark(chapter.id).catch(() => {});
    }
  }, [chapter, playClick, user]);

  const handlePostComment = useCallback(
    async (e) => {
      e.preventDefault();
      if (!user || !chapter) return;
      const body = commentBody.trim();
      if (!body) return;
      setCommentError('');
      setCommentSubmitting(true);
      try {
        const res = await apiClient.postChapterComment(chapter.id, body);
        if (res?.comment) {
          setComments((prev) => [res.comment, ...prev]);
          setCommentBody('');
        }
      } catch (err) {
        setCommentError(err.message || 'Unable to post comment.');
      } finally {
        setCommentSubmitting(false);
      }
    },
    [user, chapter, commentBody]
  );

  const handleDeleteComment = useCallback(async (commentId) => {
    try {
      await apiClient.deleteComment(commentId);
      setComments((prev) => prev.filter((c) => c.id !== commentId));
    } catch {
      // Ignore deletion errors
    }
  }, []);

  if (chapterLoading && !chapter) {
    return (
      <main className="min-h-screen bg-void-950 text-white pt-32 pb-20 px-4">
        <div className="max-w-3xl mx-auto p-10 rounded-2xl bg-void-900 border border-gray-800 text-center space-y-4">
          <div className="w-10 h-10 mx-auto rounded-full border-2 border-gold-500/30 border-t-gold-400 animate-spin" />
          <p className="font-mono text-xs uppercase tracking-widest text-gold-400">
            Retrieving Chapter #{rawId} from Aetheria Archive...
          </p>
        </div>
      </main>
    );
  }

  if (!chapter) {
    return (
      <main className="min-h-screen bg-void-950 text-white pt-32 pb-20 px-4 text-center">
        <div className="max-w-md mx-auto p-8 rounded-2xl bg-void-900 border border-gray-800">
          <BookOpen className="w-12 h-12 text-gold-400 mx-auto mb-4" />
          <h1 className="font-serif text-2xl font-bold mb-2">Chapter Not Found</h1>
          <p className="text-xs text-gray-400 mb-6">Chapter #{rawId} is not yet available in the imperial archives.</p>
          <Link
            to="/chapters"
            className="px-6 py-2.5 rounded-full bg-gold-500 text-void-950 font-serif font-bold text-xs uppercase"
          >
            Return to Chapter Library
          </Link>
        </div>
      </main>
    );
  }

  const handleToggleCompleted = useCallback(async () => {
    if (!chapter) return;
    if (!user) {
      openAuthModal('login');
      return;
    }
    playClick();
    setMarkingComplete(true);
    try {
      const nextCompleted = !isChapterCompleted;
      const res = await apiClient.setChapterComplete(chapter.id, nextCompleted);
      setIsChapterCompleted(Boolean(res?.progress?.isCompleted));
      if (nextCompleted) setReadPercent(100);
      refreshReaderSummary();
    } catch {
      // Ignore error
    } finally {
      setMarkingComplete(false);
    }
  }, [chapter, user, isChapterCompleted, openAuthModal, playClick, refreshReaderSummary]);

  const prevChapter = apiNeighbors.prevChapter || CHAPTERS_DATA.find((c) => c.id === chapterId - 1);
  const nextChapter = apiNeighbors.nextChapter || CHAPTERS_DATA.find((c) => c.id === chapterId + 1);
  const activeFontStep = FONT_SIZE_STEPS[prefs.fontSizeIndex] || FONT_SIZE_STEPS[1];
  const activeFontFamily = FONT_FAMILY_OPTIONS.find((f) => f.id === prefs.fontFamily) || FONT_FAMILY_OPTIONS[0];
  const activeSpacing = LINE_SPACING_OPTIONS.find((o) => o.id === prefs.lineSpacing) || LINE_SPACING_OPTIONS[1];
  const activeWidth = READING_WIDTH_OPTIONS.find((w) => w.id === prefs.readingWidth) || READING_WIDTH_OPTIONS[1];
  const activeTheme = READER_THEMES.find((t) => t.id === prefs.readerTheme) || READER_THEMES[0];
  const activeBgColor = READER_BG_COLORS.find((b) => b.id === prefs.backgroundColor) || READER_BG_COLORS[0];
  const totalMinutes = Math.max(1, Math.ceil((chapter.wordCount || 2500) / 220));
  const remainingMinutes = Math.max(0, Math.ceil((totalMinutes * (100 - readPercent)) / 100));

  // Helper to parse lore keywords in paragraph text
  const renderParagraphWithLoreLinks = (text) => {
    if (!prefs.showLoreLinks) return text;
    let elements = [text];

    canonicalLoreIndex.forEach((item) => {
      const nextElements = [];

      elements.forEach((segment) => {
        if (typeof segment !== 'string') {
          nextElements.push(segment);
          return;
        }

        const regex = new RegExp(`\\b(${escapeRegExp(item.key)})\\b`, 'gi');
        const parts = segment.split(regex);

        parts.forEach((part, idx) => {
          if (part.toLowerCase() === item.key.toLowerCase()) {
            nextElements.push(
              <button
                key={`${item.key}-${idx}`}
                onClick={(e) => {
                  e.stopPropagation();
                  playClick();
                  setActiveLoreRef(item);
                }}
                className="inline-flex items-baseline font-bold text-gold-400 hover:text-gold-300 underline decoration-gold-500/50 decoration-dotted hover:decoration-solid underline-offset-4 cursor-pointer transition-colors mx-0.5"
                title={`View ${item.name} Lore`}
              >
                {part}
                <span className="text-[10px] text-emerald-400 ml-0.5">✦</span>
              </button>
            );
          } else if (part) {
            nextElements.push(part);
          }
        });
      });

      elements = nextElements;
    });

    return elements;
  };

  // Shared Reader Controls Panel content (used in Desktop Fixed Sidebar & Mobile Drawer)
  const renderReaderControlsBody = (isMobile = false) => (
    <div className="space-y-4">
      {/* Reading Progress */}
      <div className="p-3.5 rounded-xl bg-void-950/80 border border-gray-800/90 space-y-2">
        <div className="flex items-center justify-between text-xs font-mono">
          <span className="text-gray-400 uppercase tracking-wider text-[10px] font-bold">Reading Progress</span>
          <span className="text-emerald-400 font-bold">{readPercent}% Read</span>
        </div>
        <div className="h-2 w-full rounded-full bg-void-900 border border-gray-800 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-emerald-400 via-gold-400 to-amber-500 transition-all duration-150"
            style={{ width: `${readPercent}%` }}
          />
        </div>
        <div className="flex items-center justify-between text-[10.5px] font-mono text-gray-500">
          <span>{chapter.wordCount.toLocaleString()} words</span>
          <span>{readPercent >= 99 ? 'Completed' : `~${remainingMinutes} min left`}</span>
        </div>
      </div>

      {/* Text Size (- / +) */}
      <div className="p-3.5 rounded-xl bg-void-950/80 border border-gray-800/90 space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider font-bold">Text Size</span>
          <span className="text-[11px] font-mono text-gold-400 font-bold">{activeFontStep.label}</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => adjustFontSize(-1)}
            disabled={prefs.fontSizeIndex === 0}
            aria-label="Decrease text size"
            className="flex-1 py-2 rounded-lg bg-void-900 border border-gray-800 hover:border-gold-500/50 disabled:opacity-35 disabled:cursor-not-allowed flex items-center justify-center gap-1 text-xs font-mono text-gray-200 cursor-pointer transition-colors"
          >
            <Minus className="w-3.5 h-3.5 text-gold-400" /> A-
          </button>
          <button
            type="button"
            onClick={() => adjustFontSize(1)}
            disabled={prefs.fontSizeIndex === FONT_SIZE_STEPS.length - 1}
            aria-label="Increase text size"
            className="flex-1 py-2 rounded-lg bg-void-900 border border-gray-800 hover:border-gold-500/50 disabled:opacity-35 disabled:cursor-not-allowed flex items-center justify-center gap-1 text-xs font-mono text-gray-200 cursor-pointer transition-colors"
          >
            <Plus className="w-3.5 h-3.5 text-gold-400" /> A+
          </button>
        </div>
        {/* Step Dots */}
        <div className="flex items-center gap-1.5 pt-0.5">
          {FONT_SIZE_STEPS.map((step, idx) => (
            <button
              key={step.id}
              type="button"
              onClick={() => {
                playClick();
                setPrefs((prev) => ({ ...prev, fontSizeIndex: idx }));
              }}
              title={step.label}
              className={`h-1.5 flex-1 rounded-full cursor-pointer transition-all ${
                idx === prefs.fontSizeIndex
                  ? 'bg-gold-400'
                  : idx < prefs.fontSizeIndex
                  ? 'bg-gold-500/40'
                  : 'bg-gray-800 hover:bg-gray-700'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Line Spacing & Reader Theme */}
      <div className="p-3.5 rounded-xl bg-void-950/80 border border-gray-800/90 space-y-3">
        <div className="space-y-1.5">
          <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider font-bold block">
            Line Spacing
          </span>
          <div className="grid grid-cols-3 gap-1.5">
            {LINE_SPACING_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  playClick();
                  setPrefs((prev) => ({ ...prev, lineSpacing: opt.id }));
                }}
                className={`py-1.5 rounded-lg text-[10.5px] font-mono border cursor-pointer transition-colors ${
                  prefs.lineSpacing === opt.id
                    ? 'bg-gold-500/20 border-gold-500/50 text-gold-300 font-bold'
                    : 'bg-void-900 border-gray-800 text-gray-400 hover:text-gray-200'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider font-bold block">
            Paper Theme
          </span>
          <div className="grid grid-cols-2 gap-1.5">
            {READER_THEMES.map((theme) => (
              <button
                key={theme.id}
                type="button"
                onClick={() => {
                  playClick();
                  setPrefs((prev) => ({
                    ...prev,
                    readerTheme: theme.id,
                    readingMode: theme.mode,
                    backgroundColor: 'default',
                  }));
                }}
                className={`py-1.5 px-2 rounded-lg text-[10.5px] font-mono border flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                  prefs.readerTheme === theme.id
                    ? 'bg-gold-500/20 border-gold-500/50 text-gold-300 font-bold'
                    : 'bg-void-900 border-gray-800 text-gray-400 hover:text-gray-200'
                }`}
              >
                <span className={`w-2.5 h-2.5 rounded-full border ${theme.swatchClass}`} />
                {theme.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider font-bold block">
            Font &amp; Width
          </span>
          <div className="grid grid-cols-2 gap-1.5">
            {FONT_FAMILY_OPTIONS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  playClick();
                  setPrefs((prev) => ({ ...prev, fontFamily: f.id }));
                }}
                className={`py-1 px-2 rounded-lg text-[10px] font-mono border cursor-pointer ${
                  prefs.fontFamily === f.id
                    ? 'bg-gold-500/20 border-gold-500/50 text-gold-300 font-bold'
                    : 'bg-void-900 border-gray-800 text-gray-400'
                }`}
              >
                {f.label.split(' ')[0]}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-1.5 pt-1">
            {READING_WIDTH_OPTIONS.map((w) => (
              <button
                key={w.id}
                type="button"
                onClick={() => {
                  playClick();
                  setPrefs((prev) => ({ ...prev, readingWidth: w.id }));
                }}
                className={`py-1 rounded-lg text-[10px] font-mono border cursor-pointer ${
                  prefs.readingWidth === w.id
                    ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300 font-bold'
                    : 'bg-void-900 border-gray-800 text-gray-400'
                }`}
              >
                {w.label.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Manual Complete Chapter Toggle */}
        <button
          type="button"
          disabled={markingComplete}
          onClick={handleToggleCompleted}
          className={`w-full py-2 px-3 rounded-lg border flex items-center justify-between text-[11px] font-mono cursor-pointer transition-colors ${
            isChapterCompleted
              ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-300 font-bold'
              : 'bg-void-900 border-gray-800 hover:border-emerald-500/40 text-gray-300'
          }`}
        >
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5" />
            {isChapterCompleted ? 'Chapter Completed' : 'Mark as Completed'}
          </span>
          <span>{isChapterCompleted ? '✓' : 'SET'}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            playClick();
            setPrefs((prev) => ({ ...prev, showLoreLinks: !prev.showLoreLinks }));
          }}
          className="w-full py-2 px-3 rounded-lg bg-void-900 border border-gray-800 hover:border-gold-500/40 flex items-center justify-between text-[11px] font-mono text-gray-300 cursor-pointer transition-colors"
        >
          <span className="flex items-center gap-1.5">
            {prefs.showLoreLinks ? (
              <Eye className="w-3.5 h-3.5 text-emerald-400" />
            ) : (
              <EyeOff className="w-3.5 h-3.5 text-gray-500" />
            )}
            Inline Lore Links (✦)
          </span>
          <span className={prefs.showLoreLinks ? 'text-emerald-400 font-bold' : 'text-gray-500'}>
            {prefs.showLoreLinks ? 'ON' : 'OFF'}
          </span>
        </button>
      </div>

      {/* Bookmark Spot */}
      <div className="p-3.5 rounded-xl bg-void-950/80 border border-gray-800/90 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider font-bold">Bookmark</span>
          {bookmark && <span className="text-[10px] font-mono text-amber-400">{bookmark.percent}% saved</span>}
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleSaveBookmark}
            className="flex-1 py-1.5 px-2.5 rounded-lg bg-void-900 border border-gray-800 hover:border-gold-500/50 text-[11px] font-mono text-gray-200 flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
          >
            <Bookmark className="w-3.5 h-3.5 text-gold-400" />
            {bookmark ? 'Update Spot' : 'Save Spot'}
          </button>
          {bookmark && (
            <>
              <button
                type="button"
                onClick={handleJumpToBookmark}
                className="py-1.5 px-2.5 rounded-lg bg-gold-500/15 border border-gold-500/40 text-gold-300 hover:bg-gold-500/25 text-[11px] font-mono cursor-pointer transition-colors"
              >
                Resume
              </button>
              <button
                type="button"
                onClick={handleClearBookmark}
                title="Clear bookmark"
                className="p-1.5 rounded-lg bg-void-900 border border-gray-800 text-gray-500 hover:text-red-400 cursor-pointer transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </>
          )}
        </div>
      </div>

      {/* Table of Contents */}
      {chapter.sections?.length > 0 && (
        <div className="p-3.5 rounded-xl bg-void-950/80 border border-gray-800/90 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono text-gold-400 uppercase tracking-wider font-bold flex items-center gap-1.5">
              <ListOrdered className="w-3.5 h-3.5" /> Contents ({chapter.sections.length})
            </span>
          </div>
          <div className={`space-y-1.5 ${isMobile ? 'max-h-52' : 'max-h-60'} overflow-y-auto pr-1`}>
            {chapter.sections.map((sec) => {
              const isActive = activeSectionId === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => scrollToSection(sec)}
                  className={`w-full text-left px-2.5 py-2 rounded-lg border text-xs font-serif transition-all cursor-pointer flex items-start gap-2 ${
                    isActive
                      ? 'bg-gold-500/15 border-gold-500/50 text-gold-300 font-bold'
                      : 'bg-void-900/70 border-gray-800/80 text-gray-300 hover:border-gold-500/35 hover:text-gold-200'
                  }`}
                >
                  <span
                    className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${
                      isActive ? 'bg-gold-400 shadow-[0_0_8px_rgba(250,204,21,0.8)]' : 'bg-gray-600'
                    }`}
                  />
                  <span className="leading-snug">{sec.title}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Quick Scroll & Chapter Jump */}
      <div className="grid grid-cols-2 gap-2 pt-1">
        <button
          type="button"
          onClick={() => {
            playClick();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setMobileDrawerOpen(false);
          }}
          className="py-2 rounded-lg bg-void-950 border border-gray-800 hover:border-gold-500/40 text-[11px] font-mono text-gray-300 flex items-center justify-center gap-1 cursor-pointer transition-colors"
        >
          <ArrowUp className="w-3.5 h-3.5 text-gold-400" /> Top
        </button>
        <button
          type="button"
          onClick={() => {
            playClick();
            window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' });
            setMobileDrawerOpen(false);
          }}
          className="py-2 rounded-lg bg-void-950 border border-gray-800 hover:border-gold-500/40 text-[11px] font-mono text-gray-300 flex items-center justify-center gap-1 cursor-pointer transition-colors"
        >
          <ArrowDown className="w-3.5 h-3.5 text-emerald-400" /> End
        </button>
      </div>
    </div>
  );

  return (
    <main className="min-h-screen bg-void-950 text-white pt-24 pb-28 lg:pb-24 px-4 md:px-8 relative">
      {/* Live Reading Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-void-900 z-40">
        <div
          className="h-full bg-gradient-to-r from-emerald-400 via-gold-400 to-amber-500 transition-all duration-150"
          style={{ width: `${readPercent}%` }}
        />
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Top Breadcrumb Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-8 border-b border-gray-900">
          <Link
            to="/chapters"
            onMouseEnter={playHover}
            onClick={playClick}
            className="inline-flex items-center gap-2 text-xs font-mono text-gray-400 hover:text-gold-400 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Chapter Library
          </Link>

          <div className="flex items-center gap-2 text-[11px] font-mono text-gray-500">
            {!user && (
              <button
                type="button"
                onClick={() => openAuthModal('login')}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-gold-500/15 border border-gold-500/35 text-gold-300 hover:bg-gold-500/25 cursor-pointer mr-1"
              >
                <User className="w-3 h-3" /> Sign In to Sync Progress
              </button>
            )}
            <span>{chapter.chapterLabel}</span>
            <span>•</span>
            <span className="text-emerald-400">{readPercent}% Read</span>
          </div>
        </div>

        {/* Exact Position Resumed Notification Pill */}
        {resumedBanner && (
          <div className="mb-6 px-4 py-2.5 rounded-xl bg-emerald-950/35 border border-emerald-500/40 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-emerald-200">
            <span>
              Resumed at <strong>{resumedBanner.percent}%</strong>
              {resumedBanner.sectionTitle ? ` — ${resumedBanner.sectionTitle}` : ''}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                  setResumedBanner(null);
                }}
                className="px-2.5 py-1 rounded bg-void-950 border border-gray-700 text-gray-200 hover:text-white cursor-pointer"
              >
                Start From Top
              </button>
              <button
                type="button"
                onClick={() => setResumedBanner(null)}
                className="text-emerald-300 hover:text-white cursor-pointer"
                aria-label="Dismiss resume notice"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Two-Column Reader Layout: Main Prose + Fixed/Sticky Reader Sidebar */}
        <div className="flex flex-col lg:flex-row items-start gap-8">
          {/* Main Chapter Reading Column */}
          <div className={`flex-1 min-w-0 ${activeWidth.maxWidthClass} mx-auto w-full`}>
            {/* Chapter Title Header */}
            <div className="text-center mb-10 space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-400 text-xs font-mono font-bold">
                <Sparkles className="w-3.5 h-3.5" /> CANON ARCHIVE • {chapter.chapterLabel.toUpperCase()}
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight">
                {chapter.title}
              </h1>

              <p className="text-xs sm:text-sm font-mono text-emerald-400 tracking-wider">
                {chapter.subtitle}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs font-mono text-gray-500 pt-2">
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-gold-400" /> {chapter.readTime}
                </span>
                <span>•</span>
                <span>{chapter.wordCount.toLocaleString()} Words</span>
                <span>•</span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-emerald-400" /> {chapter.releaseDate}
                </span>
              </div>
            </div>

            {/* Chapter Summary Callout */}
            <div className="p-5 rounded-2xl bg-void-900/80 border-l-4 border-gold-500 italic text-xs md:text-sm text-gray-300 font-serif mb-6 shadow-xl">
              "{chapter.summary}"
            </div>

            {/* Synchronized World Lore Entity Connections */}
            {chapterDossier && (
              <div className="mb-6 p-4 rounded-2xl bg-void-900/75 border border-gray-800 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[10.5px] font-mono">
                  <span className="text-emerald-400 uppercase font-bold tracking-wider">
                    {chapterDossier.era?.roman}: {chapterDossier.era?.name} ({chapter.year}) • {chapter.canonStatus}
                  </span>
                  <span className="text-gray-400">Synchronized World Index</span>
                </div>
                <div className="flex flex-wrap gap-1.5 text-[11px] font-mono">
                  {chapterDossier.characters.map((ch) => (
                    <Link
                      key={ch.id}
                      to={`/supremes/${ch.id}`}
                      className="px-2.5 py-1 rounded-lg bg-gold-500/10 border border-gold-500/35 text-gold-300 hover:bg-gold-500/20"
                    >
                      {ch.name} (Lv {ch.powerLevel})
                    </Link>
                  ))}
                  {chapterDossier.kingdoms.map((k) => (
                    <Link
                      key={k.id}
                      to={`/kingdoms/${k.id}`}
                      className="px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/35 text-emerald-300 hover:bg-emerald-500/20"
                    >
                      {k.name}
                    </Link>
                  ))}
                  {chapterDossier.runes.map((r) => (
                    <Link
                      key={r.id}
                      to="/runes"
                      className="px-2.5 py-1 rounded-lg bg-purple-500/10 border border-purple-500/35 text-purple-300 hover:bg-purple-500/20"
                    >
                      {r.glyph} {r.name}
                    </Link>
                  ))}
                  {chapterDossier.wars.map((w) => (
                    <Link
                      key={w.id}
                      to="/wars"
                      className="px-2.5 py-1 rounded-lg bg-red-500/10 border border-red-500/35 text-red-300 hover:bg-red-500/20"
                    >
                      {w.name}
                    </Link>
                  ))}
                  {(chapterDossier.artifacts || []).map((art) => (
                    <Link
                      key={art.id}
                      to={`/reliquary/${art.slug}`}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-500/10 border border-amber-500/35 text-amber-300 hover:bg-amber-500/20"
                    >
                      <ArtifactThumbnail artifact={art} size="xs" className="!w-5 !h-5 !rounded" />
                      <span>{art.name}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Lore Companion Tip */}
            {prefs.showLoreLinks && (
              <div className="mb-6 px-4 py-2.5 rounded-xl bg-gold-500/10 border border-gold-500/20 flex items-center justify-between text-xs font-mono text-gold-300">
                <span className="flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-gold-400 shrink-0" /> Click any underlined term (✦) to inspect
                  canonical world lore without losing your reading spot.
                </span>
              </div>
            )}

            {/* Reading Article Body */}
            <article
              className={`space-y-6 tracking-wide p-5 sm:p-6 md:p-12 rounded-2xl border shadow-2xl transition-colors duration-200 overflow-x-hidden break-words ${activeTheme.articleClass} ${activeBgColor.className} ${activeFontFamily.className} ${activeFontStep.textClass} ${activeSpacing.className} ${prefs.textAlign === 'justify' ? 'text-justify' : 'text-left'}`}
            >
              {chapterLoading && (
                <div className="py-16 text-center space-y-3">
                  <div className="w-8 h-8 mx-auto rounded-full border-2 border-gold-500/30 border-t-gold-400 animate-spin" />
                  <p className="text-xs font-mono uppercase tracking-widest text-gold-400">
                    Streaming Chapter Manuscript...
                  </p>
                </div>
              )}

              {!chapterLoading && chapterError && (!chapter.content || chapter.content.length === 0) && (
                <div className="p-6 rounded-xl border border-rose-500/40 bg-void-950/90 text-center space-y-3">
                  <p className="text-xs font-mono text-rose-300">{chapterError}</p>
                  <p className="text-xs text-gray-400 font-sans">
                    Ensure the Aetheria Express backend and database are running to stream full chapter text.
                  </p>
                  <button
                    type="button"
                    onClick={() => loadChapterFromApi()}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gold-500 text-void-950 font-mono text-xs font-bold uppercase cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" /> Retry Stream
                  </button>
                </div>
              )}

              {!chapterLoading &&
                (chapter.content || []).map((paragraph, index) => {
                  if (!paragraph || !paragraph.trim()) return null;
                  const isSectionHeader = /^Section\s+[IVXLC]+\s+[—-]/i.test(paragraph.trim());
                  if (isSectionHeader) {
                    return (
                      <h2
                        key={index}
                        id={`para-${index}`}
                        className="scroll-mt-24 pt-8 pb-3 mt-4 border-t border-gold-500/20 first:border-t-0 first:pt-0 text-center font-serif text-xl md:text-2xl font-bold text-gold-400 tracking-wide"
                      >
                        {paragraph}
                      </h2>
                    );
                  }
                  const prevIsHeaderOrStart =
                    index === 0 || /^Section\s+[IVXLC]+\s+[—-]/i.test((chapter.content[index - 1] || '').trim());
                  return (
                    <p
                      key={index}
                      id={`para-${index}`}
                      className={
                        prevIsHeaderOrStart
                          ? 'first-letter:text-4xl first-letter:font-extrabold first-letter:text-gold-400 first-letter:mr-2 first-letter:float-left first-letter:leading-none'
                          : 'indent-6 sm:indent-8'
                      }
                    >
                      {renderParagraphWithLoreLinks(paragraph)}
                    </p>
                  );
                })}
            </article>

            {/* Chapter End Continuity Snapshot */}
            {continuityEntry && (
              <div className="mt-8 p-5 rounded-2xl bg-void-900/75 border border-gray-800 space-y-2 text-xs">
                <span className="text-[10px] font-mono uppercase text-emerald-400 font-bold tracking-wider block">
                  End-of-{continuityEntry.displayLabel} Continuity Snapshot ({continuityEntry.dateAnchor})
                </span>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {continuityEntry.plotConsequences.map((item, idx) => (
                    <div key={idx} className="p-2.5 rounded-xl bg-void-950 border border-gray-800 text-gray-300 font-sans">
                      • {item}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Reader Discussion / Comments Section */}
            <section className="mt-8 p-6 rounded-2xl bg-void-900/80 border border-gray-800 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-800/80 pb-3">
                <div className="flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-gold-400" />
                  <h2 className="font-serif font-bold text-base text-white">
                    Reader Chronicle Comments ({comments.length})
                  </h2>
                </div>
                {!user && (
                  <button
                    type="button"
                    onClick={() => openAuthModal('login')}
                    className="px-3 py-1.5 rounded-lg bg-gold-500/15 border border-gold-500/35 text-gold-300 hover:bg-gold-500/25 text-xs font-mono uppercase tracking-wider cursor-pointer"
                  >
                    Sign In to Comment
                  </button>
                )}
              </div>

              {user && (
                <form onSubmit={handlePostComment} className="space-y-3">
                  <textarea
                    rows={3}
                    maxLength={2000}
                    value={commentBody}
                    onChange={(e) => setCommentBody(e.target.value)}
                    placeholder={`Share your theories on ${chapter.chapterLabel} as ${user.username}...`}
                    className="w-full rounded-xl bg-void-950 border border-gray-800 px-4 py-3 text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-gold-500/60"
                  />
                  {commentError && (
                    <p className="text-xs font-mono text-rose-400">{commentError}</p>
                  )}
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono text-gray-500">
                      {commentBody.length} / 2000 chars
                    </span>
                    <button
                      type="submit"
                      disabled={commentSubmitting || !commentBody.trim()}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gold-500 text-void-950 font-mono text-xs font-bold uppercase tracking-wider disabled:opacity-50 cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      {commentSubmitting ? 'Posting...' : 'Post Comment'}
                    </button>
                  </div>
                </form>
              )}

              {comments.length === 0 ? (
                <p className="text-xs font-mono text-gray-500 py-3">
                  No reader notes recorded for this chapter yet. Be the first to leave an inscription.
                </p>
              ) : (
                <div className="space-y-3">
                  {comments.map((comment) => {
                    const canDelete = user && (user.id === comment.userId || user.role === 'admin');
                    return (
                      <div
                        key={comment.id}
                        className="p-4 rounded-xl bg-void-950/90 border border-gray-800/80 space-y-1.5"
                      >
                        <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-gold-300">{comment.username}</span>
                            {comment.userRole === 'admin' && (
                              <span className="px-1.5 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-[9px] uppercase">
                                Author
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-3 text-gray-500">
                            <span>{new Date(comment.createdAt).toLocaleDateString()}</span>
                            {canDelete && (
                              <button
                                type="button"
                                onClick={() => handleDeleteComment(comment.id)}
                                title="Delete comment"
                                className="text-gray-500 hover:text-rose-400 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </div>
                        <p className="text-xs sm:text-sm text-gray-300 font-sans whitespace-pre-wrap leading-relaxed">
                          {comment.body}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>

            {/* Chapter Bottom Navigation Bar */}
            <div className="mt-10 pt-8 border-t border-gray-900 flex flex-col sm:flex-row items-center justify-between gap-4">
              {prevChapter ? (
                <Link
                  to={`/chapters/${prevChapter.id}`}
                  onMouseEnter={playHover}
                  onClick={playClick}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-void-900 border border-gray-800 hover:border-gold-500 text-gray-200 font-serif font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2"
                >
                  <ChevronLeft className="w-4 h-4 text-gold-400" /> {prevChapter.title}
                </Link>
              ) : (
                <div className="hidden sm:block" />
              )}

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={markingComplete}
                  onClick={handleToggleCompleted}
                  className={`px-4 py-2 rounded-xl border text-xs font-mono cursor-pointer inline-flex items-center gap-1.5 transition-colors ${
                    isChapterCompleted
                      ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-300 font-bold'
                      : 'bg-void-900 border-gray-800 hover:border-emerald-500/45 text-gray-300'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {isChapterCompleted ? 'Completed' : 'Mark Completed'}
                </button>
                <Link
                  to="/chapters"
                  onMouseEnter={playHover}
                  onClick={playClick}
                  className="px-4 py-2 rounded-lg text-xs font-mono text-gray-500 hover:text-gold-400 transition-colors"
                >
                  All Chapters Library
                </Link>
              </div>

              {nextChapter ? (
                <Link
                  to={`/chapters/${nextChapter.id}`}
                  onMouseEnter={playHover}
                  onClick={playClick}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-gold-500 to-amber-600 text-void-950 font-serif font-extrabold text-xs uppercase tracking-wider transition-all shadow-[0_0_20px_rgba(245,158,11,0.4)] hover:shadow-[0_0_30px_rgba(245,158,11,0.7)] flex items-center justify-center gap-2"
                >
                  {nextChapter.title} <ChevronRight className="w-4 h-4" />
                </Link>
              ) : (
                <span className="text-xs font-mono text-emerald-400">Next Chapter In Writing...</span>
              )}
            </div>
          </div>

          {/* DESKTOP FIXED/STICKY READER SIDEBAR (Left or Right Dockable) */}
          <aside
            className={`hidden lg:block w-80 shrink-0 sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto rounded-2xl bg-void-900/95 backdrop-blur-md border border-gray-800 shadow-2xl p-4 space-y-4 ${
              prefs.sidebarSide === 'left' ? 'lg:order-first' : 'lg:order-last'
            }`}
          >
            <div className="flex items-center justify-between pb-2.5 border-b border-gray-800">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-gold-400" />
                <span className="font-serif font-bold text-sm text-white tracking-wide">Reader Terminal</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  playClick();
                  setPrefs((prev) => ({
                    ...prev,
                    sidebarSide: prev.sidebarSide === 'right' ? 'left' : 'right'
                  }));
                }}
                title={prefs.sidebarSide === 'right' ? 'Dock sidebar to left' : 'Dock sidebar to right'}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-void-950 border border-gray-800 hover:border-gold-500/40 text-[10px] font-mono text-gray-400 hover:text-gold-300 cursor-pointer transition-colors"
              >
                {prefs.sidebarSide === 'right' ? (
                  <>
                    <PanelLeft className="w-3 h-3" /> Left
                  </>
                ) : (
                  <>
                    <PanelRight className="w-3 h-3" /> Right
                  </>
                )}
              </button>
            </div>

            {renderReaderControlsBody(false)}
          </aside>
        </div>
      </div>

      {/* MOBILE FIXED BOTTOM READER BAR */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-void-900/95 backdrop-blur-md border-t border-gray-800 px-2.5 sm:px-4 py-2.5 shadow-[0_-8px_30px_rgba(0,0,0,0.6)]">
        <div className="max-w-xl mx-auto flex items-center justify-between gap-1.5 sm:gap-2">
          {/* Progress Pill */}
          <span className="px-2 sm:px-2.5 py-1.5 rounded-lg bg-void-950 border border-gray-800 text-[11px] font-mono text-emerald-400 font-bold shrink-0">
            {readPercent}%<span className="hidden sm:inline"> Read</span>
          </span>

          {/* Quick Text Size - / + */}
          <div className="flex items-center gap-0.5 sm:gap-1 bg-void-950 border border-gray-800 rounded-lg p-0.5">
            <button
              type="button"
              aria-label="Decrease reading text size"
              onClick={() => adjustFontSize(-1)}
              disabled={prefs.fontSizeIndex === 0}
              className="px-2 py-1 rounded text-xs font-mono text-gray-200 disabled:opacity-35 cursor-pointer"
            >
              A-
            </button>
            <span className="hidden sm:inline text-[10px] font-mono text-gold-400 px-1">{activeFontStep.label}</span>
            <button
              type="button"
              aria-label="Increase reading text size"
              onClick={() => adjustFontSize(1)}
              disabled={prefs.fontSizeIndex === FONT_SIZE_STEPS.length - 1}
              className="px-2 py-1 rounded text-xs font-mono text-gray-200 disabled:opacity-35 cursor-pointer"
            >
              A+
            </button>
          </div>

          {/* Bookmark Quick Button */}
          <button
            type="button"
            aria-label={bookmark ? 'Update saved bookmark' : 'Save reading bookmark'}
            onClick={handleSaveBookmark}
            title="Save reading spot"
            className={`p-2 rounded-lg border cursor-pointer shrink-0 ${
              bookmark
                ? 'bg-gold-500/15 border-gold-500/40 text-gold-400'
                : 'bg-void-950 border-gray-800 text-gray-300'
            }`}
          >
            <Bookmark className="w-4 h-4" />
          </button>

          {/* Open Contents & Settings Drawer */}
          <button
            type="button"
            aria-label="Open reader controls and sections"
            onClick={() => {
              playClick();
              setMobileDrawerOpen(true);
            }}
            className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg bg-gold-500 text-void-950 font-mono font-bold text-xs cursor-pointer shrink-0"
          >
            <ListOrdered className="w-3.5 h-3.5" />
            <span>Controls</span>
          </button>
        </div>
      </div>

      {/* MOBILE SLIDE-UP READER DRAWER */}
      <AnimatePresence>
        {mobileDrawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileDrawerOpen(false)}
            className="lg:hidden fixed inset-0 z-50 bg-void-950/80 backdrop-blur-sm flex items-end"
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-h-[85vh] overflow-y-auto rounded-t-3xl bg-void-900 border-t border-gold-500/30 p-5 space-y-4"
            >
              <div className="flex items-center justify-between pb-3 border-b border-gray-800">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-gold-400" />
                  <span className="font-serif font-bold text-base text-white">Reader Controls & Contents</span>
                </div>
                <button
                  type="button"
                  aria-label="Close reader controls drawer"
                  onClick={() => setMobileDrawerOpen(false)}
                  className="p-1.5 rounded-full bg-void-950 border border-gray-800 text-gray-400 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              {renderReaderControlsBody(true)}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* COMPANION LORE QUICK-INSPECTOR DRAWER / MODAL */}
      <AnimatePresence>
        {activeLoreRef && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-void-950/80 backdrop-blur-sm"
            onClick={() => setActiveLoreRef(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md p-6 rounded-2xl bg-void-900 border border-gold-500/50 shadow-2xl relative"
            >
              <button
                type="button"
                aria-label="Close lore quick-inspector"
                onClick={() => setActiveLoreRef(null)}
                className="absolute top-4 right-4 p-1.5 rounded-full bg-void-950 text-gray-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2 mb-3 text-xs font-mono">
                <span className="px-2 py-0.5 rounded bg-gold-500/20 text-gold-400 border border-gold-500/30 uppercase font-bold">
                  {activeLoreRef.type} Lore
                </span>
                <span className="px-2 py-0.5 rounded bg-void-950 text-emerald-400 border border-gray-800">
                  {activeLoreRef.levelBadge}
                </span>
              </div>

              <h3 className="font-serif font-extrabold text-2xl text-white mb-1">
                {activeLoreRef.name}
              </h3>
              <p className="text-xs font-mono text-gold-400 mb-4">
                {activeLoreRef.title}
              </p>

              <p className="text-xs sm:text-sm text-gray-300 font-sans leading-relaxed mb-6 p-3 rounded-xl bg-void-950 border border-gray-800">
                {activeLoreRef.summary}
              </p>

              <div className="flex items-center gap-3">
                <Link
                  to={activeLoreRef.href}
                  onClick={playClick}
                  className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-gold-500 to-amber-600 text-void-950 font-serif font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 hover:shadow-[0_0_15px_rgba(245,158,11,0.4)] transition-all"
                >
                  Inspect Full World Dossier <ExternalLink className="w-3.5 h-3.5" />
                </Link>
                <button
                  onClick={() => setActiveLoreRef(null)}
                  className="px-4 py-2.5 rounded-xl bg-void-950 border border-gray-800 text-gray-400 hover:text-white text-xs font-mono cursor-pointer"
                >
                  Dismiss
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
