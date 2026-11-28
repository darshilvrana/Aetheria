import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CHAPTERS_DATA, TOTAL_PLANNED_VOLUME_CHAPTERS, VOLUME_METADATA } from '../../data/chapters.js';
import { resolveChapterDossier } from '../../data/worldGraph.js';
import { useAudioContext } from '../../context/AudioContext.jsx';
import { apiClient } from '../../services/api.js';
import { BookOpen, Clock, X, BookMarked, ExternalLink } from 'lucide-react';

export function ReaderSection() {
  const [featuredChapters, setFeaturedChapters] = useState(() => CHAPTERS_DATA.slice(0, 6));
  const [activeChapter, setActiveChapter] = useState(null);
  const [loadingModal, setLoadingModal] = useState(false);
  const [modalError, setModalError] = useState('');
  const { playHover, playClick, playThunder } = useAudioContext();

  useEffect(() => {
    const controller = new AbortController();
    apiClient
      .getChapters({ limit: 6 }, controller.signal)
      .then((res) => {
        if (Array.isArray(res?.items) && res.items.length > 0) {
          setFeaturedChapters(res.items);
        }
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);

  const handleOpenChapter = async (chapter) => {
    playThunder();
    playClick();
    setModalError('');
    setActiveChapter(chapter);
    if (Array.isArray(chapter.content) && chapter.content.length > 0) return;
    setLoadingModal(true);
    try {
      const res = await apiClient.getChapter(chapter.id);
      if (res?.chapter) {
        setActiveChapter(res.chapter);
      } else {
        setModalError('Chapter prose could not be retrieved from the archive.');
      }
    } catch (err) {
      setModalError(err.message || 'Start the backend server to stream full chapter manuscripts.');
    } finally {
      setLoadingModal(false);
    }
  };

  return (
    <section id="chapters" className="relative py-24 px-4 md:px-12 bg-void-950 border-b border-gray-900">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono text-gold-400 uppercase tracking-[0.3em] block mb-2">
            {VOLUME_METADATA.title.toUpperCase()} • {TOTAL_PLANNED_VOLUME_CHAPTERS.toLocaleString()}-CHAPTER ROADMAP
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-extrabold text-white">
            READ THE NOVEL ONLINE
          </h2>
          <p className="mt-4 text-sm md:text-base text-gray-400 font-sans">
            Follow <strong>Aetherion-Zero</strong> from Level 1 mortality back toward Level 999 across Aetheria’s seven continents. Each published chapter meets the strict 3,000+ word canonical standard.
          </p>
        </div>

        {/* Floating Book Cards Grid (Featured Arc I Preview) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredChapters.map((chapter) => (
            <motion.div
              key={chapter.id}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className="p-8 rounded-2xl bg-void-900/80 border border-gray-800 hover:border-gold-500/80 shadow-2xl flex flex-col justify-between group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/5 rounded-full blur-2xl group-hover:bg-gold-500/15 transition-all" />

              <div>
                <div className="flex items-center justify-between text-xs font-mono text-gray-400 mb-4">
                  <span className="flex items-center gap-1 text-gold-400 font-bold">
                    <BookMarked className="w-3.5 h-3.5" /> {chapter.chapterLabel}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-emerald-400" /> {chapter.wordCount.toLocaleString()} w • {chapter.readTime}
                  </span>
                </div>

                <h3 className="font-serif font-extrabold text-xl text-white group-hover:text-gold-400 transition-colors mb-2">
                  {chapter.title}
                </h3>
                <p className="text-xs font-mono text-gray-400 mb-4">{chapter.subtitle}</p>
                <p className="text-xs text-gray-300 font-sans leading-relaxed mb-6">
                  {chapter.summary}
                </p>
              </div>

              <div className="space-y-2">
                <button
                  onMouseEnter={playHover}
                  onClick={() => handleOpenChapter(chapter)}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-gold-500 to-amber-600 text-void-950 font-serif font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(245,158,11,0.3)] hover:shadow-[0_0_25px_rgba(245,158,11,0.6)] transition-all cursor-pointer"
                >
                  <BookOpen className="w-4 h-4" /> Quick Modal Reader
                </button>
                <Link
                  to={`/chapters/${chapter.id}`}
                  onMouseEnter={playHover}
                  onClick={playClick}
                  className="w-full py-2.5 rounded-xl bg-void-950 border border-gray-800 hover:border-gold-500/50 text-gold-400 font-serif font-semibold text-xs flex items-center justify-center gap-1.5 transition-all"
                >
                  <span>Dedicated Reader Page</span>
                  <ExternalLink className="w-3 h-3" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/chapters"
            onMouseEnter={playHover}
            onClick={playClick}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-void-900 border border-gold-500/40 text-gold-400 hover:bg-gold-500/10 font-mono text-xs uppercase tracking-wider transition-all"
          >
            <BookOpen className="w-4 h-4" />
            <span>Explore All {CHAPTERS_DATA.length} Published Chapters &amp; {TOTAL_PLANNED_VOLUME_CHAPTERS.toLocaleString()}-Chapter Roadmap →</span>
          </Link>
        </div>
      </div>

      {/* Chapter Reader Modal Interface */}
      {activeChapter && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-void-950/95 backdrop-blur-lg">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="w-full max-w-4xl max-h-[90vh] bg-void-900 border border-gold-500/50 rounded-2xl shadow-[0_0_60px_rgba(0,0,0,0.9)] flex flex-col overflow-hidden"
          >
            {/* Modal Header */}
            <div className="p-6 md:p-8 border-b border-gray-800 flex items-center justify-between bg-void-950">
              <div>
                <span className="text-xs font-mono text-gold-400 uppercase">{activeChapter.chapterLabel}</span>
                <h3 className="font-serif font-extrabold text-xl md:text-2xl text-white">
                  {activeChapter.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close chapter reader"
                onClick={() => {
                  playClick();
                  setActiveChapter(null);
                }}
                className="p-2.5 rounded-full bg-void-900 text-gray-400 hover:text-white border border-gray-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Chapter Content Reader */}
            <div className="p-6 md:p-12 overflow-y-auto font-serif text-base md:text-lg text-gray-200 leading-relaxed space-y-6 bg-[#0B0F19]">
              {(() => {
                const dossier = resolveChapterDossier(activeChapter.id, activeChapter);
                if (!dossier) return null;
                return (
                  <div className="p-3.5 rounded-xl bg-void-900/90 border border-gray-800 flex flex-wrap gap-1.5 text-[11px] font-mono">
                    {dossier.characters.map((c) => (
                      <Link key={c.id} to={`/supremes/${c.id}`} className="px-2 py-0.5 rounded bg-gold-500/10 border border-gold-500/35 text-gold-300">
                        {c.name} (Lv {c.powerLevel})
                      </Link>
                    ))}
                    {dossier.kingdoms.map((k) => (
                      <Link key={k.id} to={`/kingdoms/${k.id}`} className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/35 text-emerald-300">
                        {k.name}
                      </Link>
                    ))}
                    {dossier.wars.map((w) => (
                      <Link key={w.id} to="/wars" className="px-2 py-0.5 rounded bg-red-500/10 border border-red-500/35 text-red-300">
                        {w.name}
                      </Link>
                    ))}
                  </div>
                );
              })()}
              {loadingModal && (
                <div className="py-16 text-center space-y-3">
                  <div className="w-8 h-8 mx-auto rounded-full border-2 border-gold-500/30 border-t-gold-400 animate-spin" />
                  <p className="text-xs font-mono uppercase tracking-widest text-gold-400">
                    Streaming Manuscript from Aetheria Archive...
                  </p>
                </div>
              )}
              {!loadingModal && modalError && (
                <div className="p-5 rounded-xl border border-amber-500/35 bg-void-900 text-xs font-mono text-amber-300 space-y-2">
                  <p>{modalError}</p>
                  <p className="text-gray-400">{activeChapter.summary}</p>
                </div>
              )}
              {!loadingModal &&
                (activeChapter.content || []).map((paragraph, index) => {
                if (!paragraph || !paragraph.trim()) return null;
                if (/^Section\s+[IVXLC]+\s+[—-]/i.test(paragraph.trim())) {
                  return (
                    <h4 key={index} className="pt-4 pb-1 text-center font-serif text-lg md:text-xl font-bold text-gold-400">
                      {paragraph}
                    </h4>
                  );
                }
                return (
                  <p key={index} className={index === 1 ? 'first-letter:text-4xl first-letter:font-extrabold first-letter:text-gold-400 first-letter:mr-2' : 'indent-6'}>
                    {paragraph}
                  </p>
                );
              })}
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-gray-800 bg-void-950 flex items-center justify-between text-xs font-mono text-gray-400">
              <span>{activeChapter.wordCount.toLocaleString()} Words • {activeChapter.readTime}</span>
              <div className="flex items-center gap-3">
                <Link
                  to={`/chapters/${activeChapter.id}`}
                  className="px-4 py-2 rounded-lg bg-void-900 border border-gold-500/40 text-gold-400 font-serif font-bold uppercase text-xs hover:bg-gold-500/10"
                >
                  Full Page View
                </Link>
                <button
                  onClick={() => {
                    playClick();
                    setActiveChapter(null);
                  }}
                  className="px-4 py-2 rounded-lg bg-gold-500 text-void-950 font-serif font-bold uppercase cursor-pointer"
                >
                  Finish Reading
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
}
