import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ERAS_DATA,
  HISTORICAL_VERIFICATION_META,
  CONTINENT_CHRONICLES,
} from '../../data/eras.js';
import { CONTINENTS_DATA, getContinentName } from '../../data/continents.js';
import { KINGDOMS_DATA, getKingdomById } from '../../data/worldData.js';
import { EXISTENCE_STATUSES, getExistenceStatusMeta } from '../../data/powerSystem.js';
import { HISTORICAL_EXISTENCE_RECORDS } from '../../data/legendaryRosters.js';
import { useLoreContext } from '../../context/LoreContext.jsx';
import { useAudioContext } from '../../context/AudioContext.jsx';
import { usePerformance } from '../../context/PerformanceContext.jsx';
import { AetheriaSelect } from './AetheriaSelect.jsx';
import {
  Flame,
  Crown,
  Zap,
  Sparkles,
  Calendar,
  History,
  ChevronDown,
  ChevronUp,
  Globe,
  ShieldAlert,
  BookOpen,
  ArrowRight,
  Layers,
  Filter,
} from 'lucide-react';

export function TimelineSection() {
  const { activeEra, setActiveEra } = useLoreContext();
  const { playHover, playClick } = useAudioContext();
  const { effectiveTier } = usePerformance();
  const isLowPerf = effectiveTier === 'low';

  const [viewMode, setViewMode] = useState('chronology'); // 'chronology' | 'continents'
  const [eraScope, setEraScope] = useState('selected'); // 'selected' | 'all'
  const [continentFilter, setContinentFilter] = useState('all');
  const [kingdomFilter, setKingdomFilter] = useState('all');
  const [verificationFilter, setVerificationFilter] = useState('all');
  const [expandedEventIds, setExpandedEventIds] = useState({
    'era3-present-1492ae': true,
    'era4-gateway-telemetry': true,
    'era2-war-of-three-thrones': true,
    'era1-pangaean-rupture': true,
  });
  const [statusFilter, setStatusFilter] = useState('all');

  const currentEra = ERAS_DATA.find((e) => e.id === activeEra?.id) || ERAS_DATA[2];

  const getIcon = (iconName) => {
    switch (iconName) {
      case 'Flame':
        return Flame;
      case 'Crown':
        return Crown;
      case 'Zap':
        return Zap;
      default:
        return Sparkles;
    }
  };

  const toggleExpandEvent = (id) => {
    playClick();
    setExpandedEventIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Filtered chronological events for current or all eras
  const filteredTimelineEvents = useMemo(() => {
    const sourceEvents =
      eraScope === 'all'
        ? ERAS_DATA.flatMap((era) =>
            (era.timelineEvents || []).map((ev) => ({ ...ev, era }))
          )
        : (currentEra.timelineEvents || []).map((ev) => ({
            ...ev,
            era: currentEra,
          }));

    return sourceEvents
      .filter((ev) => {
        const matchesCont =
          continentFilter === 'all' || ev.continentIds?.includes(continentFilter);
        const matchesKingdom =
          kingdomFilter === 'all' || ev.kingdomIds?.includes(kingdomFilter);
        const matchesVerif =
          verificationFilter === 'all' ||
          ev.verificationStatus === verificationFilter;
        return matchesCont && matchesKingdom && matchesVerif;
      })
      .sort((a, b) => a.sortOrder - b.sortOrder);
  }, [eraScope, currentEra, continentFilter, kingdomFilter, verificationFilter]);

  // Filtered 7-Continent Chronicles
  const filteredContinentChronicles = useMemo(() => {
    return CONTINENT_CHRONICLES.filter((c) => {
      const matchesCont = continentFilter === 'all' || c.continentId === continentFilter;
      const matchesK =
        kingdomFilter === 'all' || c.keyKingdomIds.includes(kingdomFilter);
      return matchesCont && matchesK;
    });
  }, [continentFilter, kingdomFilter]);

  // Existing Existence Status Records
  const filteredRecords = useMemo(() => {
    return HISTORICAL_EXISTENCE_RECORDS.filter((rec) => {
      const matchesStatus =
        statusFilter === 'all' || rec.existenceStatus === statusFilter;
      const matchesCont =
        continentFilter === 'all' || rec.continentIds?.includes(continentFilter);
      const matchesK =
        kingdomFilter === 'all' ||
        rec.relatedKingdomIds?.length === 0 ||
        rec.relatedKingdomIds?.includes(kingdomFilter);
      return matchesStatus && matchesCont && matchesK;
    });
  }, [statusFilter, continentFilter, kingdomFilter]);

  return (
    <section
      id="timeline"
      className="relative py-20 md:py-24 px-4 md:px-10 bg-void-950 border-t border-b border-gray-900 overflow-hidden"
    >
      {/* Dynamic Era Background Ambient Wash */}
      {!isLowPerf && (
        <div
          className="absolute inset-0 transition-colors duration-700 opacity-[0.14] pointer-events-none"
          style={{
            background: `radial-gradient(circle at 50% 15%, ${currentEra.color}, transparent 68%)`,
          }}
        />
      )}

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-void-900 border border-emerald-500/30 text-emerald-400 text-xs font-mono uppercase tracking-[0.25em] mb-3 shadow-md">
            <BookOpen className="w-3.5 h-3.5 text-gold-400" />
            <span>CHRONICLES OF AETHERIA • 10,000 BCE – POST 1492 AE</span>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl font-black text-white tracking-tight">
            THE 4 HISTORICAL ERAS
          </h2>
          <p className="mt-3.5 text-sm md:text-base text-gray-300 font-sans leading-relaxed">
            Follow the continuous evolution of Aetheria—from cosmic creation and sleeping Titans, through the War of Three Thrones consolidating 190 nations into 52 kingdoms, to the mechanized 1492 AE Rune-Punk Revolution and prophetic horizons beyond.
          </p>
        </div>

        {/* 1. FOUR DISTINCT ERA SELECTOR CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {ERAS_DATA.map((era, idx) => {
            const Icon = getIcon(era.iconName);
            const isActive = currentEra.id === era.id;
            const eventCount = era.timelineEvents?.length || 0;

            return (
              <button
                key={era.id}
                type="button"
                onMouseEnter={playHover}
                onClick={() => {
                  playClick();
                  setActiveEra(era);
                  setEraScope('selected');
                }}
                className={`p-5 rounded-2xl border text-left transition-all duration-300 relative overflow-hidden group cursor-pointer flex flex-col justify-between min-h-[178px] ${
                  isActive
                    ? `bg-gradient-to-br ${era.bgGradient} shadow-2xl scale-[1.01]`
                    : 'bg-void-900/55 border-gray-800 hover:border-gray-700 hover:bg-void-900/80'
                }`}
                style={{
                  borderColor: isActive ? era.color : undefined,
                  boxShadow: isActive ? `0 0 28px ${era.glowColor}35` : undefined,
                }}
              >
                <div
                  className="absolute top-0 left-0 right-0 h-[2px] opacity-75"
                  style={{ backgroundColor: era.color }}
                />

                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div
                      className="p-2.5 rounded-xl border"
                      style={{
                        backgroundColor: `${era.color}20`,
                        color: era.color,
                        borderColor: `${era.color}40`,
                      }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span
                      className={`text-[9.5px] font-mono font-bold uppercase px-2 py-0.5 rounded-full border ${era.themeBadgeClass}`}
                    >
                      {era.eraType}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 text-[10px] font-mono text-gray-400 mb-1">
                    <span className="font-bold" style={{ color: era.color }}>{era.roman}</span>
                    <span>•</span>
                    <Calendar className="w-3 h-3" />
                    <span>{era.years}</span>
                  </div>

                  <h3 className="font-serif font-extrabold text-base sm:text-lg text-white group-hover:text-gold-300 transition-colors leading-snug">
                    {era.name}
                  </h3>
                  <p className="text-xs text-gray-400 mt-1 font-sans">{era.subtitle}</p>
                </div>

                <div className="mt-3 pt-2.5 border-t border-gray-800/80 flex items-center justify-between text-[10px] font-mono text-gray-400">
                  <span>{eventCount} Key Turning Points</span>
                  <span style={{ color: isActive ? era.color : '#9CA3AF' }}>
                    {idx < ERAS_DATA.length - 1 ? 'Next Epoch →' : 'Prophecy Horizon'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* 2. SELECTED ERA DEEP DOSSIER CARD */}
        <motion.div
          key={currentEra.id}
          initial={isLowPerf ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className={`p-6 md:p-8 rounded-3xl bg-gradient-to-br ${currentEra.bgGradient} border backdrop-blur-md shadow-2xl mb-10 relative overflow-hidden ${currentEra.panelBorderClass}`}
        >
          {currentEra.isFuture && (
            <div className="mb-5 p-3.5 rounded-2xl bg-purple-950/60 border border-purple-400/40 flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-purple-300 shrink-0 mt-0.5" />
              <div className="text-xs font-sans text-purple-100 leading-relaxed">
                <strong className="font-mono uppercase tracking-wider text-purple-300 block mb-0.5">
                  Provisional Future Horizon — Speculative &amp; Prophetic Only
                </strong>
                Events below reflect Astral Prism divinations, autonomous Nox-Eternal tablet tremors, and divergent post-1492 AE scenarios. None of these outcomes have transpired yet.
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="px-3 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider border"
                  style={{
                    backgroundColor: `${currentEra.color}20`,
                    color: currentEra.color,
                    borderColor: `${currentEra.color}45`,
                  }}
                >
                  {currentEra.roman} • {currentEra.years}
                </span>
                <span className="text-[11px] font-mono text-gray-300 px-3 py-1 rounded-full bg-void-950/80 border border-gray-800">
                  {currentEra.dominantMagic}
                </span>
              </div>

              <h3 className="font-serif text-2xl md:text-4xl font-black text-white">
                {currentEra.name}
              </h3>

              <p className="text-sm md:text-base text-gray-200 leading-relaxed font-sans">
                {currentEra.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="p-3.5 rounded-xl bg-void-950/80 border border-gray-800/90">
                  <span className="font-mono text-[10px] uppercase text-gold-400 font-bold block mb-1">
                    Civilization &amp; Polity
                  </span>
                  <p className="text-xs text-gray-300 font-sans leading-relaxed">
                    {currentEra.civilizationLevel}
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-void-950/80 border border-gray-800/90">
                  <span className="font-mono text-[10px] uppercase text-emerald-400 font-bold block mb-1">
                    Magical Evolution
                  </span>
                  <p className="text-xs text-gray-300 font-sans leading-relaxed">
                    {currentEra.magicalEvolution}
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-void-950/80 border border-gray-800/90">
                  <span className="font-mono text-[10px] uppercase text-sky-400 font-bold block mb-1">
                    Technology &amp; Warfare
                  </span>
                  <p className="text-xs text-gray-300 font-sans leading-relaxed">
                    {currentEra.technologicalState}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Beginning -> Ending Anchor & Historical Transitions */}
            <div className="lg:col-span-4 p-5 rounded-2xl bg-void-950/90 border border-gray-800 space-y-4">
              <div>
                <span className="font-mono text-[10px] text-gray-500 uppercase tracking-widest block">
                  Epoch Boundaries
                </span>
                <div className="mt-2 space-y-2 text-xs font-mono">
                  <div className="p-2.5 rounded-lg bg-void-900 border border-gray-800">
                    <span className="text-[9.5px] text-gray-500 uppercase block">Beginning</span>
                    <span className="text-gray-200 font-semibold">{currentEra.beginMarker}</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-void-900 border border-gray-800">
                    <span className="text-[9.5px] text-gray-500 uppercase block">Transition / Terminus</span>
                    <span className="text-gray-200 font-semibold">{currentEra.endMarker}</span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-gray-800/80">
                <span className="font-mono text-[10px] text-gold-400 uppercase font-bold block mb-1.5">
                  Calendar Anchor
                </span>
                <p className="text-[11px] text-gray-400 font-sans leading-relaxed">
                  {currentEra.calendarNote}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 3. CHRONOLOGICAL TIMELINE & CONTINENT FILTERS */}
        <div className="mb-8 p-4 sm:p-5 rounded-2xl bg-void-900/85 border border-gray-800 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 p-1 rounded-xl bg-void-950 border border-gray-800">
              <button
                type="button"
                onClick={() => {
                  playClick();
                  setViewMode('chronology');
                }}
                className={`px-4 py-2 rounded-lg text-xs font-serif font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  viewMode === 'chronology'
                    ? 'bg-gold-500 text-void-950 shadow-md'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <Layers className="w-3.5 h-3.5" /> Chronological Events ({filteredTimelineEvents.length})
              </button>
              <button
                type="button"
                onClick={() => {
                  playClick();
                  setViewMode('continents');
                }}
                className={`px-4 py-2 rounded-lg text-xs font-serif font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  viewMode === 'continents'
                    ? 'bg-emerald-500 text-void-950 shadow-md'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <Globe className="w-3.5 h-3.5" /> 7 Continents 4-Era Arc ({filteredContinentChronicles.length})
              </button>
            </div>

            {viewMode === 'chronology' && (
              <div className="flex items-center gap-2 text-xs font-mono">
                <button
                  type="button"
                  onClick={() => {
                    playClick();
                    setEraScope(eraScope === 'selected' ? 'all' : 'selected');
                  }}
                  className={`px-3 py-1.5 rounded-lg border transition-colors cursor-pointer ${
                    eraScope === 'all'
                      ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300 font-bold'
                      : 'bg-void-950 border-gray-800 text-gray-300 hover:border-gray-600'
                  }`}
                >
                  {eraScope === 'all' ? 'Viewing All 4 Eras Combined' : `Filter: ${currentEra.roman} Only`}
                </button>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
            <div className="md:col-span-4">
              <label className="text-[10px] font-mono text-gray-500 uppercase block mb-1 flex items-center gap-1">
                <Filter className="w-3 h-3" /> Filter by Continent (7 Realms)
              </label>
              <AetheriaSelect
                ariaLabel="Filter timeline by continent"
                icon={Globe}
                variant="compact"
                value={continentFilter}
                onChange={setContinentFilter}
                options={[
                  { value: 'all', label: 'All 7 Continents', badge: '7' },
                  ...CONTINENTS_DATA.map((c) => ({
                    value: c.id,
                    label: c.name,
                    meta: c.title,
                    color: c.accentGlow || c.color,
                  })),
                ]}
              />
            </div>

            <div className="md:col-span-4">
              <label className="text-[10px] font-mono text-gray-500 uppercase block mb-1">
                Filter by Kingdom (52 Realms)
              </label>
              <AetheriaSelect
                ariaLabel="Filter timeline by kingdom"
                icon={Crown}
                variant="compact"
                searchable
                searchPlaceholder="Search 52 kingdoms..."
                value={kingdomFilter}
                onChange={setKingdomFilter}
                options={[
                  { value: 'all', label: 'All 52 Sovereign Kingdoms', badge: '52' },
                  ...KINGDOMS_DATA.map((k) => ({
                    value: k.id,
                    label: k.name,
                    meta: getContinentName(k.continentId),
                  })),
                ]}
              />
            </div>

            <div className="md:col-span-4">
              <label className="text-[10px] font-mono text-gray-500 uppercase block mb-1">
                Historical Certainty / Epistemic Status
              </label>
              <AetheriaSelect
                ariaLabel="Filter timeline by epistemic verification status"
                icon={ShieldAlert}
                variant="compact"
                value={verificationFilter}
                onChange={setVerificationFilter}
                options={[
                  {
                    value: 'all',
                    label: 'All Verification Types',
                    meta: 'Confirmed / Disputed / Legendary / Prophetic',
                  },
                  ...Object.values(HISTORICAL_VERIFICATION_META).map((meta) => ({
                    value: meta.id,
                    label: meta.label,
                    color: meta.color,
                  })),
                ]}
              />
            </div>
          </div>
        </div>

        {/* 4. MAIN TIMELINE CONTENT OR 7-CONTINENT MATRIX */}
        {viewMode === 'chronology' ? (
          <div className="relative pl-4 sm:pl-8 border-l-2 border-gray-800 space-y-5 mb-14">
            {filteredTimelineEvents.length === 0 ? (
              <div className="p-8 rounded-2xl bg-void-900 border border-gray-800 text-center text-xs font-mono text-gray-400">
                No chronological records match the selected continent, kingdom, and verification filters.
              </div>
            ) : (
              filteredTimelineEvents.map((ev) => {
                const isExpanded = !!expandedEventIds[ev.id];
                const verif =
                  HISTORICAL_VERIFICATION_META[ev.verificationStatus] ||
                  HISTORICAL_VERIFICATION_META.Confirmed;

                return (
                  <div key={ev.id} className="relative">
                    {/* Timeline Node Dot */}
                    <span
                      className="absolute -left-[25px] sm:-left-[41px] top-6 w-4 h-4 rounded-full border-2 border-void-950 shadow-md"
                      style={{
                        backgroundColor: ev.era?.color || '#F59E0B',
                        boxShadow: `0 0 12px ${ev.era?.color || '#F59E0B'}90`,
                      }}
                    />

                    <div
                      className="rounded-2xl bg-void-900/90 border border-gray-800 hover:border-gray-700 transition-colors overflow-hidden shadow-lg"
                      style={{
                        borderLeftWidth: '3px',
                        borderLeftColor: ev.era?.color || '#F59E0B',
                      }}
                    >
                      {/* Clickable Event Header */}
                      <button
                        type="button"
                        onClick={() => toggleExpandEvent(ev.id)}
                        className="w-full p-5 sm:p-6 text-left cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="space-y-2 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono">
                            <span
                              className="px-2 py-0.5 rounded font-bold uppercase"
                              style={{
                                backgroundColor: `${ev.era?.color || '#F59E0B'}20`,
                                color: ev.era?.color || '#F59E0B',
                              }}
                            >
                              {ev.era?.roman} • {ev.date}
                            </span>
                            <span className="px-2 py-0.5 rounded bg-void-950 text-gray-400 border border-gray-800">
                              {ev.periodLabel}
                            </span>
                            <span className={`px-2 py-0.5 rounded-full border font-bold ${verif.badgeClass}`}>
                              {verif.label}
                            </span>
                            <span className="px-2 py-0.5 rounded bg-void-950 text-emerald-400/90 border border-gray-800">
                              {ev.category}
                            </span>
                          </div>

                          <h4 className="font-serif font-extrabold text-lg sm:text-xl text-white">
                            {ev.title}
                          </h4>

                          <p className="text-xs sm:text-sm text-gray-300 font-sans leading-relaxed line-clamp-2">
                            {ev.summary}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 shrink-0 self-start sm:self-center">
                          <span className="text-[10.5px] font-mono text-gold-400">
                            {isExpanded ? 'Hide Record' : 'Inspect Event'}
                          </span>
                          {isExpanded ? (
                            <ChevronUp className="w-4 h-4 text-gold-400" />
                          ) : (
                            <ChevronDown className="w-4 h-4 text-gray-400" />
                          )}
                        </div>
                      </button>

                      {/* Expandable Historical Event Detail Panel */}
                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={isLowPerf ? false : { opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={isLowPerf ? undefined : { opacity: 0, height: 0 }}
                            transition={{ duration: 0.22 }}
                            className="px-5 sm:px-6 pb-6 pt-2 border-t border-gray-800/80 bg-void-950/70 space-y-4"
                          >
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-sans">
                              <div className="p-3.5 rounded-xl bg-void-900 border border-gray-800">
                                <span className="font-mono text-[10px] uppercase text-amber-400 font-bold block mb-1">
                                  Historical Cause
                                </span>
                                <p className="text-gray-300 leading-relaxed">{ev.cause}</p>
                              </div>
                              <div className="p-3.5 rounded-xl bg-void-900 border border-gray-800">
                                <span className="font-mono text-[10px] uppercase text-emerald-400 font-bold block mb-1">
                                  Consequences &amp; Long-Term Impact
                                </span>
                                <p className="text-gray-300 leading-relaxed">{ev.consequences}</p>
                              </div>
                            </div>

                            <div className="p-3.5 rounded-xl bg-void-900 border border-gray-800 text-xs font-sans">
                              <span className="font-mono text-[10px] uppercase text-sky-400 font-bold block mb-1">
                                Technological &amp; Magical Shift
                              </span>
                              <p className="text-gray-300 leading-relaxed">{ev.techAndMagicEvolution}</p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-[11px]">
                              {/* Continents Involved */}
                              <div className="p-3 rounded-xl bg-void-900/80 border border-gray-800">
                                <span className="font-mono text-[9.5px] uppercase text-gray-500 block mb-1.5">
                                  Continents Involved
                                </span>
                                <div className="flex flex-wrap gap-1">
                                  {ev.continentIds.map((cId) => (
                                    <span
                                      key={cId}
                                      className="px-2 py-0.5 rounded bg-void-950 border border-gray-800 text-emerald-300 font-mono text-[10px]"
                                    >
                                      {getContinentName(cId)}
                                    </span>
                                  ))}
                                </div>
                              </div>

                              {/* Kingdoms Involved (Clickable Links) */}
                              <div className="p-3 rounded-xl bg-void-900/80 border border-gray-800">
                                <span className="font-mono text-[9.5px] uppercase text-gray-500 block mb-1.5">
                                  Key Sovereign Kingdoms
                                </span>
                                <div className="flex flex-wrap gap-1">
                                  {ev.kingdomIds.length > 0 ? (
                                    ev.kingdomIds.map((kId) => {
                                      const kObj = getKingdomById(kId);
                                      return (
                                        <Link
                                          key={kId}
                                          to={`/kingdoms/${kId}`}
                                          className="px-2 py-0.5 rounded bg-gold-500/10 border border-gold-500/30 text-gold-300 hover:bg-gold-500/20 font-mono text-[10px] transition-colors"
                                        >
                                          {kObj ? kObj.name : kId}
                                        </Link>
                                      );
                                    })
                                  ) : (
                                    <span className="text-gray-500 font-mono text-[10px]">
                                      All 7 Continents / Pre-Kingdom Era
                                    </span>
                                  )}
                                </div>
                              </div>

                              {/* Historical Figures / Entities */}
                              <div className="p-3 rounded-xl bg-void-900/80 border border-gray-800">
                                <span className="font-mono text-[9.5px] uppercase text-gray-500 block mb-1.5">
                                  Recorded Rulers &amp; Entities
                                </span>
                                <ul className="space-y-1 text-gray-300 font-sans text-[11px]">
                                  {ev.figures.map((fig, i) => (
                                    <li key={i} className="leading-snug">• {fig}</li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-14">
            {filteredContinentChronicles.map((cont) => (
              <div
                key={cont.continentId}
                className="p-6 rounded-2xl bg-void-900/90 border border-gray-800 space-y-4 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[10.5px] font-mono uppercase text-emerald-400 font-bold tracking-wider">
                      {cont.archetype}
                    </span>
                    <span className="text-[10px] font-mono text-gray-400">
                      {cont.keyKingdomIds.length} Sovereign Kingdoms
                    </span>
                  </div>
                  <h3 className="font-serif font-black text-2xl text-white">{cont.name}</h3>
                  <p className="text-xs font-mono text-gold-400 mt-0.5">
                    Ancient Origin: {cont.ancientCivilization}
                  </p>

                  <div className="mt-4 space-y-2.5 text-xs font-sans">
                    {[
                      { key: 'primordial', label: 'ERA I • Primordial Age', color: '#EF4444' },
                      { key: 'empire', label: 'ERA II • High Empires', color: '#F59E0B' },
                      { key: 'rune', label: 'ERA III • Rune-Punk (1492 AE)', color: '#00FF9D' },
                      { key: 'ascension', label: 'ERA IV • Prophetic Ascension', color: '#8B5CF6' },
                    ].map((row) => (
                      <div
                        key={row.key}
                        className="p-3 rounded-xl bg-void-950/90 border border-gray-800/90"
                      >
                        <span
                          className="font-mono text-[10px] font-bold uppercase block mb-0.5"
                          style={{ color: row.color }}
                        >
                          {row.label}
                        </span>
                        <p className="text-gray-300 leading-relaxed">
                          {cont.eraSnapshots[row.key]}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-gray-800/80 space-y-2">
                  <div className="text-[10.5px] font-mono text-gray-400">
                    <strong className="text-rose-400 uppercase">Historical Rivalries: </strong>
                    {cont.rivalContinents.join(' • ')}
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {cont.keyKingdomIds.map((kId) => {
                      const kObj = getKingdomById(kId);
                      return (
                        <Link
                          key={kId}
                          to={`/kingdoms/${kId}`}
                          className="text-[9.5px] font-mono px-2 py-0.5 rounded bg-void-950 border border-gray-800 text-gray-300 hover:border-gold-500/50 hover:text-gold-300 transition-colors"
                        >
                          {kObj ? kObj.name : kId}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 5. ANCIENT WARS, EXTINCTION, SEALING & RESURRECTION ARCHIVE */}
        <div className="p-6 md:p-8 rounded-3xl bg-void-900/75 border border-gold-500/25 backdrop-blur-md">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-gray-800">
            <div>
              <span className="text-[11px] font-mono text-gold-400 uppercase tracking-widest flex items-center gap-1.5 font-bold">
                <History className="w-4 h-4 text-emerald-400" /> Continental Chronicle &amp; Existence Archive
              </span>
              <h3 className="font-serif text-xl md:text-2xl font-extrabold text-white mt-1">
                Extinction, Death, Sealing &amp; Resurrection Records
              </h3>
            </div>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => {
                  playClick();
                  setStatusFilter('all');
                }}
                className={`px-2.5 py-1 rounded-lg text-[10.5px] font-mono cursor-pointer transition-colors ${
                  statusFilter === 'all'
                    ? 'bg-gold-500 text-void-950 font-bold'
                    : 'bg-void-950 border border-gray-800 text-gray-400 hover:text-white'
                }`}
              >
                All ({HISTORICAL_EXISTENCE_RECORDS.length})
              </button>
              {EXISTENCE_STATUSES.map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => {
                    playClick();
                    setStatusFilter(st.id);
                  }}
                  className={`px-2.5 py-1 rounded-lg text-[10.5px] font-mono cursor-pointer transition-colors border ${
                    statusFilter === st.id
                      ? st.badgeClass + ' font-bold'
                      : 'bg-void-950 border-gray-800 text-gray-400 hover:text-white'
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredRecords.map((record) => {
              const stMeta = getExistenceStatusMeta(record.existenceStatus);
              return (
                <div
                  key={record.id}
                  className="p-5 rounded-xl bg-void-950/90 border border-gray-800 space-y-2.5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[10px] font-mono text-gray-400 uppercase">{record.era}</span>
                      <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border ${stMeta.badgeClass}`}>
                        {stMeta.label}
                      </span>
                    </div>
                    <h4 className="font-serif font-bold text-base text-white">{record.title}</h4>
                    <p className="text-xs text-gray-300 font-sans leading-relaxed mt-1.5">
                      {record.summary}
                    </p>
                  </div>
                  <div className="pt-2.5 border-t border-gray-800/80 text-[11px] font-sans text-gray-400 space-y-1">
                    <div>
                      <strong className="text-emerald-400 font-mono text-[10px] uppercase">Consequences: </strong>
                      {record.consequences}
                    </div>
                    <div className="text-[10px] font-mono text-gray-500">
                      Source: {record.loreSource}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
