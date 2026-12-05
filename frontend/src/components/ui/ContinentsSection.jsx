import React, { useState, useMemo, Suspense, lazy } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { CONTINENTS_DATA, getContinentName } from '../../data/continents.js';
import { getPowerClassification, getExistenceStatusMeta } from '../../data/powerSystem.js';
import { getKingdomLegendaryRoster } from '../../data/legendaryRosters.js';
import { 
  KINGDOMS_DATA, 
  LEADERS_DATA, 
  EMPIRES_DATA 
} from '../../data/worldData.js';
import { ALL_52_KINGDOMS, worldToProposedLatLon } from '../../data/worldMapData.js';
import { useLoreContext } from '../../context/LoreContext.jsx';
import { useAudioContext } from '../../context/AudioContext.jsx';
import { 
  Globe, 
  Flag, 
  ChevronRight, 
  X, 
  Crown, 
  Search, 
  Building2,
  Layers,
  Landmark,
  MapPin,
  Swords
} from 'lucide-react';
import { AetheriaSelect } from './AetheriaSelect.jsx';

const WorldGlobeCanvas = lazy(() =>
  import('../3d/WorldGlobeCanvas.jsx').then((m) => ({ default: m.WorldGlobeCanvas }))
);

const LEADER_BY_ID = new Map(LEADERS_DATA.map((l) => [l.id, l]));
const KINGDOM_BY_ID = new Map(KINGDOMS_DATA.map((k) => [k.id, k]));
const MAP_KINGDOM_BY_ID = new Map(ALL_52_KINGDOMS.map((k) => [k.id, k]));

export function ContinentsSection() {
  const { selectedContinent, setSelectedContinent } = useLoreContext();
  const { playHover, playClick } = useAudioContext();

  // Explorer, Side-Panel Selection & Modal states
  const [selectedMapKingdom, setSelectedMapKingdom] = useState(null);
  const [activeKingdomModal, setActiveKingdomModal] = useState(null);
  const [activeEmpireModal, setActiveEmpireModal] = useState(null);
  const [showKingdomsDrawer, setShowKingdomsDrawer] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterGov, setFilterGov] = useState('all');
  const [scopeFilter, setScopeFilter] = useState('current');

  // Clear focused kingdom automatically if continent switches to a different continent
  React.useEffect(() => {
    if (selectedMapKingdom && selectedMapKingdom.continentId !== selectedContinent?.id) {
      setSelectedMapKingdom(null);
    }
  }, [selectedContinent, selectedMapKingdom]);

  // Memoized filter of kingdoms for current continent or all 52
  const filteredKingdoms = useMemo(() => {
    const baseKingdoms =
      scopeFilter === 'current'
        ? KINGDOMS_DATA.filter((k) => k.continentId === selectedContinent.id)
        : KINGDOMS_DATA;
    const q = searchQuery.toLowerCase();

    return baseKingdoms.filter((k) => {
      const leader = LEADER_BY_ID.get(k.rulerLeaderId);
      const contName = getContinentName(k.continentId).toLowerCase();
      const matchesSearch =
        !q ||
        k.name.toLowerCase().includes(q) ||
        k.capital.toLowerCase().includes(q) ||
        contName.includes(q) ||
        (leader && leader.name.toLowerCase().includes(q)) ||
        k.resources.some((r) => r.toLowerCase().includes(q));

      const matchesGov = filterGov === 'all' || k.governmentType === filterGov;
      return matchesSearch && matchesGov;
    });
  }, [scopeFilter, selectedContinent.id, searchQuery, filterGov]);

  // Find empire for current continent
  const continentEmpire = EMPIRES_DATA.find((e) => e.continentId === selectedContinent.id);

  const governmentTypes = [
    'Constitutional Monarchy',
    'Absolute Monarchy',
    'Democratic Republic',
    'Military Dictatorship',
    'Arch-Theocracy',
    'Imperial Oligarchy',
    'Federated Guild Republic',
    'Magocratic Technocracy'
  ];

  return (
    <section id="world" className="relative py-24 px-4 md:px-12 bg-void-900 border-b border-gray-900">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono text-emerald-400 uppercase tracking-[0.3em] block mb-2">
            INTERACTIVE 3D PLANET & CONTINENTAL ATLAS
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-extrabold text-white">
            THE 7 CONTINENTS & 52 KINGDOMS
          </h2>
          <p className="mt-4 text-sm md:text-base text-gray-400 font-sans">
            Rotate the globe to inspect geography, regional climates, and explore the 52 sovereign kingdoms and 7 ruling empires across Aetheria.
          </p>
        </div>

        {/* Grid: Unobstructed 3D Globe + Separate Continent/Kingdom Information Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: 3D Interactive World Globe (Top bar + Centered Globe + Bottom controls, zero overlap) */}
          <div className="banner-preserve lg:col-span-7 bg-[#030914] rounded-2xl border border-gray-800 relative shadow-2xl overflow-hidden">
            <Suspense
              fallback={
                <div className="w-full h-[380px] sm:h-[460px] md:h-[560px] flex items-center justify-center text-xs font-mono text-gold-400">
                  Synthesizing 3D Planetary Terrain...
                </div>
              }
            >
              <WorldGlobeCanvas
                selectedKingdom={selectedMapKingdom}
                onSelectKingdom={(mapKingdom) => {
                  if (!mapKingdom) {
                    setSelectedMapKingdom(null);
                    return;
                  }
                  const mapEntry = MAP_KINGDOM_BY_ID.get(mapKingdom.id) || mapKingdom;
                  setSelectedMapKingdom(mapEntry);
                }}
              />
            </Suspense>
          </div>

          {/* Right: Dedicated Information Panel (Separate from Globe: Selected Kingdom OR Active Continent) */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              {selectedMapKingdom ? (() => {
                const fullK = KINGDOM_BY_ID.get(selectedMapKingdom.id) || selectedMapKingdom;
                const ruler = fullK.rulerLeaderId ? LEADER_BY_ID.get(fullK.rulerLeaderId) : null;
                const proposedCoord = selectedMapKingdom.coords
                  ? worldToProposedLatLon(selectedMapKingdom.coords[0], selectedMapKingdom.coords[1])
                  : null;
                return (
                  <motion.div
                    key={`kingdom-${fullK.id}`}
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -18 }}
                    transition={{ duration: 0.3 }}
                    className="p-6 sm:p-8 rounded-2xl bg-void-950/95 border border-gold-500/45 shadow-2xl space-y-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="px-3 py-1 rounded-full text-[11px] font-mono font-bold uppercase bg-gold-500/15 text-gold-400 border border-gold-500/35 flex items-center gap-1.5">
                        <Crown className="w-3.5 h-3.5" /> {selectedMapKingdom.isCapital ? 'Imperial Seat' : 'Sovereign Territory'}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          playClick();
                          setSelectedMapKingdom(null);
                        }}
                        className="px-3 py-1 rounded-full text-[11px] font-mono text-gray-300 bg-void-900 border border-gray-700 hover:border-gold-400 hover:text-gold-400 cursor-pointer transition-colors"
                      >
                        ← Continent Overview
                      </button>
                    </div>

                    <div>
                      <span className="text-[11px] font-mono text-emerald-400 uppercase tracking-widest block">
                        {getContinentName(fullK.continentId)} • {fullK.governmentType}
                      </span>
                      <h3 className="font-serif text-2xl sm:text-3xl font-extrabold text-white mt-0.5 leading-tight">
                        {fullK.name}
                      </h3>
                      <p className="text-xs font-mono text-gray-400 flex flex-wrap items-center gap-1.5 mt-1.5">
                        <MapPin className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                        <span>Capital: <strong className="text-gray-200">{fullK.capital}</strong></span>
                      </p>
                      {proposedCoord && (
                        <p className="text-[10.5px] font-mono text-sky-400 mt-1" title={proposedCoord.provenance}>
                          Proposed Projection: {proposedCoord.formattedLatLon}
                        </p>
                      )}
                    </div>

                    <p className="text-sm text-gray-300 leading-relaxed font-sans">
                      {fullK.description}
                    </p>

                    <div className="grid grid-cols-2 gap-3 text-xs font-sans">
                      <div className="p-3 rounded-lg bg-void-900/90 border border-gray-800">
                        <span className="text-[10px] font-mono text-gray-500 uppercase block">Reigning Ruler</span>
                        <span className="text-gold-300 font-semibold block truncate">{ruler?.name || fullK.rulerName || 'Royal Council'}</span>
                      </div>
                      <div className="p-3 rounded-lg bg-void-900/90 border border-gray-800">
                        <span className="text-[10px] font-mono text-gray-500 uppercase block">Military Strength</span>
                        <span className="text-emerald-400 font-mono font-bold flex items-center gap-1">
                          <Swords className="w-3.5 h-3.5" /> {fullK.militaryStrength}/100
                        </span>
                      </div>
                      <div className="p-3 rounded-lg bg-void-900/90 border border-gray-800">
                        <span className="text-[10px] font-mono text-gray-500 uppercase block">Population</span>
                        <span className="text-gray-200 font-mono font-semibold">{fullK.population}</span>
                      </div>
                      <div className="p-3 rounded-lg bg-void-900/90 border border-gray-800">
                        <span className="text-[10px] font-mono text-gray-500 uppercase block">Status</span>
                        <span className="text-amber-300 font-mono font-semibold truncate block">{fullK.currentStatus}</span>
                      </div>
                    </div>

                    {fullK.resources?.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {fullK.resources.map((res, idx) => (
                          <span key={idx} className="px-2.5 py-1 rounded-full bg-void-900 border border-gray-800 text-[11px] font-mono text-gray-300">
                            {res}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                      <Link
                        to={`/kingdoms/${fullK.id}`}
                        onClick={playClick}
                        className="py-3 px-4 rounded-xl bg-gradient-to-r from-gold-500 to-amber-600 text-void-950 font-serif font-extrabold text-xs tracking-wider uppercase flex items-center justify-center gap-1.5 shadow-lg hover:brightness-110 transition-all"
                      >
                        Full Kingdom Page →
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          playClick();
                          setActiveKingdomModal(fullK);
                        }}
                        className="py-3 px-4 rounded-xl bg-void-900 border border-gold-500/40 text-gold-400 font-serif font-extrabold text-xs tracking-wider uppercase hover:bg-gold-500/10 transition-all cursor-pointer"
                      >
                        Inspect Quick Dossier
                      </button>
                    </div>
                  </motion.div>
                );
              })() : (
                <motion.div
                  key={selectedContinent.id}
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -18 }}
                  transition={{ duration: 0.35 }}
                  className="p-6 sm:p-8 rounded-2xl bg-void-950/90 border border-gray-800 shadow-2xl relative overflow-hidden"
                >
                <div className="flex items-center justify-between mb-4">
                  <span
                    className="px-3 py-1 rounded-full text-xs font-mono font-bold uppercase"
                    style={{ backgroundColor: `${selectedContinent.primaryColor}20`, color: selectedContinent.primaryColor }}
                  >
                    Capital: {selectedContinent.capitalCity}
                  </span>
                  <div className="flex items-center gap-2 text-xs font-mono text-gray-400">
                    <Flag className="w-3.5 h-3.5 text-gold-400" /> {selectedContinent.kingdomsCount || 8} Sovereign Kingdoms
                  </div>
                </div>

                <h3 className="font-serif text-3xl font-extrabold text-white mb-1">
                  {selectedContinent.name}
                </h3>
                <p className="text-xs font-mono text-emerald-400 uppercase tracking-widest mb-4">
                  {selectedContinent.title}
                </p>
                <p className="text-sm text-gray-300 leading-relaxed font-sans mb-6">
                  {selectedContinent.description}
                </p>

                {/* Specs Grid */}
                <div className="grid grid-cols-2 gap-3 mb-6 font-sans">
                  <div className="p-3 rounded-lg bg-void-900/80 border border-gray-800">
                    <span className="text-[10px] font-mono text-gray-500 uppercase block">Climate</span>
                    <span className="text-xs text-gray-200 font-semibold">{selectedContinent.climate}</span>
                  </div>
                  <div className="p-3 rounded-lg bg-void-900/80 border border-gray-800">
                    <span className="text-[10px] font-mono text-gray-500 uppercase block">Magic Affinity</span>
                    <span className="text-xs text-gold-400 font-semibold">{selectedContinent.magicAffinity}</span>
                  </div>
                  <div className="p-3 rounded-lg bg-void-900/80 border border-gray-800">
                    <span className="text-[10px] font-mono text-gray-500 uppercase block">Ruler System</span>
                    <span className="text-xs text-gray-200 font-semibold">{selectedContinent.government}</span>
                  </div>
                  <div className="p-3 rounded-lg bg-void-900/80 border border-gray-800">
                    <span className="text-[10px] font-mono text-gray-500 uppercase block">Major Export</span>
                    <span className="text-xs text-emerald-400 font-semibold">{selectedContinent.majorExport}</span>
                  </div>
                </div>

                {/* Expanded Continent Lore: Origins, Ancient Civilizations, Extinct Species & Landmarks */}
                {selectedContinent.historicalOrigin && (
                  <div className="mb-6 p-4 rounded-xl bg-void-900/70 border border-gray-800 space-y-2.5 text-xs">
                    <div>
                      <span className="text-[10px] font-mono text-gold-400 uppercase font-bold block mb-0.5">
                        Geological &amp; Historical Origin
                      </span>
                      <p className="text-gray-300 font-sans leading-relaxed">{selectedContinent.historicalOrigin}</p>
                    </div>
                    {selectedContinent.ancientCivilizations?.length > 0 && (
                      <div>
                        <span className="text-[10px] font-mono text-emerald-400 uppercase font-bold block">
                          Ancient Civilizations
                        </span>
                        <p className="text-gray-300 font-sans">{selectedContinent.ancientCivilizations.join(' • ')}</p>
                      </div>
                    )}
                    {selectedContinent.extinctSpecies?.length > 0 && (
                      <div>
                        <span className="text-[10px] font-mono text-rose-400 uppercase font-bold block">
                          Extinct &amp; Prehistoric Fauna
                        </span>
                        <p className="text-gray-300 font-sans">{selectedContinent.extinctSpecies.join(' • ')}</p>
                      </div>
                    )}
                    {selectedContinent.landmarksAndRuins?.length > 0 && (
                      <div>
                        <span className="text-[10px] font-mono text-sky-400 uppercase font-bold block">
                          Key Landmarks, Armories &amp; Ruins
                        </span>
                        <p className="text-gray-300 font-sans">{selectedContinent.landmarksAndRuins.join(' • ')}</p>
                      </div>
                    )}
                  </div>
                )}

                {/* Clickable Territories of Selected Continent (Highlights territory directly on 3D Globe) */}
                <div className="mb-6 space-y-2">
                  <span className="text-[10px] font-mono text-gold-400 uppercase font-bold block">
                    Sovereign Territories ({selectedContinent.kingdomsCount || 8} — Click to Highlight)
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {ALL_52_KINGDOMS.filter((k) => k.continentId === selectedContinent.id).map((k) => (
                      <button
                        key={k.id}
                        type="button"
                        onClick={() => {
                          playClick();
                          setSelectedMapKingdom(k);
                        }}
                        className="px-2.5 py-1 rounded-lg bg-void-900 border border-gray-800 hover:border-gold-400 text-[11px] font-mono text-gray-200 hover:text-gold-300 transition-colors cursor-pointer flex items-center gap-1"
                      >
                        {k.isCapital && <Crown className="w-2.5 h-2.5 text-gold-400" />}
                        {k.capital.split(',')[0]}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Actions: View Kingdoms & View Empire */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    onMouseEnter={playHover}
                    onClick={() => {
                      playClick();
                      setScopeFilter('current');
                      setShowKingdomsDrawer(true);
                    }}
                    className="py-3.5 px-4 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-600 to-emerald-500 text-void-950 font-serif font-extrabold text-xs tracking-wider uppercase shadow-[0_0_20px_rgba(0,255,157,0.4)] hover:shadow-[0_0_30px_rgba(0,255,157,0.7)] transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Crown className="w-4 h-4" /> Browse Kingdoms ({selectedContinent.kingdomsCount || 8})
                  </button>

                  {continentEmpire && (
                    <button
                      onMouseEnter={playHover}
                      onClick={() => {
                        playClick();
                        setActiveEmpireModal(continentEmpire);
                      }}
                      className="py-3.5 px-4 rounded-xl bg-void-900 border border-gold-500/40 text-gold-400 font-serif font-extrabold text-xs tracking-wider uppercase hover:bg-gold-500/10 transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Building2 className="w-4 h-4" /> View Empire Hegemony
                    </button>
                  )}
                </div>
              </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* 7 Continent Quick Selector Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 mt-12">
          {CONTINENTS_DATA.map((cont) => {
            const isSelected = selectedContinent.id === cont.id;
            return (
              <button
                key={cont.id}
                onMouseEnter={playHover}
                onClick={() => {
                  playClick();
                  setSelectedMapKingdom(null);
                  setSelectedContinent(cont);
                }}
                className={`p-4 rounded-xl border text-center transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'bg-void-950 border-gold-500 text-gold-400 shadow-[0_0_15px_rgba(245,158,11,0.3)] scale-105'
                    : 'bg-void-950/40 border-gray-800 text-gray-400 hover:border-gray-700 hover:text-gray-200'
                }`}
              >
                <div className="font-serif font-bold text-sm mb-1">{cont.name}</div>
                <div className="text-[10px] font-mono text-gray-500">{cont.kingdomsCount || 8} Kingdoms</div>
              </button>
            );
          })}
        </div>

        {/* View All 52 Kingdoms Quick Link */}
        <div className="mt-8 text-center flex flex-wrap items-center justify-center gap-4">
          <button
            onMouseEnter={playHover}
            onClick={() => {
              playClick();
              setScopeFilter('all');
              setShowKingdomsDrawer(true);
            }}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-void-950 border border-gray-800 text-gray-300 font-mono text-xs hover:border-gold-500 hover:text-gold-400 transition-colors cursor-pointer"
          >
            <Layers className="w-4 h-4 text-emerald-400" /> Open Full 52 Kingdom Geopolitical Registry & Search
          </button>
          <Link
            to="/kingdoms"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-void-900 border border-gold-500/40 text-gold-400 font-mono text-xs hover:bg-gold-500/15 transition-all"
          >
            <Crown className="w-4 h-4" /> Go to Kingdoms Directory Page &rarr;
          </Link>
          <Link
            to="/empires"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-void-900 border border-emerald-500/40 text-emerald-400 font-mono text-xs hover:bg-emerald-500/15 transition-all"
          >
            <Building2 className="w-4 h-4" /> Go to Empires Directory Page &rarr;
          </Link>
        </div>
      </div>

      {/* Kingdoms Explorer Drawer / Modal */}
      {showKingdomsDrawer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-void-950/90 backdrop-blur-md">
          <div className="w-full max-w-5xl max-h-[90vh] bg-void-900 border border-gray-800 rounded-2xl p-6 md:p-8 flex flex-col shadow-2xl overflow-hidden">
            {/* Header */}
            <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-gray-800 mb-6">
              <div>
                <h3 className="font-serif font-bold text-xl sm:text-2xl text-white flex items-center gap-2">
                  <Crown className="w-5 h-5 sm:w-6 sm:h-6 text-gold-400 shrink-0" />
                  <span>
                    {scopeFilter === 'current'
                      ? `Sovereign Kingdoms of ${selectedContinent.name} (${filteredKingdoms.length})`
                      : `Complete World Registry — All 52 Sovereign Kingdoms (${filteredKingdoms.length})`}
                  </span>
                </h3>
                <p className="text-xs font-mono text-emerald-400 mt-1">
                  Canonical geopolitical data • 7 Continents • 7 Empires
                </p>
              </div>

              <div className="flex items-center gap-2.5 ml-auto">
                <button
                  onClick={() => {
                    playClick();
                    setScopeFilter(scopeFilter === 'current' ? 'all' : 'current');
                  }}
                  className="px-3 py-1.5 rounded-lg bg-void-950 text-xs font-mono text-gold-400 border border-gray-800 hover:border-gold-500/50 cursor-pointer"
                >
                  {scopeFilter === 'current' ? 'Switch to All 52' : `Switch to ${selectedContinent.name}`}
                </button>
                <button
                  type="button"
                  aria-label="Close Kingdom Registry"
                  onClick={() => {
                    playClick();
                    setShowKingdomsDrawer(false);
                  }}
                  className="p-2 rounded-lg bg-void-950 text-gray-400 hover:text-white border border-gray-800 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Search & Government Filter Bar */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 mb-6">
              <div className="md:col-span-8 relative">
                <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search kingdom name, ruler, capital, resources..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 rounded-xl bg-void-950 border border-gray-800 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-gold-500"
                />
              </div>

              <div className="md:col-span-4">
                <AetheriaSelect
                  ariaLabel="Filter kingdoms by government"
                  icon={Landmark}
                  variant="compact"
                  value={filterGov}
                  onChange={setFilterGov}
                  options={[
                    { value: 'all', label: 'All Governments', badge: '8 Types' },
                    ...governmentTypes.map((gov) => ({ value: gov, label: gov })),
                  ]}
                />
              </div>
            </div>

            {/* Scrollable Kingdoms Cards Grid */}
            <div className="overflow-y-auto pr-2 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredKingdoms.map((kingdom) => {
                const ruler = LEADERS_DATA.find((l) => l.id === kingdom.rulerLeaderId);

                return (
                  <div
                    key={kingdom.id}
                    onClick={() => {
                      playClick();
                      setActiveKingdomModal(kingdom);
                    }}
                    className="p-5 rounded-xl bg-void-950 border border-gray-800 hover:border-gold-500 transition-all cursor-pointer group flex flex-col justify-between hover:shadow-[0_0_20px_rgba(245,158,11,0.2)]"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-void-900 text-emerald-400 border border-gray-800">
                          {getContinentName(kingdom.continentId).toUpperCase()}
                        </span>
                        <span className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                          kingdom.currentStatus === 'Mobilizing for War' ? 'bg-red-500/20 text-red-400' :
                          kingdom.currentStatus === 'Frontline Defense' ? 'bg-amber-500/20 text-amber-400' :
                          'bg-emerald-500/20 text-emerald-400'
                        }`}>
                          {kingdom.currentStatus}
                        </span>
                      </div>

                      <h4 className="font-serif font-bold text-base text-gray-100 group-hover:text-gold-400 transition-colors line-clamp-1">
                        {kingdom.name}
                      </h4>
                      <p className="text-[11px] font-sans text-gray-400 mb-3">{kingdom.governmentType}</p>

                      <div className="p-2.5 rounded-lg bg-void-900 border border-gray-800/80 mb-3 text-xs font-sans">
                        <div className="text-[10px] font-mono text-gray-500 uppercase">Primary Ruler & Power</div>
                        <div className="text-gray-200 font-bold flex items-center justify-between mt-0.5">
                          <span className="truncate">{ruler ? ruler.name : 'Unknown'}</span>
                          <span className="text-gold-400 font-mono text-[11px] font-extrabold ml-2">
                            Lv {ruler ? ruler.powerLevel : 65}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-gray-800/80 pt-3 text-[10px] font-mono text-gray-400 flex items-center justify-between">
                      <span>Military: <strong className="text-gold-400">{kingdom.militaryStrength}/100</strong></span>
                      <span className="text-emerald-400 flex items-center gap-1">
                        Dossier <ChevronRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Kingdom Detail Dossier Modal */}
      {activeKingdomModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-void-950/90 backdrop-blur-md">
          <div className="w-full max-w-2xl bg-void-900 border border-gold-500/40 rounded-2xl p-6 md:p-8 flex flex-col shadow-[0_0_50px_rgba(245,158,11,0.25)] relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => {
                playClick();
                setActiveKingdomModal(null);
              }}
              className="absolute top-4 right-4 p-2 rounded-lg bg-void-950 text-gray-400 hover:text-white border border-gray-800 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-gold-500 to-amber-700 flex items-center justify-center font-serif text-2xl font-black text-void-950 shadow-lg shrink-0">
                <Crown className="w-8 h-8 text-void-950" />
              </div>
              <div>
                <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest">
                  Continent: {getContinentName(activeKingdomModal.continentId)} • {activeKingdomModal.sigil}
                </span>
                <h3 className="font-serif font-extrabold text-2xl text-white">{activeKingdomModal.name}</h3>
                <p className="text-xs text-gold-400 font-mono mt-0.5">Government: {activeKingdomModal.governmentType}</p>
              </div>
            </div>

            <p className="text-xs md:text-sm text-gray-300 font-sans leading-relaxed mb-6 p-4 rounded-xl bg-void-950 border border-gray-800">
              {activeKingdomModal.description}
            </p>

            {/* Primary Ruler Spotlight */}
            {(() => {
              const ruler = LEADERS_DATA.find((l) => l.id === activeKingdomModal.rulerLeaderId);
              const kRoster = getKingdomLegendaryRoster(activeKingdomModal.id);
              const rulerStatus = ruler ? getExistenceStatusMeta(ruler.existenceStatus || 'Alive') : null;
              return ruler ? (
                <div className="mb-6 p-4 rounded-xl bg-gradient-to-br from-void-950 to-void-900 border border-gold-500/30">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[10px] font-mono text-gold-400 uppercase block">Primary Sovereign Leader</span>
                    {rulerStatus && (
                      <span className={`text-[9.5px] font-mono font-bold px-2 py-0.5 rounded-full border ${rulerStatus.badgeClass}`}>
                        Status: {rulerStatus.label}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-serif font-bold text-lg text-white">{ruler.name}</h4>
                      <p className="text-xs text-gray-400 font-sans">{ruler.title}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] font-mono text-gray-400 block">Combat Power Level</span>
                      <span className="font-mono text-lg font-black text-gold-400">Level {ruler.powerLevel}</span>
                      <span className="text-[10px] font-mono block" style={{ color: getPowerClassification(ruler.powerLevel).badgeColor }}>
                        {getPowerClassification(ruler.powerLevel).classification}
                      </span>
                    </div>
                  </div>
                  {kRoster && (
                    <div className="mt-2.5 pt-2.5 border-t border-gray-800/80 flex items-center justify-between text-[10.5px] font-mono">
                      <span className="text-gray-400">Kingdom 7-Legend Roster:</span>
                      <span className={kRoster.establishedCount > 0 ? 'text-purple-300 font-bold' : 'text-amber-300/80'}>
                        {kRoster.establishedCount}/7 Established • {kRoster.missingCount} Missing Lore
                      </span>
                    </div>
                  )}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {ruler.abilities.map((ability, idx) => (
                      <span key={idx} className="text-[10px] font-mono px-2 py-0.5 rounded bg-void-950 text-emerald-400 border border-gray-800">
                        {ability}
                      </span>
                    ))}
                  </div>
                </div>
              ) : null;
            })()}

            {/* Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6 font-mono text-xs">
              <div className="p-3 rounded-xl bg-void-950 border border-gray-800">
                <span className="text-[10px] text-gray-500 uppercase block">Capital City</span>
                <span className="text-gray-200 font-bold">{activeKingdomModal.capital}</span>
              </div>
              <div className="p-3 rounded-xl bg-void-950 border border-gray-800">
                <span className="text-[10px] text-gray-500 uppercase block">Population</span>
                <span className="text-gray-200 font-bold">{activeKingdomModal.population}</span>
              </div>
              <div className="p-3 rounded-xl bg-void-950 border border-gray-800">
                <span className="text-[10px] text-gray-500 uppercase block">Territory</span>
                <span className="text-gray-200 font-bold">{activeKingdomModal.territory}</span>
              </div>
              <div className="p-3 rounded-xl bg-void-950 border border-gray-800">
                <span className="text-[10px] text-gray-500 uppercase block">Military Power</span>
                <span className="text-gold-400 font-bold">{activeKingdomModal.militaryStrength}/100</span>
              </div>
            </div>

            {/* Resources */}
            <div className="mb-6">
              <span className="text-[10px] font-mono text-gray-400 uppercase block mb-2">Key Strategic Resources & Tech</span>
              <div className="flex flex-wrap gap-2">
                {activeKingdomModal.resources.map((res, i) => (
                  <span key={i} className="px-3 py-1 rounded-full text-xs font-sans bg-void-950 text-gray-300 border border-gray-800">
                    {res}
                  </span>
                ))}
              </div>
            </div>

            {/* Diplomatic Relations */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-sans text-xs mb-6">
              <div className="p-3.5 rounded-xl bg-void-950 border border-gray-800">
                <span className="text-[10px] font-mono text-emerald-400 uppercase block mb-1">Treaties & Alliances</span>
                <p className="text-gray-300">{activeKingdomModal.diplomaticRelationships.alliances.join(', ') || 'Neutral'}</p>
              </div>
              <div className="p-3.5 rounded-xl bg-void-950 border border-gray-800">
                <span className="text-[10px] font-mono text-red-400 uppercase block mb-1">Rivals & Hostilities</span>
                <p className="text-gray-300">{activeKingdomModal.diplomaticRelationships.rivals.join(', ') || 'None Declared'}</p>
              </div>
            </div>

            {/* Empire Affiliation Status & Details Link */}
            <div className="p-3.5 rounded-xl bg-void-950 border border-gray-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-[10px] font-mono text-gray-500 uppercase block">Empire Membership</span>
                <span className="text-xs font-serif font-bold text-gray-200">
                  {activeKingdomModal.empireId ? `Member of ${activeKingdomModal.empireId}` : 'Sovereign Independent Kingdom'}
                </span>
              </div>
              <Link
                to={`/kingdoms/${activeKingdomModal.id}`}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gold-500 text-void-950 text-xs font-serif font-bold hover:bg-gold-400 transition-colors"
              >
                Full Kingdom Profile &rarr;
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Empire Detail Dossier Modal */}
      {activeEmpireModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-void-950/90 backdrop-blur-md">
          <div className="w-full max-w-2xl bg-void-900 border border-gold-500/50 rounded-2xl p-6 md:p-8 flex flex-col shadow-[0_0_60px_rgba(245,158,11,0.3)] relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => {
                playClick();
                setActiveEmpireModal(null);
              }}
              className="absolute top-4 right-4 p-2 rounded-lg bg-void-950 text-gray-400 hover:text-white border border-gray-800 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-4 mb-6">
              <div 
                className="w-16 h-16 rounded-xl flex items-center justify-center text-void-950 shadow-lg shrink-0"
                style={{ backgroundColor: activeEmpireModal.bannerColor }}
              >
                <Building2 className="w-8 h-8 text-void-950" />
              </div>
              <div>
                <span className="text-xs font-mono text-gold-400 uppercase tracking-widest">
                  Imperial Realm of {getContinentName(activeEmpireModal.continentId)}
                </span>
                <h3 className="font-serif font-extrabold text-2xl text-white">{activeEmpireModal.name}</h3>
                <p className="text-xs text-gray-400 font-mono mt-0.5">{activeEmpireModal.title}</p>
              </div>
            </div>

            <p className="text-xs md:text-sm text-gray-300 font-sans leading-relaxed mb-6 p-4 rounded-xl bg-void-950 border border-gray-800">
              {activeEmpireModal.description}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6 font-mono text-xs">
              <div className="p-3 rounded-xl bg-void-950 border border-gray-800">
                <span className="text-[10px] text-gray-500 uppercase block">Ruling Authority</span>
                <span className="text-gray-200 font-bold truncate block">{activeEmpireModal.rulingAuthority}</span>
              </div>
              <div className="p-3 rounded-xl bg-void-950 border border-gray-800">
                <span className="text-[10px] text-gray-500 uppercase block">Capital City</span>
                <span className="text-gray-200 font-bold truncate block">{activeEmpireModal.capitalCity}</span>
              </div>
              <div className="p-3 rounded-xl bg-void-950 border border-gray-800">
                <span className="text-[10px] text-gray-500 uppercase block">Territory</span>
                <span className="text-gray-200 font-bold">{activeEmpireModal.territory}</span>
              </div>
              <div className="p-3 rounded-xl bg-void-950 border border-gray-800">
                <span className="text-[10px] text-gray-500 uppercase block">Military Power</span>
                <span className="text-gold-400 font-bold">{activeEmpireModal.militaryStrength}/100</span>
              </div>
            </div>

            {/* Member Kingdoms */}
            <div className="mb-6">
              <span className="text-xs font-mono text-gold-400 uppercase block mb-3">
                Member Sovereign Kingdoms ({activeEmpireModal.memberKingdomIds.length})
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeEmpireModal.memberKingdomIds.map((kid) => {
                  const k = KINGDOMS_DATA.find((item) => item.id === kid);
                  return k ? (
                    <div 
                      key={kid}
                      onClick={() => {
                        playClick();
                        setActiveKingdomModal(k);
                        setActiveEmpireModal(null);
                      }}
                      className="p-3 rounded-xl bg-void-950 border border-gray-800 hover:border-gold-500/50 cursor-pointer flex items-center justify-between text-xs"
                    >
                      <span className="font-serif font-bold text-gray-200 truncate">{k.name}</span>
                      <ChevronRight className="w-4 h-4 text-gold-400 shrink-0" />
                    </div>
                  ) : null;
                })}
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-void-950 border border-gray-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono">
              <div>
                <span className="text-gray-400">Diplomatic Status: </span>
                <span className="text-emerald-400 font-bold">{activeEmpireModal.diplomaticStatus}</span>
              </div>
              <Link
                to={`/empires/${activeEmpireModal.id}`}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gold-500 text-void-950 text-xs font-serif font-bold hover:bg-gold-400 transition-colors"
              >
                Full Empire Profile &rarr;
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
