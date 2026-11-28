import React, { useState, useMemo, Suspense, lazy } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { RUNES_DATA } from '../../data/runes.js';
import { resolveRuneDossier } from '../../data/worldGraph.js';
import { useLoreContext } from '../../context/LoreContext.jsx';
import { useAudioContext } from '../../context/AudioContext.jsx';
import { usePerformance } from '../../context/PerformanceContext.jsx';
import {
  Zap,
  Sparkles,
  AlertCircle,
  Crosshair,
  Activity,
  Flame,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
} from 'lucide-react';

const RuneCircleCanvas = lazy(() =>
  import('../3d/RuneCircleCanvas.jsx').then((m) => ({ default: m.RuneCircleCanvas }))
);

// Canonical paired synergy lookup so clicking a synergy jumps directly to the matching sanctum
const SYNERGY_TARGET_BY_RUNE = {
  'ignis-prime': 'zephyr-tempest',
  'cryo-frostfang': 'terra-monolith',
  'zephyr-tempest': 'lux-celestia',
  'terra-monolith': 'cryo-frostfang',
  'lux-celestia': 'zephyr-tempest',
  'umbra-abyss': 'ignis-prime',
};

export function RuneSystemSection() {
  const { selectedRune, setSelectedRune } = useLoreContext();
  const { playHover, playClick } = useAudioContext();
  const { effectiveTier } = usePerformance();
  const [isAutoCycle, setIsAutoCycle] = useState(false);

  const activeRune = selectedRune || RUNES_DATA[0];
  const currentIdx = Math.max(
    0,
    RUNES_DATA.findIndex((r) => r.id === activeRune.id)
  );
  const runeDossier = useMemo(() => resolveRuneDossier(activeRune.id), [activeRune.id]);
  const synergyRune =
    runeDossier?.synergyRune ||
    RUNES_DATA.find((r) => r.id === SYNERGY_TARGET_BY_RUNE[activeRune.id]) ||
    null;
  const counterRune = runeDossier?.counterRune || null;

  const handleStep = (dir) => {
    playClick();
    const nextIdx = (currentIdx + dir + RUNES_DATA.length) % RUNES_DATA.length;
    setSelectedRune(RUNES_DATA[nextIdx]);
  };

  return (
    <section
      id="runes"
      className="relative py-16 md:py-20 px-4 md:px-10 bg-void-950 border-b border-gray-900 overflow-hidden"
    >
      {/* Background Rune Glyph Overlay */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.035] pointer-events-none text-[260px] md:text-[320px] font-serif text-gold-400 select-none">
        ᚦᛁᚫᛏᛋᛚ
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-void-900 border border-gold-500/30 text-gold-400 text-xs font-mono uppercase tracking-[0.25em] mb-3 shadow-md">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span>MAGIC &amp; ENGINE MECHANICS</span>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl font-black text-white tracking-tight">
            THE ETERNAL ELEMENTAL MATRIX
          </h2>
          <p className="mt-3 text-sm md:text-base text-gray-300 font-sans leading-relaxed">
            Six primordial elemental sanctums converge into the imperial reactor core, channeling combat leylines into ordnance rifles, dreadnought turbines, and citadel barriers.
          </p>
        </div>

        {/* Balanced 3D Reactor + Compact Inspector Cockpit */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: 3D Elemental Reactor Chamber */}
          <div className="banner-preserve lg:col-span-7 bg-void-900/75 rounded-3xl border border-gold-500/25 p-2 sm:p-2.5 relative shadow-[0_0_50px_rgba(0,0,0,0.85)] overflow-hidden backdrop-blur-xl flex flex-col justify-between">
            {/* Top-Left Telemetry Badge */}
            <div className="absolute top-3.5 left-3.5 z-10 flex items-center gap-2 bg-void-950/90 px-3 py-1.5 rounded-full border border-gold-500/30 text-[11px] font-mono text-gold-400 backdrop-blur-md shadow-lg pointer-events-none">
              <Zap className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
              <span className="font-bold tracking-wider">Imperial Reactor</span>
              <span className="text-gray-500 hidden sm:inline">•</span>
              <span className="hidden sm:inline font-semibold" style={{ color: activeRune.color }}>
                {activeRune.element}
              </span>
            </div>

            <Suspense
              fallback={
                <div className="w-full h-[430px] sm:h-[490px] lg:h-[540px] flex items-center justify-center text-xs font-mono text-gold-400">
                  Initializing 3D Elemental Reactor...
                </div>
              }
            >
              <RuneCircleCanvas
                isAutoCycle={isAutoCycle}
                onToggleAutoCycle={() => setIsAutoCycle((prev) => !prev)}
              />
            </Suspense>
          </div>

          {/* Right: Compact Balanced Inspector Card */}
          <div className="lg:col-span-5 flex">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeRune.id}
                initial={{ opacity: 0, y: 10, scale: 0.99 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.99 }}
                transition={{ duration: 0.25 }}
                className="w-full p-5 sm:p-6 rounded-3xl bg-void-900/90 border shadow-2xl relative backdrop-blur-xl flex flex-col justify-between"
                style={{
                  borderColor: `${activeRune.color}45`,
                  boxShadow: `0 0 36px ${activeRune.color}18`,
                }}
              >
                <div
                  className="absolute top-0 left-6 right-6 h-[2px] rounded-full opacity-80"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${activeRune.color}, transparent)`,
                  }}
                />

                <div>
                  {/* Header: Glyph, Name, Tier & Step Controls */}
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className="w-12 h-12 rounded-2xl flex items-center justify-center font-serif text-2xl font-black shadow-lg shrink-0"
                        style={{
                          backgroundColor: `${activeRune.color}20`,
                          color: activeRune.color,
                          border: `1.5px solid ${activeRune.color}65`,
                          boxShadow: `0 0 18px ${activeRune.color}25`,
                        }}
                      >
                        {activeRune.glyph}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-mono uppercase tracking-widest text-gray-400">
                            Sanctum 0{currentIdx + 1}/0{RUNES_DATA.length}
                          </span>
                        </div>
                        <h3 className="font-serif text-xl sm:text-2xl font-black text-white leading-tight truncate">
                          {activeRune.name}
                        </h3>
                        <span className="text-[11px] font-mono text-emerald-400/90 block">
                          {activeRune.element} Elemental Sanctum
                        </span>
                      </div>
                    </div>

                    <span
                      className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider border shrink-0"
                      style={{
                        backgroundColor: `${activeRune.color}18`,
                        color: activeRune.color,
                        borderColor: `${activeRune.color}50`,
                      }}
                    >
                      {activeRune.rank}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-[13px] text-gray-300 font-sans leading-relaxed mb-4 p-3 rounded-xl bg-void-950/70 border border-gray-800/80">
                    {activeRune.description}
                  </p>

                  {/* Structured Technical Specs */}
                  <div className="space-y-2.5 font-sans text-xs">
                    {/* Weapon Augmentation */}
                    <div className="p-3 rounded-xl bg-void-950/85 border border-gray-800 flex items-start gap-2.5">
                      <Crosshair className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-mono text-gray-400 uppercase text-[9.5px] tracking-wider block font-bold mb-0.5">
                          Weapon Augment Mechanics
                        </span>
                        <span className="text-gray-200 font-medium leading-snug">
                          {activeRune.weaponAugment}
                        </span>
                      </div>
                    </div>

                    {/* Leyline Synergy + Direct Paired Jump */}
                    <div className="p-3 rounded-xl bg-void-950/85 border border-gold-500/20 flex items-start justify-between gap-2.5">
                      <div className="flex items-start gap-2.5 min-w-0">
                        <Sparkles className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                        <div className="min-w-0">
                          <span className="font-mono text-gray-400 uppercase text-[9.5px] tracking-wider block font-bold mb-0.5">
                            Elemental Leyline Synergy
                          </span>
                          <span className="text-gold-300 font-medium leading-snug block">
                            {activeRune.synergy}
                          </span>
                        </div>
                      </div>
                      {synergyRune && (
                        <button
                          type="button"
                          onClick={() => {
                            playClick();
                            setSelectedRune(synergyRune);
                          }}
                          className="shrink-0 px-2 py-1 rounded-lg bg-void-900 border border-gold-500/35 text-[10px] font-mono text-gold-400 hover:bg-gold-500/15 transition-colors cursor-pointer flex items-center gap-1"
                          title={`Inspect ${synergyRune.name}`}
                        >
                          <span>{synergyRune.element}</span>
                          <ArrowRight className="w-2.5 h-2.5" />
                        </button>
                      )}
                    </div>

                    {/* Fatal Counter & Catalyst Cost (Cleanly Split) */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div className="p-3 rounded-xl bg-void-950/85 border border-rose-500/25 flex items-start justify-between gap-2">
                        <div className="flex items-start gap-2 min-w-0">
                          <AlertCircle className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                          <div className="min-w-0">
                            <span className="font-mono text-rose-400/90 uppercase text-[9.5px] tracking-wider block font-bold mb-0.5">
                              Fatal Counter
                            </span>
                            <span className="text-rose-200 font-medium text-[11.5px] leading-snug block">
                              {activeRune.weakness}
                            </span>
                          </div>
                        </div>
                        {counterRune && (
                          <button
                            type="button"
                            onClick={() => {
                              playClick();
                              setSelectedRune(counterRune);
                            }}
                            className="shrink-0 px-1.5 py-0.5 rounded bg-rose-500/10 border border-rose-500/30 text-[9.5px] font-mono text-rose-300 hover:bg-rose-500/20 cursor-pointer"
                            title={`Inspect ${counterRune.name}`}
                          >
                            {counterRune.element}
                          </button>
                        )}
                      </div>

                      <div className="p-3 rounded-xl bg-void-950/85 border border-gray-800 flex items-start gap-2">
                        <Flame className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                        <div>
                          <span className="font-mono text-gray-400 uppercase text-[9.5px] tracking-wider block font-bold mb-0.5">
                            Catalyst Cost
                          </span>
                          <span className="text-amber-200 font-medium text-[11.5px] leading-snug block">
                            {activeRune.catalystCost}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Canonical World Origin & Compatible Wielders */}
                    {runeDossier && (
                      <div className="p-3 rounded-xl bg-void-950/85 border border-gray-800 space-y-2 text-[11px]">
                        <div className="flex flex-wrap items-center justify-between gap-1 text-[10px] font-mono text-gray-400">
                          <span>
                            Origin:{' '}
                            <strong className="text-emerald-400">
                              {runeDossier.originContinent?.name}
                            </strong>
                            {runeDossier.originKingdom && (
                              <>
                                {' • '}
                                <Link to={`/kingdoms/${runeDossier.originKingdom.id}`} className="text-gold-300 hover:underline">
                                  {runeDossier.originKingdom.capital.split(',')[0]}
                                </Link>
                              </>
                            )}
                          </span>
                          {runeDossier.sourceEntity && (
                            <Link to={`/supremes/${runeDossier.sourceEntity.id}`} className="text-purple-300 hover:underline">
                              Source: {runeDossier.sourceEntity.name}
                            </Link>
                          )}
                        </div>
                        <div className="flex flex-wrap gap-1 pt-1">
                          {runeDossier.compatibleMonarchs.slice(0, 3).map((m) => (
                            <Link
                              key={m.id}
                              to={`/supremes/${m.id}`}
                              className="px-2 py-0.5 rounded bg-void-900 border border-gray-800 text-[10px] font-mono text-gold-300 hover:border-gold-500/40"
                            >
                              {m.name.split(' ').slice(-2).join(' ')} (Lv {m.powerLevel})
                            </Link>
                          ))}
                          {runeDossier.compatibleTranscendents.slice(0, 2).map((t) => (
                            <Link
                              key={t.id}
                              to={`/supremes/${t.id}`}
                              className="px-2 py-0.5 rounded bg-purple-500/10 border border-purple-500/30 text-[10px] font-mono text-purple-300 hover:border-purple-400"
                            >
                              {t.name.split(',')[0]} (Lv {t.powerLevel})
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Bottom Reactor Telemetry & Step Bar */}
                <div className="mt-4 pt-3.5 border-t border-gray-800/80 flex items-center justify-between gap-2 text-[11px] font-mono text-gray-400">
                  <div className="flex items-center gap-2 min-w-0">
                    <Activity className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span className="truncate">
                      Status: <strong className="text-emerald-400">{isAutoCycle ? 'Cycling' : 'Harmonized'}</strong>
                    </span>
                    <span className="hidden sm:inline text-gray-600">•</span>
                    <span className="hidden sm:inline text-gray-500 capitalize">Quality: {effectiveTier}</span>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleStep(-1)}
                      className="p-1.5 rounded-lg bg-void-950 border border-gray-800 hover:border-gold-500/50 text-gray-300 hover:text-gold-400 transition-colors cursor-pointer"
                      title="Previous Elemental Sanctum"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStep(1)}
                      className="p-1.5 rounded-lg bg-void-950 border border-gray-800 hover:border-gold-500/50 text-gray-300 hover:text-gold-400 transition-colors cursor-pointer"
                      title="Next Elemental Sanctum"
                    >
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* 6 Sanctum Quick-Selector Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mt-7">
          {RUNES_DATA.map((rune) => {
            const isSelected = activeRune.id === rune.id;
            return (
              <button
                key={rune.id}
                type="button"
                onMouseEnter={playHover}
                onClick={() => {
                  playClick();
                  setSelectedRune(rune);
                }}
                className={`p-3 rounded-2xl border text-center transition-all duration-200 cursor-pointer group ${
                  isSelected
                    ? 'bg-void-900 text-white shadow-xl scale-[1.03]'
                    : 'bg-void-900/50 border-gray-800 text-gray-400 hover:border-gray-700 hover:text-gray-200 hover:bg-void-900/80'
                }`}
                style={{
                  borderColor: isSelected ? rune.color : undefined,
                  boxShadow: isSelected ? `0 0 22px ${rune.color}30` : undefined,
                }}
              >
                <div
                  className="text-xl font-serif mb-1 transition-transform group-hover:scale-110"
                  style={{ color: rune.color }}
                >
                  {rune.glyph}
                </div>
                <div className="font-serif font-bold text-xs text-gray-100 truncate">
                  {rune.name}
                </div>
                <div className="font-mono text-[9.5px] text-gray-400 uppercase tracking-wider mt-0.5">
                  {rune.element}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
