import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAudioContext } from '../../context/AudioContext.jsx';
import { usePerformance } from '../../context/PerformanceContext.jsx';
import { ACTIVE_FRONTLINES_DATA as FRONTLINES_DATA, WARS_DATA } from '../../data/wars.js';
import { getKingdomById, getLeaderById, getEmpireById } from '../../data/worldData.js';
import { getRuneById } from '../../data/runes.js';
import { ERAS_DATA } from '../../data/eras.js';
import { getContinentName } from '../../data/continents.js';
import {
  Swords,
  ShieldAlert,
  AlertTriangle,
  Anchor,
  Eye,
  Plane,
  Target,
  MapPin,
  Users,
  Skull,
  ChevronLeft,
  ChevronRight,
  Radio,
  History,
} from 'lucide-react';

const CATEGORY_META = {
  siege: {
    label: 'Siege',
    icon: Swords,
    hex: '#EF4444',
    badgeClass: 'bg-red-500/15 text-red-400 border-red-500/40',
    ringClass: 'border-red-500 bg-red-600/90',
    glowShadow: '0 0 22px rgba(239, 68, 68, 0.7)',
  },
  aerial: {
    label: 'Aerial',
    icon: Plane,
    hex: '#F59E0B',
    badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-500/40',
    ringClass: 'border-amber-400 bg-amber-500/90',
    glowShadow: '0 0 22px rgba(245, 158, 11, 0.7)',
  },
  espionage: {
    label: 'Covert',
    icon: Eye,
    hex: '#C084FC',
    badgeClass: 'bg-purple-500/15 text-purple-300 border-purple-500/40',
    ringClass: 'border-purple-400 bg-purple-600/90',
    glowShadow: '0 0 22px rgba(192, 132, 252, 0.7)',
  },
  naval: {
    label: 'Naval',
    icon: Anchor,
    hex: '#00FF9D',
    badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40',
    ringClass: 'border-emerald-400 bg-emerald-600/90',
    glowShadow: '0 0 22px rgba(0, 255, 157, 0.65)',
  },
};

// Connecting frontline supply & engagement arcs (SVG viewBox 0 0 100 100)
const FRONTLINE_ARCS = [
  { id: 'arc-1', from: 'front-1', to: 'front-2', path: 'M 34 39 Q 53 24 72 24', color: '#F59E0B' },
  { id: 'arc-2', from: 'front-1', to: 'front-3', path: 'M 34 39 Q 24 53 20 69', color: '#EF4444' },
  { id: 'arc-3', from: 'front-1', to: 'front-4', path: 'M 34 39 Q 45 50 54 58', color: '#EF4444' },
  { id: 'arc-4', from: 'front-4', to: 'front-5', path: 'M 54 58 Q 68 62 80 71', color: '#00FF9D' },
  { id: 'arc-5', from: 'front-3', to: 'front-5', path: 'M 20 69 Q 50 82 80 71', color: '#C084FC' },
  { id: 'arc-6', from: 'front-2', to: 'front-5', path: 'M 72 24 Q 82 47 80 71', color: '#38BDF8' },
];

// Stylized continental landmass silhouettes matching Aetheria's 7 continents
const CONTINENT_SILHOUETTES = [
  { id: 'kaelros', name: 'FROSTHOLLOW', labelPos: [19, 19], d: 'M 9 14 L 18 11 L 26 16 L 31 13 L 35 19 L 30 27 L 19 29 L 11 24 Z' },
  { id: 'solaria', name: 'ZARATHUNE', labelPos: [47, 25], d: 'M 33 32 L 37 19 L 47 14 L 58 17 L 64 26 L 59 35 L 49 34 L 41 42 L 31 41 Z' },
  { id: 'ashenfell', name: 'VULKRATH', labelPos: [16, 47], d: 'M 7 37 L 19 34 L 27 42 L 24 53 L 14 55 L 6 47 Z' },
  { id: 'nadirah', name: 'AETHERION', labelPos: [71, 31], d: 'M 64 20 L 73 16 L 81 22 L 78 32 L 68 34 L 62 27 Z' },
  { id: 'umbralis', name: 'NOXMOURN', labelPos: [19, 77], d: 'M 10 64 L 24 62 L 30 71 L 24 83 L 16 88 L 11 76 Z' },
  { id: 'virendra', name: 'THORNWYLD', labelPos: [54, 72], d: 'M 43 52 L 56 49 L 66 58 L 62 74 L 51 83 L 44 72 L 41 61 Z' },
  { id: 'aethelheim', name: 'ASTRAVETH', labelPos: [84, 59], d: 'M 76 54 L 84 48 L 92 55 L 91 68 L 82 75 L 75 66 Z' },
];

export function WarMapSection() {
  const [selectedId, setSelectedId] = useState(FRONTLINES_DATA[0].id);
  const [hoveredId, setHoveredId] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');

  const { playHover, playClick } = useAudioContext();
  const { effectiveTier } = usePerformance();
  const isLowPerf = effectiveTier === 'low';

  const visibleFrontlines = useMemo(() => {
    if (activeFilter === 'all') return FRONTLINES_DATA;
    return FRONTLINES_DATA.filter((f) => f.category === activeFilter);
  }, [activeFilter]);

  const selectedFrontline = useMemo(
    () => FRONTLINES_DATA.find((f) => f.id === selectedId) || FRONTLINES_DATA[0],
    [selectedId]
  );

  const selectedMeta = CATEGORY_META[selectedFrontline.category] || CATEGORY_META.siege;
  const SelectedIcon = selectedMeta.icon;

  const selectedIndex = FRONTLINES_DATA.findIndex((f) => f.id === selectedFrontline.id);

  const handleStep = (dir) => {
    playClick();
    const nextIdx = (selectedIndex + dir + FRONTLINES_DATA.length) % FRONTLINES_DATA.length;
    setSelectedId(FRONTLINES_DATA[nextIdx].id);
  };

  const handleSelectFrontline = (front) => {
    playClick();
    setSelectedId(front.id);
  };

  const handleFilterChange = (cat) => {
    playClick();
    setActiveFilter(cat);
    if (cat !== 'all') {
      const firstMatch = FRONTLINES_DATA.find((f) => f.category === cat);
      if (firstMatch && selectedFrontline.category !== cat) {
        setSelectedId(firstMatch.id);
      }
    }
  };

  // Split "Faction A vs Faction B" cleanly for display
  const belligerentParts = useMemo(() => {
    const parts = selectedFrontline.belligerents.split(/\s+vs\s+/i);
    return parts.length === 2 ? parts : [selectedFrontline.belligerents, null];
  }, [selectedFrontline.belligerents]);

  return (
    <section
      id="wars"
      className="relative py-14 md:py-20 px-4 sm:px-6 lg:px-10 bg-void-950 border-b border-gray-900 overflow-hidden"
    >
      {/* Restrained Atmospheric Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(239,68,68,0.06),transparent_60%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Compact Command Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 text-[10.5px] font-mono uppercase tracking-[0.25em] mb-3">
              <Radio className="w-3 h-3 text-red-400" />
              <span>Real-Time Strategic Command</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-4xl md:text-[42px] font-extrabold text-white tracking-wide leading-tight">
              ACTIVE CONTINENTAL WAR FRONTLINES
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-gray-400 font-sans leading-relaxed">
              Monitor live siege engagements, sky-dreadnought clashes, covert void breaches, and astral naval blockades across the 5th Continental War.
            </p>
          </div>

          {/* Theater Category Filter Bar */}
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-void-900/90 border border-gray-800 self-start lg:self-auto">
            {[
              { id: 'all', label: 'All (5)' },
              { id: 'siege', label: 'Siege' },
              { id: 'aerial', label: 'Aerial' },
              { id: 'naval', label: 'Naval' },
              { id: 'espionage', label: 'Covert' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleFilterChange(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-mono uppercase tracking-wider transition-all cursor-pointer ${
                  activeFilter === tab.id
                    ? 'bg-gold-500 text-void-950 font-bold shadow-sm'
                    : 'text-gray-400 hover:text-white hover:bg-void-950/60'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Main Strategic Interface: 8-Col Battlefield Map + 4-Col Intelligence Briefing */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
          {/* LEFT: Tactical Battlefield Radar Map */}
          <div className="banner-preserve lg:col-span-8 rounded-2xl border border-gold-500/25 bg-[#040812] relative min-h-[340px] sm:min-h-[460px] lg:h-[520px] shadow-[0_20px_50px_rgba(0,0,0,0.75)] overflow-hidden select-none">
            {/* Cartographic Grid & Subtle Vignette */}
            <div
              className="absolute inset-0 opacity-25 pointer-events-none"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(56, 189, 248, 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(56, 189, 248, 0.14) 1px, transparent 1px)',
                backgroundSize: '10% 12.5%',
              }}
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_45%,rgba(2,4,10,0.82)_100%)] pointer-events-none" />

            {/* Tactical SVG Layer: Continents, Conflict Halos & Supply Frontline Arcs */}
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full pointer-events-none"
            >
              <defs>
                {FRONTLINES_DATA.map((f) => {
                  const meta = CATEGORY_META[f.category];
                  return (
                    <radialGradient key={`grad-${f.id}`} id={`zone-${f.id}`}>
                      <stop offset="0%" stopColor={meta.hex} stopOpacity="0.34" />
                      <stop offset="60%" stopColor={meta.hex} stopOpacity="0.08" />
                      <stop offset="100%" stopColor={meta.hex} stopOpacity="0" />
                    </radialGradient>
                  );
                })}
              </defs>

              {/* Continental Landmasses */}
              {CONTINENT_SILHOUETTES.map((cont) => (
                <path
                  key={cont.id}
                  d={cont.d}
                  fill="rgba(15, 23, 42, 0.65)"
                  stroke="rgba(245, 158, 11, 0.24)"
                  strokeWidth="0.28"
                />
              ))}

              {/* Conflict Zone Heat Halos */}
              {visibleFrontlines.map((f) => {
                const isSel = f.id === selectedFrontline.id;
                return (
                  <circle
                    key={`halo-${f.id}`}
                    cx={f.coords.x}
                    cy={f.coords.y}
                    r={isSel ? 12 : 7.5}
                    fill={`url(#zone-${f.id})`}
                  />
                );
              })}

              {/* Connecting Frontline Vector Paths */}
              {FRONTLINE_ARCS.map((arc) => {
                const isConnected =
                  arc.from === selectedFrontline.id || arc.to === selectedFrontline.id;
                return (
                  <path
                    key={arc.id}
                    d={arc.path}
                    fill="none"
                    stroke={isConnected ? arc.color : 'rgba(148, 163, 184, 0.22)'}
                    strokeWidth={isConnected ? '0.45' : '0.24'}
                    strokeDasharray={isConnected ? '1.4 0.9' : '1 1.4'}
                    opacity={isConnected ? 0.85 : 0.45}
                  />
                );
              })}
            </svg>

            {/* Continent Watermark Labels */}
            {CONTINENT_SILHOUETTES.map((cont) => (
              <span
                key={`lbl-${cont.id}`}
                style={{ left: `${cont.labelPos[0]}%`, top: `${cont.labelPos[1]}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 font-serif text-[9px] sm:text-[10px] tracking-[0.26em] text-gold-400/25 font-bold pointer-events-none uppercase"
              >
                {cont.name}
              </span>
            ))}

            {/* Top-Left Map Telemetry Badge */}
            <div className="absolute top-3.5 left-3.5 z-20 flex items-center gap-2 px-3 py-1.5 rounded-full bg-void-950/90 border border-gold-500/30 text-[10px] font-mono text-gray-300 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#00FF9D]" />
              <span className="text-gold-400 font-bold tracking-wider">AETHERIA WAR RADAR</span>
              <span className="hidden sm:inline text-gray-500">• {visibleFrontlines.length} Active</span>
            </div>

            {/* Top-Right Compact Tactical Legend */}
            <div className="hidden sm:flex absolute top-3.5 right-3.5 z-20 items-center gap-3 px-3 py-1.5 rounded-full bg-void-950/90 border border-gray-800 text-[10px] font-mono text-gray-300 backdrop-blur-md">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-red-500" /> Siege
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-amber-400" /> Aerial
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400" /> Naval
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-purple-400" /> Covert
              </span>
            </div>

            {/* Interactive Frontline Markers */}
            {visibleFrontlines.map((front) => {
              const meta = CATEGORY_META[front.category] || CATEGORY_META.siege;
              const Icon = meta.icon;
              const isSelected = selectedFrontline.id === front.id;
              const isHovered = hoveredId === front.id;

              return (
                <button
                  key={front.id}
                  type="button"
                  onMouseEnter={() => {
                    playHover();
                    setHoveredId(front.id);
                  }}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={() => handleSelectFrontline(front)}
                  aria-pressed={isSelected}
                  aria-label={`${front.region} (${front.category}) frontline marker`}
                  style={{
                    left: `${front.coords.x}%`,
                    top: `${front.coords.y}%`,
                  }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer focus-visible:outline-none ${
                    isSelected ? 'z-30' : isHovered ? 'z-20' : 'z-10'
                  }`}
                >
                  <div className="relative flex items-center justify-center">
                    {/* Pulse Ring on Active/Selected Marker */}
                    {isSelected && !isLowPerf && (
                      <span
                        className="absolute w-11 h-11 rounded-full animate-ping opacity-35"
                        style={{ backgroundColor: meta.hex }}
                      />
                    )}

                    {/* Tactical Reticle Ring */}
                    <span
                      className={`absolute w-9 h-9 rounded-full border transition-all duration-300 ${
                        isSelected
                          ? 'scale-105 opacity-95'
                          : 'scale-75 opacity-0 group-hover:scale-100 group-hover:opacity-65'
                      }`}
                      style={{ borderColor: meta.hex }}
                    />

                    {/* Category Marker Node */}
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center border-2 transition-all duration-200 ${
                        isSelected
                          ? 'scale-[1.15] border-white'
                          : 'bg-void-950/95 group-hover:scale-110'
                      }`}
                      style={{
                        borderColor: isSelected ? '#FFFFFF' : meta.hex,
                        backgroundColor: isSelected ? meta.hex : 'rgba(6, 9, 17, 0.92)',
                        boxShadow: isSelected || isHovered ? meta.glowShadow : '0 4px 12px rgba(0,0,0,0.8)',
                      }}
                    >
                      <Icon
                        className={`w-3.5 h-3.5 ${
                          isSelected ? 'text-void-950' : 'text-white'
                        }`}
                      />
                    </div>
                  </div>

                  {/* Marker Region Label Pill */}
                  <div
                    className={`mt-1.5 px-2 py-0.5 rounded-md border text-[9.5px] sm:text-[10px] font-mono font-semibold whitespace-nowrap transition-all duration-200 shadow-lg ${
                      isSelected
                        ? 'bg-void-950 text-gold-400 border-gold-400/80'
                        : 'bg-void-950/90 text-gray-300 border-gray-800 group-hover:border-gold-500/50 group-hover:text-white'
                    }`}
                  >
                    <span className="text-gray-500 mr-1 hidden md:inline">{front.code}</span>
                    <span>{front.region}</span>
                  </div>
                </button>
              );
            })}

            {/* Bottom-Left Combat Alert Status */}
            <div className="absolute bottom-3.5 left-3.5 z-20 flex items-center gap-2 bg-void-950/92 px-3 py-1.5 rounded-full border border-red-500/35 text-[10px] font-mono text-red-400 backdrop-blur-md">
              <AlertTriangle className="w-3.5 h-3.5 text-red-400 shrink-0" />
              <span>HIGH INTENSITY COMBAT ZONE</span>
            </div>

            {/* Bottom-Right Quick Theater Navigation */}
            <div className="absolute bottom-3.5 right-3.5 z-20 flex items-center gap-1.5 bg-void-950/92 px-2 py-1 rounded-full border border-gray-800 backdrop-blur-md">
              <button
                type="button"
                onClick={() => handleStep(-1)}
                aria-label="Previous Frontline"
                className="p-1 rounded-full text-gray-400 hover:text-gold-400 hover:bg-void-900 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <span className="text-[10px] font-mono text-gold-400 font-bold px-1">
                {selectedIndex + 1}/{FRONTLINES_DATA.length}
              </span>
              <button
                type="button"
                onClick={() => handleStep(1)}
                aria-label="Next Frontline"
                className="p-1 rounded-full text-gray-400 hover:text-gold-400 hover:bg-void-900 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* RIGHT: Structured Live Military Intelligence Briefing */}
          <div className="lg:col-span-4 flex flex-col">
            <div className="flex-1 rounded-2xl bg-void-900/95 border border-red-500/30 shadow-[0_18px_45px_rgba(0,0,0,0.75)] relative overflow-hidden flex flex-col justify-between p-5 sm:p-6">
              {/* Top Crimson-to-Gold Accent Hairline */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-red-500/80 via-gold-400 to-emerald-400/60" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedFrontline.id}
                  initial={isLowPerf ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={isLowPerf ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  {/* 1. Briefing Header & Threat Status */}
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-gray-800/80">
                    <div className="flex items-center gap-2 text-[10.5px] font-mono text-red-400 uppercase tracking-[0.18em] font-bold">
                      <ShieldAlert className="w-3.5 h-3.5 text-red-400" />
                      <span>Live Intel Briefing</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-mono text-gray-400 px-2 py-0.5 rounded bg-void-950 border border-gray-800">
                        {selectedFrontline.code}
                      </span>
                      <span className="text-[9.5px] font-mono font-bold px-2 py-0.5 rounded bg-red-500/15 text-red-400 border border-red-500/35">
                        {selectedFrontline.intensity}
                      </span>
                    </div>
                  </div>

                  {/* 2. Battle Name, Theater Location & Conflict Type */}
                  <div>
                    <div className="flex items-center gap-1.5 text-[11px] font-mono text-emerald-400 mb-1">
                      <MapPin className="w-3 h-3 shrink-0" />
                      <span>{selectedFrontline.theater}</span>
                    </div>
                    <h3 className="font-serif text-xl sm:text-2xl font-extrabold text-white leading-snug">
                      {selectedFrontline.region}
                    </h3>

                    <div className="mt-2.5 flex items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold border ${selectedMeta.badgeClass}`}
                      >
                        <SelectedIcon className="w-3 h-3" />
                        <span>{selectedFrontline.type}</span>
                      </span>
                    </div>
                  </div>

                  {/* 3. Separated Intelligence Blocks */}
                  <div className="space-y-2.5 font-sans text-xs pt-1">
                    {/* Belligerents */}
                    <div className="p-3 rounded-xl bg-void-950/90 border border-gray-800">
                      <div className="flex items-center gap-1.5 font-mono text-gray-400 uppercase text-[9.5px] tracking-wider mb-1">
                        <Users className="w-3 h-3 text-gold-400" />
                        <span>Belligerents</span>
                      </div>
                      {belligerentParts[1] ? (
                        <div className="flex flex-col gap-0.5">
                          <span className="text-white font-semibold">{belligerentParts[0]}</span>
                          <span className="text-[10px] font-mono text-red-400 uppercase tracking-widest">
                            vs
                          </span>
                          <span className="text-gray-200 font-semibold">{belligerentParts[1]}</span>
                        </div>
                      ) : (
                        <span className="text-gray-200 font-semibold">
                          {selectedFrontline.belligerents}
                        </span>
                      )}
                    </div>

                    {/* Estimated Casualties (Crimson Highlight) */}
                    <div className="p-3 rounded-xl bg-void-950/90 border border-red-500/25 border-l-2 border-l-red-500">
                      <div className="flex items-center gap-1.5 font-mono text-red-400/90 uppercase text-[9.5px] tracking-wider mb-1">
                        <Skull className="w-3 h-3 text-red-400" />
                        <span>Estimated Casualties</span>
                      </div>
                      <span className="text-red-400 font-bold text-[12.5px]">
                        {selectedFrontline.casualtyEstimate}
                      </span>
                    </div>

                    {/* Strategic Importance (Gold Highlight) */}
                    <div className="p-3 rounded-xl bg-void-950/90 border border-gold-500/25 border-l-2 border-l-gold-500">
                      <div className="flex items-center gap-1.5 font-mono text-gold-400 uppercase text-[9.5px] tracking-wider mb-1">
                        <Target className="w-3 h-3 text-gold-400" />
                        <span>Strategic Importance</span>
                      </div>
                      <span className="text-gold-400 font-semibold leading-relaxed block">
                        {selectedFrontline.strategicImportance}
                      </span>
                    </div>

                    {/* Linked Kingdoms, Commanders & Runes */}
                    <div className="p-3 rounded-xl bg-void-950/90 border border-gray-800 space-y-2">
                      <div className="flex flex-wrap gap-1">
                        {(selectedFrontline.commanderIds || []).slice(0, 3).map((cid) => {
                          const cmd = getLeaderById(cid);
                          if (!cmd) return null;
                          return (
                            <Link
                              key={cid}
                              to={`/supremes/${cid}`}
                              className="px-2 py-0.5 rounded bg-void-900 border border-gray-800 hover:border-gold-500/40 text-[10px] font-mono text-gold-300"
                            >
                              {cmd.name.replace(/^(High King|High-King|Margrave|Shadow Sovereign|Ranger General|Prince|Arch-Marshal|Emperor|Arch-Druidess|Grand Admiral)\s+/i, '')} (Lv {cmd.powerLevel})
                            </Link>
                          );
                        })}
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {(selectedFrontline.belligerentKingdomIds || []).slice(0, 4).map((kid) => {
                          const k = getKingdomById(kid);
                          if (!k) return null;
                          return (
                            <Link
                              key={kid}
                              to={`/kingdoms/${kid}`}
                              className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-[10px] font-mono text-emerald-300 hover:bg-emerald-500/20"
                            >
                              {k.capital.split(',')[0]}
                            </Link>
                          );
                        })}
                        {(selectedFrontline.runeIds || []).map((rid) => {
                          const r = getRuneById(rid);
                          if (!r) return null;
                          return (
                            <Link
                              key={rid}
                              to="/runes"
                              className="px-2 py-0.5 rounded bg-void-900 border border-purple-500/30 text-[10px] font-mono text-purple-300"
                            >
                              {r.glyph} {r.name}
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* 4. Quick Frontline Sector Selector Footer */}
              <div className="mt-4 pt-3 border-t border-gray-800/80">
                <span className="text-[9.5px] font-mono uppercase tracking-wider text-gray-400 block mb-2">
                  Select Theater Sector
                </span>
                <div className="grid grid-cols-5 gap-1.5">
                  {FRONTLINES_DATA.map((front, idx) => {
                    const active = front.id === selectedFrontline.id;
                    const meta = CATEGORY_META[front.category];
                    return (
                      <button
                        key={front.id}
                        type="button"
                        onClick={() => handleSelectFrontline(front)}
                        title={front.region}
                        className={`py-1.5 rounded-lg text-[10px] font-mono font-bold border transition-all cursor-pointer ${
                          active
                            ? 'bg-gold-500 text-void-950 border-gold-400 shadow-sm'
                            : 'bg-void-950 text-gray-400 border-gray-800 hover:border-gray-600 hover:text-white'
                        }`}
                      >
                        <span
                          className="inline-block w-1.5 h-1.5 rounded-full mr-1 align-middle"
                          style={{ backgroundColor: active ? '#030407' : meta.hex }}
                        />
                        0{idx + 1}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Canonical Historical & Active Wars Ledger Across All 4 Eras */}
        <div className="mt-12 pt-10 border-t border-gray-900">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div>
              <span className="text-[11px] font-mono text-gold-400 uppercase tracking-[0.25em] flex items-center gap-1.5 font-bold">
                <History className="w-3.5 h-3.5" /> Synchronized Territorial War Registry
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-extrabold text-white mt-1">
                Major Canonical Wars &amp; Conflicts ({WARS_DATA.length} Recorded Across 4 Eras)
              </h3>
            </div>
            <Link
              to="/timeline"
              className="px-4 py-2 rounded-xl bg-void-900 border border-gold-500/35 text-xs font-mono text-gold-400 hover:bg-gold-500/10"
            >
              Inspect Era Chronology →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {WARS_DATA.map((war) => {
              const era = ERAS_DATA.find((e) => e.id === war.eraId);
              return (
                <div
                  key={war.id}
                  className={`p-5 rounded-2xl border flex flex-col justify-between space-y-4 ${
                    war.isActive
                      ? 'bg-void-900/95 border-red-500/45 shadow-[0_0_25px_rgba(239,68,68,0.12)]'
                      : 'bg-void-900/60 border-gray-800'
                  }`}
                >
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-1.5 text-[10px] font-mono">
                      <span className="px-2 py-0.5 rounded bg-void-950 border border-gray-800 text-gold-400 font-bold">
                        {era ? `${era.roman}: ${war.startDate} – ${war.endDate}` : war.startDate}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded border font-bold ${
                          war.isActive
                            ? 'bg-red-500/15 text-red-300 border-red-500/40'
                            : war.verificationStatus === 'Prophetic'
                            ? 'bg-purple-500/15 text-purple-300 border-purple-500/40'
                            : 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30'
                        }`}
                      >
                        {war.status}
                      </span>
                    </div>

                    <h4 className="font-serif font-black text-lg text-white leading-snug">{war.name}</h4>
                    <p className="text-[11px] font-mono text-emerald-400">{war.conflictType}</p>
                    <p className="text-xs text-gray-300 font-sans leading-relaxed">{war.majorConsequences}</p>

                    <div className="p-2.5 rounded-xl bg-void-950/90 border border-gray-800 text-[11px] space-y-1">
                      <div>
                        <span className="font-mono text-gray-500 uppercase text-[9.5px]">Territorial Impact: </span>
                        <span className="text-gray-200">{war.territorialChanges}</span>
                      </div>
                      <div>
                        <span className="font-mono text-red-400 uppercase text-[9.5px]">Losses: </span>
                        <span className="text-red-300">{war.casualtyEstimate}</span>
                      </div>
                      <div>
                        <span className="font-mono text-gold-400 uppercase text-[9.5px]">Outcome: </span>
                        <span className="text-gold-300 font-semibold">{war.outcome}</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-gray-800/80 space-y-2">
                    <div className="flex flex-wrap gap-1">
                      {war.commanderIds.slice(0, 4).map((cid) => {
                        const cmd = getLeaderById(cid);
                        if (!cmd) return null;
                        return (
                          <Link
                            key={cid}
                            to={`/supremes/${cid}`}
                            className="text-[10px] font-mono px-2 py-0.5 rounded bg-void-950 border border-gray-800 text-gold-300 hover:border-gold-500/40"
                          >
                            {cmd.name.split(' ').slice(0, 2).join(' ')}
                          </Link>
                        );
                      })}
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {war.participatingKingdomIds.slice(0, 4).map((kid) => {
                        const k = getKingdomById(kid);
                        if (!k) return null;
                        return (
                          <Link
                            key={kid}
                            to={`/kingdoms/${kid}`}
                            className="text-[9.5px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-300"
                          >
                            {k.capital.split(',')[0]}
                          </Link>
                        );
                      })}
                      {war.continentIds.map((contId) => (
                        <span key={contId} className="text-[9.5px] font-mono text-gray-500 px-1">
                          {getContinentName(contId)}
                        </span>
                      ))}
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
