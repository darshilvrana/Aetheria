import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CHAPTERS_DATA,
  TOTAL_WEBNOVEL_WORDS,
  VOLUME_METADATA,
  VOLUME_ONE_SERIES_BIBLE,
  VOLUME_ONE_ROADMAP,
  TOTAL_PLANNED_VOLUME_CHAPTERS,
} from '../data/chapters.js';
import { NOVEL_CONTINUITY_LEDGER } from '../data/novel/continuity.js';
import { useAudioContext } from '../context/AudioContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { apiClient } from '../services/api.js';
import { AetheriaSelect } from '../components/ui/AetheriaSelect.jsx';
import { CharacterIcon } from '../components/ui/CharacterVisual.jsx';
import {
  BookOpen,
  Clock,
  ChevronRight,
  Sparkles,
  BookMarked,
  Layers,
  CheckCircle2,
  Map,
  ShieldAlert,
  Compass,
  ScrollText,
  Lock,
  Eye,
  EyeOff
} from 'lucide-react';

function loadSavedProgress() {
  if (typeof window === 'undefined') return {};
  try {
    return JSON.parse(localStorage.getItem('aetheria_reading_progress_v1') || '{}');
  } catch {
    return {};
  }
}

export function ChaptersPage() {
  const { playHover, playClick } = useAudioContext();
  const { user, continueReading, refreshReaderSummary, openAuthModal } = useAuth();
  const [chaptersList, setChaptersList] = useState(CHAPTERS_DATA);
  const [roadmapArcs, setRoadmapArcs] = useState(VOLUME_ONE_ROADMAP);
  const [totalPublishedWords, setTotalPublishedWords] = useState(TOTAL_WEBNOVEL_WORDS);
  const [apiSource, setApiSource] = useState('cache'); // 'api' | 'cache'
  const [savedProgress, setSavedProgress] = useState({});
  const [savedBookmarks, setSavedBookmarks] = useState({});
  const [activeTab, setActiveTab] = useState('published'); // 'published' | 'roadmap' | 'bible'
  const [showContinuity, setShowContinuity] = useState(false);
  const [revealAntagonistInfo, setRevealAntagonistInfo] = useState(false);
  const [selectedArcFilter, setSelectedArcFilter] = useState('all'); // 'all' | 'arc-1' | 'arc-2' | ...
  const [chapterRange, setChapterRange] = useState('all'); // 'all' | 'start-end'
  const [chapterSearch, setChapterSearch] = useState('');

  useEffect(() => {
    document.title = 'Volume One: The Unwritten Absolute | Aetheria Webnovel';
    setSavedProgress(loadSavedProgress());

    const controller = new AbortController();
    Promise.allSettled([
      apiClient.getNovelOverview(controller.signal),
      apiClient.getChapters({ limit: 200 }, controller.signal),
    ]).then(([overviewRes, chaptersRes]) => {
      if (overviewRes.status === 'fulfilled' && overviewRes.value?.roadmap?.length) {
        setRoadmapArcs(overviewRes.value.roadmap);
      }
      if (chaptersRes.status === 'fulfilled' && Array.isArray(chaptersRes.value?.items) && chaptersRes.value.items.length > 0) {
        setChaptersList(chaptersRes.value.items);
        if (typeof chaptersRes.value.totalWords === 'number') {
          setTotalPublishedWords(chaptersRes.value.totalWords);
        }
        setApiSource('api');
      }
    });

    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!user) {
      setSavedProgress(loadSavedProgress());
      setSavedBookmarks({});
      return;
    }
    const controller = new AbortController();
    Promise.allSettled([
      apiClient.getProgress(controller.signal),
      apiClient.getBookmarks(controller.signal),
    ]).then(([progRes, bmRes]) => {
      if (progRes.status === 'fulfilled') {
        const local = loadSavedProgress();
        const merged = { ...local };
        for (const [chapId, item] of Object.entries(progRes.value?.progress || {})) {
          const prevPct = merged[chapId]?.percent || 0;
          merged[chapId] = {
            ...item,
            percent: Math.max(prevPct, item?.percent || 0),
          };
        }
        setSavedProgress(merged);
      }
      if (bmRes.status === 'fulfilled' && bmRes.value?.bookmarks) {
        setSavedBookmarks(bmRes.value.bookmarks);
      }
    });

    return () => controller.abort();
  }, [user]);

  const bible = VOLUME_ONE_SERIES_BIBLE;

  return (
    <main className="min-h-screen bg-void-950 text-white pt-24 pb-20 px-4 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Volume One Header */}
        <div className="text-center max-w-4xl mx-auto mb-10">
          <span className="text-xs font-mono text-gold-400 uppercase tracking-[0.3em] block mb-2">
            OFFICIAL WEBNOVEL REBOOT • {NOVEL_CONTINUITY_LEDGER.currentCanonicalYear} • SINGLE-VOLUME SAGA
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            {VOLUME_METADATA.title.toUpperCase()}
          </h1>
          <p className="mt-4 text-sm md:text-base text-gray-300 font-sans leading-relaxed">
            Once standing at the <strong>Level 999 Absolute Apex</strong> beyond gods, time, and causality,{' '}
            <strong className="text-gold-300">Aetherion-Zero</strong> is cast down during a failed Level 1000 ascension into a fragile{' '}
            <strong>Level 1 mortal body</strong>—retaining every memory and cosmic law as he climbs back across a runepunk world toward{' '}
            <strong className="text-rose-300">Ouroboros the World-Eater</strong>.
          </p>

          {/* Honest Live Metrics Bar */}
          <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-3 px-5 py-2.5 rounded-full bg-void-900 border border-gray-800 text-xs font-mono text-gray-300">
            <span className="flex items-center gap-1.5 text-emerald-400 font-bold">
              <Sparkles className="w-3.5 h-3.5" /> Published: {chaptersList.length} Chapter
              {chaptersList.length !== 1 ? 's' : ''}
            </span>
            <span className="text-gray-600">•</span>
            <span className="text-white font-semibold">
              Published Words: {totalPublishedWords.toLocaleString()}
            </span>
            <span className="text-gray-600">•</span>
            <span className="text-gold-400 font-bold">
              Master Roadmap: {TOTAL_PLANNED_VOLUME_CHAPTERS.toLocaleString()} Planned ({roadmapArcs.length} Arcs)
            </span>
            <span className="text-gray-600">•</span>
            <span className="text-sky-300">
              {apiSource === 'api' ? 'PostgreSQL Live API' : '3,000+ Words / Chapter Standard'}
            </span>
          </div>

          {user?.role === 'admin' && (
            <div className="mt-4">
              <Link
                to="/admin"
                onClick={playClick}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-300 hover:bg-amber-500/25 font-mono text-xs uppercase tracking-wider transition-colors"
              >
                Open Author Publishing CMS →
              </Link>
            </div>
          )}
        </div>

        {/* Protagonist & Threat Overview Card */}
        <div className="mb-10 grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 p-6 rounded-2xl bg-void-900/90 border border-gold-500/35 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[10.5px] font-mono uppercase tracking-widest text-gold-400 font-bold">
                Exclusive Volume One Protagonist
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-[10.5px] font-mono text-emerald-300 font-bold">
                Latest Published Level: Lv {NOVEL_CONTINUITY_LEDGER.currentProtagonistLevel} (Trained Mortal)
              </span>
            </div>
            <div className="flex items-center gap-4">
              <CharacterIcon
                character={{ id: bible.protagonist.entityId, name: bible.protagonist.name }}
                size="md"
              />
              <h2 className="font-serif text-2xl font-extrabold text-white">{bible.protagonist.name}</h2>
            </div>
            <p className="text-xs text-gray-300 font-sans leading-relaxed">
              {bible.protagonist.priorStatus}. Possesses <strong>full original cosmic knowledge</strong> and an{' '}
              <strong>immortal spiritual Source</strong>, trapped inside a vulnerable Level 1 human body with sealed authorities.
            </p>
            <div className="flex flex-wrap gap-2 pt-1 text-[11px] font-mono">
              <span className="px-2.5 py-1 rounded-lg bg-void-950 border border-gray-800 text-gold-300">
                Mortal Goal: Lv 1 → Lv 999
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-void-950 border border-gray-800 text-purple-300">
                Unresolved Horizon: Lv 1000
              </span>
              <Link
                to={`/supremes/${bible.protagonist.entityId}`}
                onClick={playClick}
                className="px-2.5 py-1 rounded-lg bg-gold-500/10 border border-gold-500/40 text-gold-300 hover:bg-gold-500/20"
              >
                Inspect Sealed Lore Profile →
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 p-6 rounded-2xl bg-void-900/90 border border-rose-500/30 space-y-3 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="text-[10.5px] font-mono uppercase tracking-widest text-rose-400 font-bold">
                  {revealAntagonistInfo ? 'Ultimate Existential Threat' : 'Sealed Convergence Threat'}
                </span>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-rose-500/15 border border-rose-500/35 text-[10.5px] font-mono text-rose-300 font-bold">
                    {revealAntagonistInfo ? `Lv ${bible.antagonistForce.powerLevel} • Primordial-Tier` : 'CLASSIFIED • SPOILER'}
                  </span>
                </div>
              </div>

              {revealAntagonistInfo ? (
                <div className="space-y-3">
                  <h2 className="font-serif text-2xl font-extrabold text-white">{bible.antagonistForce.name}</h2>
                  <p className="text-xs text-gray-300 font-sans leading-relaxed">
                    {bible.antagonistForce.convergenceQuestion}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <Link
                      to={`/supremes/${bible.antagonistForce.entityId}`}
                      onClick={playClick}
                      className="inline-block px-2.5 py-1 rounded-lg bg-rose-500/10 border border-rose-500/35 text-[11px] font-mono text-rose-300 hover:bg-rose-500/20"
                    >
                      View Genesis Threat Profile →
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        playClick();
                        setRevealAntagonistInfo(false);
                      }}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-void-950 border border-gray-800 text-[11px] font-mono text-gray-400 hover:text-white cursor-pointer"
                    >
                      <EyeOff className="w-3.5 h-3.5" /> Hide Threat Info
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <h2 className="font-serif text-xl font-extrabold text-gray-300 flex items-center gap-2">
                    <Lock className="w-4 h-4 text-rose-400 shrink-0" /> Unrevealed End-Volume Entity
                  </h2>
                  <p className="text-xs text-gray-400 font-sans leading-relaxed">
                    Identity, power classification, and endgame convergence spoilers are hidden by default to preserve Volume One’s gradual mystery reveal.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      playClick();
                      setRevealAntagonistInfo(true);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-500/15 border border-rose-500/40 text-[11px] font-mono font-bold text-rose-300 hover:bg-rose-500/25 cursor-pointer transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5" /> Click to Unhide Threat Info
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Synchronized Continue Reading & Cross-Device Bar */}
        {(() => {
          const localEntries = Object.entries(savedProgress)
            .map(([id, val]) => ({ chapterId: Number(id), ...(typeof val === 'object' ? val : { percent: Number(val) }) }))
            .filter((e) => e.percent > 0)
            .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
          const fallbackTarget = localEntries[0] || null;
          const activeTarget = continueReading || (fallbackTarget
            ? {
                chapterId: fallbackTarget.chapterId,
                percent: fallbackTarget.percent,
                title: chaptersList.find((c) => c.id === fallbackTarget.chapterId)?.title || `Chapter ${fallbackTarget.chapterId}`,
                chapterLabel: chaptersList.find((c) => c.id === fallbackTarget.chapterId)?.chapterLabel || `Ch. ${fallbackTarget.chapterId}`,
                sectionTitle: fallbackTarget.sectionTitle,
              }
            : null);

          return (
            <div className="mb-8 p-5 rounded-2xl bg-void-900/90 border border-gold-500/35 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xl">
              <div className="space-y-1">
                <span className="text-[10.5px] font-mono uppercase tracking-widest text-emerald-400 font-bold block">
                  {user ? `Cloud Sync Active • ${user.displayName || user.username}` : 'Guest Local Reader Cache'}
                </span>
                <h2 className="font-serif text-lg sm:text-xl font-bold text-white">
                  {activeTarget
                    ? `${activeTarget.chapterLabel}: ${activeTarget.title}`
                    : 'Begin Your Chronicle at Chapter 1'}
                </h2>
                {activeTarget ? (
                  <p className="text-xs font-mono text-gray-400">
                    {activeTarget.resumePercent ?? activeTarget.percent}% Read
                    {activeTarget.sectionTitle ? ` • ${activeTarget.sectionTitle}` : ''}
                  </p>
                ) : (
                  <p className="text-xs text-gray-400">
                    {user
                      ? 'Automatic position saving activates as soon as you open and read a chapter.'
                      : 'Read freely as a guest, or sign in to synchronize exact chapter progress across devices.'}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <Link
                  to={activeTarget ? `/chapters/${activeTarget.chapterId}?resume=1` : '/chapters/1'}
                  onClick={playClick}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 via-gold-500 to-amber-400 text-void-950 font-serif font-extrabold text-xs uppercase tracking-wider inline-flex items-center gap-2 shadow-[0_0_18px_rgba(245,158,11,0.35)]"
                >
                  <BookOpen className="w-4 h-4" />
                  {activeTarget ? 'Continue Reading' : 'Read Chapter 1'}
                </Link>
                {user ? (
                  <Link
                    to="/dashboard"
                    onClick={playClick}
                    className="px-4 py-2.5 rounded-xl bg-void-950 border border-gray-800 hover:border-gold-400 text-gray-200 font-mono text-xs uppercase"
                  >
                    Personal Archive
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() => openAuthModal('login')}
                    className="px-4 py-2.5 rounded-xl bg-void-950 border border-gold-500/40 text-gold-300 hover:bg-gold-500/15 font-mono text-xs uppercase cursor-pointer"
                  >
                    Sign In to Sync
                  </button>
                )}
              </div>
            </div>
          );
        })()}

        {/* Navigation Tabs: Published / Master Roadmap / Series Bible */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
          {[
            { id: 'published', label: `Published Chapters (${chaptersList.length})`, icon: BookOpen },
            { id: 'roadmap', label: `1,000+ Chapter Master Roadmap (${roadmapArcs.length} Arcs)`, icon: Map },
            { id: 'bible', label: 'Series Bible & Progression Rules', icon: ScrollText },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  playClick();
                  setActiveTab(tab.id);
                }}
                className={`px-5 py-2.5 rounded-xl border text-xs font-mono uppercase tracking-wider flex items-center gap-2 cursor-pointer transition-all ${
                  active
                    ? 'bg-gold-500 text-void-950 border-gold-400 font-bold shadow-[0_0_20px_rgba(245,158,11,0.3)]'
                    : 'bg-void-900 border-gray-800 text-gray-300 hover:border-gold-500/40'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: PUBLISHED CHAPTERS */}
        {activeTab === 'published' && (() => {
          const arcFiltered = chaptersList.filter(
            (ch) => selectedArcFilter === 'all' || ch.arcId === selectedArcFilter
          );
          const publishedArcOptions = [
            { value: 'all', label: 'All Published Arcs', badge: `${chaptersList.length} Ch.` },
            ...roadmapArcs
              .filter((arc) => chaptersList.some((ch) => ch.arcId === arc.id))
              .map((arc) => {
                const count = chaptersList.filter((ch) => ch.arcId === arc.id).length;
                return {
                  value: arc.id,
                  label: arc.title,
                  meta: `Ch. ${arc.chapterStart}–${arc.chapterEnd} • ${arc.levelRange}`,
                  badge: `${count}/${arc.plannedCount}`,
                };
              }),
          ];

          const chunkSize = 15;
          const rangeOptions = [{ value: 'all', label: `All Shown`, badge: `${arcFiltered.length}` }];
          if (arcFiltered.length > chunkSize) {
            const minId = arcFiltered[0]?.id || 1;
            const maxId = arcFiltered[arcFiltered.length - 1]?.id || minId;
            for (let start = minId; start <= maxId; start += chunkSize) {
              const end = Math.min(maxId, start + chunkSize - 1);
              const countInSlice = arcFiltered.filter((c) => c.id >= start && c.id <= end).length;
              if (countInSlice > 0) {
                rangeOptions.push({
                  value: `${start}-${end}`,
                  label: `Ch. ${start}–${end}`,
                  badge: `${countInSlice}`,
                });
              }
            }
          }

          const visibleChapters = arcFiltered.filter((chapter) => {
            if (chapterRange !== 'all') {
              const [minStr, maxStr] = chapterRange.split('-');
              const min = Number(minStr);
              const max = Number(maxStr);
              if (chapter.id < min || chapter.id > max) return false;
            }
            const q = chapterSearch.trim().toLowerCase();
            if (!q) return true;
            return (
              chapter.title.toLowerCase().includes(q) ||
              chapter.subtitle.toLowerCase().includes(q) ||
              chapter.summary.toLowerCase().includes(q) ||
              String(chapter.arcTitle || '').toLowerCase().includes(q)
            );
          });

          return (
          <div className="space-y-6 mb-14">
            {/* Arc, Range & Search Filter Bar */}
            <div className="p-4 rounded-2xl bg-void-900/80 border border-gray-800 grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
              <div className="md:col-span-4">
                <AetheriaSelect
                  ariaLabel="Filter published chapters by story arc"
                  icon={Layers}
                  variant="compact"
                  value={selectedArcFilter}
                  onChange={(val) => {
                    setSelectedArcFilter(val);
                    setChapterRange('all');
                  }}
                  options={publishedArcOptions}
                />
              </div>

              <div className="md:col-span-3">
                <AetheriaSelect
                  ariaLabel="Filter published chapters by chapter range"
                  icon={BookOpen}
                  variant="compact"
                  value={chapterRange}
                  onChange={setChapterRange}
                  options={rangeOptions}
                />
              </div>

              <div className="md:col-span-5">
                <input
                  type="text"
                  value={chapterSearch}
                  onChange={(e) => setChapterSearch(e.target.value)}
                  placeholder="Search chapters by title, keyword, or location..."
                  className="w-full px-3.5 py-2 rounded-xl bg-void-950 border border-gray-800 text-xs font-mono text-gray-200 placeholder-gray-500 focus:outline-none focus:border-gold-500/60"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {visibleChapters.map((chapter) => {
                const prog = savedProgress[chapter.id];
                const pct = prog?.percent || 0;
                const completed = Boolean(prog?.isCompleted || pct >= 95);
                const bookmarked = Boolean(savedBookmarks[chapter.id]);
                return (
                  <motion.div
                    key={chapter.id}
                    whileHover={{ y: -6, scale: 1.01 }}
                    transition={{ duration: 0.25 }}
                    className="p-8 rounded-2xl bg-void-900/90 border border-gold-500/35 hover:border-gold-400 shadow-2xl flex flex-col justify-between group relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/5 rounded-full blur-2xl group-hover:bg-gold-500/15 transition-all" />

                    <div>
                      <div className="flex items-center justify-between text-xs font-mono text-gray-400 mb-3 gap-2">
                        <span className="flex items-center gap-1 text-gold-400 font-bold px-2.5 py-0.5 rounded bg-gold-500/10 border border-gold-500/25">
                          <BookMarked className="w-3.5 h-3.5" /> {chapter.chapterLabel}
                        </span>
                        <div className="flex items-center gap-1.5">
                          {bookmarked && (
                            <span className="px-2 py-0.5 rounded bg-gold-500/15 border border-gold-500/35 text-gold-300 text-[10px] font-bold">
                              Bookmarked
                            </span>
                          )}
                          <span className="px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[10px] font-bold uppercase">
                            Published
                          </span>
                        </div>
                      </div>

                      <div className="text-[11px] font-mono text-purple-300 mb-2">
                        {chapter.arcTitle} • Hero Lv {chapter.protagonistLevel}
                      </div>

                      <h2 className="font-serif font-extrabold text-xl text-white group-hover:text-gold-400 transition-colors mb-2">
                        {chapter.title}
                      </h2>
                      <p className="text-xs font-mono text-emerald-400/90 mb-3">{chapter.subtitle}</p>
                      <p className="text-xs text-gray-300 font-sans leading-relaxed mb-5">
                        {chapter.summary}
                      </p>
                    </div>

                    <div>
                      {pct > 0 && (
                        <div className="mb-3 space-y-1">
                          <div className="flex items-center justify-between text-[10px] font-mono">
                            <span className={completed ? 'text-emerald-400 font-bold flex items-center gap-1' : 'text-gold-300'}>
                              {completed && <CheckCircle2 className="w-3 h-3" />}
                              {completed ? 'Completed' : `Reading Progress: ${pct}%`}
                            </span>
                            <span className="text-gray-500">{chapter.sections?.length || 0} Sections</span>
                          </div>
                          <div className="w-full h-1 rounded-full bg-void-950 overflow-hidden">
                            <div
                              className={`h-full rounded-full ${completed ? 'bg-emerald-400' : 'bg-gold-400'}`}
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      )}

                      <div className="flex items-center justify-between text-[11px] font-mono text-gray-500 border-t border-gray-800/80 pt-4 mb-4">
                        <span className="text-gray-200 font-semibold">{chapter.wordCount.toLocaleString()} Words</span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3 text-emerald-400" /> {chapter.readTime}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <Link
                          to={`/chapters/${chapter.id}${pct > 5 && !completed ? '?resume=1' : ''}`}
                          onMouseEnter={playHover}
                          onClick={playClick}
                          className="flex-1 py-3 rounded-xl bg-gradient-to-r from-gold-500 to-amber-600 text-void-950 font-serif font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(245,158,11,0.3)] hover:shadow-[0_0_25px_rgba(245,158,11,0.6)] transition-all cursor-pointer"
                        >
                          <BookOpen className="w-4 h-4" />
                          {pct > 5 && !completed ? `Resume ${chapter.chapterLabel}` : `Read ${chapter.chapterLabel}`}
                          <ChevronRight className="w-4 h-4" />
                        </Link>
                        {user && (
                          <button
                            type="button"
                            title={completed ? 'Marked Completed (click to unmark)' : 'Mark Chapter Completed'}
                            onClick={async () => {
                              playClick();
                              const nextVal = !completed;
                              const res = await apiClient.setChapterComplete(chapter.id, nextVal).catch(() => null);
                              if (res?.progress) {
                                setSavedProgress((prev) => ({ ...prev, [chapter.id]: res.progress }));
                                refreshReaderSummary();
                              }
                            }}
                            className={`p-3 rounded-xl border transition-colors cursor-pointer shrink-0 ${
                              completed
                                ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-300'
                                : 'bg-void-950 border-gray-800 hover:border-emerald-500/40 text-gray-400 hover:text-emerald-300'
                            }`}
                          >
                            <CheckCircle2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}

              {/* Upcoming Sequential Writing Slot Notice */}
              <div className="p-8 rounded-2xl bg-void-900/40 border border-dashed border-gray-800 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="px-2.5 py-0.5 rounded bg-void-950 border border-gray-800 text-gray-400">
                      Chapter {chaptersList.length + 1} – {TOTAL_PLANNED_VOLUME_CHAPTERS}
                    </span>
                    <span className="text-amber-400 flex items-center gap-1 text-[10.5px]">
                      <Lock className="w-3 h-3" /> Planned
                    </span>
                  </div>
                  <h3 className="font-serif font-bold text-lg text-gray-200">
                    Sequential Manuscript Queue
                  </h3>
                  <p className="text-xs text-gray-400 font-sans leading-relaxed">
                    Every upcoming chapter across Arcs I–XII is written sequentially to a strict{' '}
                    <strong>3,000+ actual word</strong> literary standard and verified before publication. Unwritten chapters are tracked honestly in the Master Roadmap rather than displayed with fake word counts.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    playClick();
                    setActiveTab('roadmap');
                  }}
                  className="mt-6 w-full py-2.5 rounded-xl bg-void-950 border border-gold-500/40 text-gold-400 font-mono text-xs uppercase tracking-wider hover:bg-gold-500/10 cursor-pointer"
                >
                  Inspect 1,020-Chapter Roadmap →
                </button>
              </div>
            </div>
          </div>
          );
        })()}

        {/* TAB 2: 1,000+ CHAPTER MASTER ROADMAP */}
        {activeTab === 'roadmap' && (
          <div className="space-y-4 mb-14">
            <div className="p-5 rounded-2xl bg-void-900/80 border border-gray-800 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
              <span className="text-gold-400 font-bold uppercase flex items-center gap-2">
                <Compass className="w-4 h-4" /> Volume One Master Story Architecture — {TOTAL_PLANNED_VOLUME_CHAPTERS.toLocaleString()} Planned Chapters
              </span>
              <span className="text-emerald-400">
                Published: {chaptersList.length} • Remaining Planned: {TOTAL_PLANNED_VOLUME_CHAPTERS - chaptersList.length}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {roadmapArcs.map((arc) => {
                const publishedInArc = chaptersList.filter((c) => c.arcId === arc.id).length;
                return (
                  <div
                    key={arc.id}
                    className={`p-6 rounded-2xl bg-void-900/85 border ${
                      publishedInArc > 0 ? 'border-gold-500/50' : 'border-gray-800'
                    } space-y-3`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
                      <span className="px-2.5 py-0.5 rounded bg-gold-500/15 text-gold-300 border border-gold-500/35 font-bold">
                        Ch. {arc.chapterStart} – {arc.chapterEnd} ({arc.plannedCount} Chapters)
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded border font-bold ${
                          publishedInArc > 0
                            ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35'
                            : 'bg-void-950 text-gray-400 border-gray-800'
                        }`}
                      >
                        {publishedInArc > 0 ? `${publishedInArc} / ${arc.plannedCount} Published` : `0 / ${arc.plannedCount} Planned`}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-serif font-extrabold text-lg text-white">{arc.title}</h3>
                      <div className="text-[11px] font-mono text-emerald-400 mt-0.5">
                        {arc.levelRange} • {arc.powerTier} • {arc.primaryContinents.join(', ')}
                      </div>
                    </div>

                    <p className="text-xs text-gray-300 font-sans leading-relaxed">{arc.coreTheme}</p>

                    <div className="p-3 rounded-xl bg-void-950 border border-gray-800/80 text-[11px] text-gray-400 space-y-1">
                      <p>
                        <strong className="text-gray-200">Opening:</strong> {arc.narrativeSpan.beginning}
                      </p>
                      <p>
                        <strong className="text-gray-200">Climax:</strong> {arc.narrativeSpan.climax}
                      </p>
                      <p>
                        <strong className="text-emerald-300">Impact:</strong> {arc.worldConsequences}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 3: SERIES BIBLE & PROGRESSION RULES */}
        {activeTab === 'bible' && (
          <div className="space-y-6 mb-14">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Retained Faculties vs Mortal Restrictions */}
              <div className="p-6 rounded-2xl bg-void-900/85 border border-gray-800 space-y-4">
                <h3 className="font-serif font-bold text-lg text-white">
                  Protagonist Paradox: Knowledge Without Power
                </h3>
                <div className="space-y-2">
                  <span className="text-[10.5px] font-mono uppercase text-emerald-400 font-bold block">
                    Retained Unbroken Faculties
                  </span>
                  <ul className="space-y-1.5 text-xs text-gray-300">
                    {bible.protagonist.retainedFaculties.map((item, idx) => (
                      <li key={idx}>• {item}</li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-2 pt-3 border-t border-gray-800">
                  <span className="text-[10.5px] font-mono uppercase text-rose-400 font-bold block">
                    Mortal Vessel Constraints (Level 1 Start)
                  </span>
                  <ul className="space-y-1.5 text-xs text-gray-300">
                    {bible.protagonist.restrictions.map((item, idx) => (
                      <li key={idx}>• {item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Anchor Covenant / Mortality & Revival Rules */}
              <div className="p-6 rounded-2xl bg-void-900/85 border border-amber-500/30 space-y-3">
                <h3 className="font-serif font-bold text-lg text-white flex items-center gap-2">
                  <ShieldAlert className="w-5 h-5 text-amber-400" /> The Anchor Covenant (Immortal Source Rules)
                </h3>
                <div className="space-y-2.5">
                  {bible.protagonist.mortalityAndRevivalRules.map((item) => (
                    <div key={item.rule} className="p-3 rounded-xl bg-void-950 border border-gray-800 text-xs">
                      <div className="font-mono font-bold text-gold-300">{item.rule}</div>
                      <p className="text-gray-300 mt-1 leading-relaxed">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 8-Axis Progression Framework */}
            <div className="p-6 rounded-2xl bg-void-900/85 border border-gray-800 space-y-4">
              <h3 className="font-serif font-bold text-lg text-white">
                Eight Axes of Restoration (Level 1 → Level 999)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {bible.progressionAxes.map((ax) => (
                  <div key={ax.axis} className="p-3.5 rounded-xl bg-void-950 border border-gray-800 text-xs space-y-1">
                    <div className="font-mono font-bold text-gold-400">{ax.axis}</div>
                    <p className="text-gray-300 leading-relaxed">{ax.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Central Novel Continuity Ledger */}
        <div className="mb-14 p-6 md:p-8 rounded-2xl bg-void-900/75 border border-gray-800">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-[10.5px] font-mono text-emerald-400 uppercase tracking-widest font-bold flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5" /> Synchronized Manuscript Continuity
              </span>
              <h3 className="font-serif text-xl font-bold text-white mt-1">
                Chronological State Ledger (Aetherion-Zero Level, Condition &amp; World State)
              </h3>
            </div>
            <button
              type="button"
              onClick={() => {
                playClick();
                setShowContinuity((prev) => !prev);
              }}
              className="px-4 py-2 rounded-xl bg-void-950 border border-gold-500/40 text-xs font-mono text-gold-400 hover:bg-gold-500/10 cursor-pointer"
            >
              {showContinuity ? 'Hide Continuity Ledger' : 'Inspect Continuity Tracker'}
            </button>
          </div>

          {showContinuity && (
            <div className="mt-6 pt-6 border-t border-gray-800 grid grid-cols-1 lg:grid-cols-2 gap-5">
              {NOVEL_CONTINUITY_LEDGER.chronologyOrder.map((entry) => (
                <div key={entry.chapterId} className="p-4 rounded-xl bg-void-950 border border-gray-800 space-y-3 text-xs">
                  <div>
                    <span className="text-[10px] font-mono text-gold-400 uppercase font-bold block">
                      {entry.displayLabel} • {entry.dateAnchor}
                    </span>
                    <h4 className="font-serif font-bold text-sm text-white mt-0.5">{entry.title}</h4>
                    <p className="text-[11px] font-mono text-emerald-400 mt-0.5">{entry.location}</p>
                  </div>
                  <div className="space-y-2 border-t border-gray-800/80 pt-2">
                    {entry.characterStates.map((cs) => (
                      <div key={cs.leaderId} className="text-[11px] text-gray-300 leading-snug">
                        <strong className="text-white">{cs.name}:</strong> {cs.location} ({cs.injuries})
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-gray-800/80 pt-2 text-[11px] text-gray-400 space-y-1">
                    {entry.plotConsequences.map((con, idx) => (
                      <p key={idx}>• {con}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
