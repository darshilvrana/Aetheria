import React, { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAudioContext } from '../../context/AudioContext.jsx';
import { usePerformance } from '../../context/PerformanceContext.jsx';
import {
  ACTIVE_FRONTLINES_DATA as FRONTLINES_DATA,
  HISTORICAL_BATTLES_DATA,
  FUTURE_BATTLES_DATA,
  WARS_DATA,
  WAR_CLASSIFICATIONS,
  WARFARE_DOMAIN_META,
  getWarById,
} from '../../data/wars.js';
import { KINGDOMS_DATA, getKingdomById, getLeaderById } from '../../data/worldData.js';
import { CONTINENTS_DATA, getContinentName } from '../../data/continents.js';
import { getRuneById } from '../../data/runes.js';
import { ERAS_DATA } from '../../data/eras.js';
import { AetheriaSelect } from './AetheriaSelect.jsx';
import { WarRadarMap } from './WarRadarMap.jsx';
import { WarDossierModal } from './WarDossierModal.jsx';
import {
  Swords,
  ShieldAlert,
  MapPin,
  Users,
  Radio,
  History,
  ScrollText,
  Globe,
  Clock,
  Crown,
  Filter,
  Search,
  Sparkles,
  Shield,
  Plane,
  Anchor,
  Eye,
  Compass,
  ExternalLink,
} from 'lucide-react';

const WAR_SYSTEM_TABS = [
  { id: 'radar', label: 'War Radar & Encyclopedia', icon: Compass },
  { id: 'active', label: 'Current Active War', icon: Radio },
  { id: 'past', label: 'Past Historical Wars', icon: History },
  { id: 'future', label: 'Possible Future Wars', icon: Sparkles },
  { id: 'battles', label: 'Battle Archives', icon: Swords },
  { id: 'commanders', label: 'Military Commanders', icon: Users },
  { id: 'treaties', label: 'Treaties & Consequences', icon: ScrollText },
];

const OUTCOME_OPTIONS = [
  'All Outcomes',
  'Ongoing Active',
  'Concluded Victory',
  'Stalemate / Pact',
  'Pyrrhic / Extinct',
  'Escalated',
  'Prophetic',
];

const DOMAIN_ICONS = {
  siege: Swords,
  land: Shield,
  aerial: Plane,
  naval: Anchor,
  covert: Eye,
};

function WarSummaryCard({ war, onInspectModal }) {
  const { playClick } = useAudioContext();
  const era = ERAS_DATA.find((e) => e.id === war.eraId);
  const isFuture = war.eraId === 'ascension';

  return (
    <div
      className={`p-5 rounded-2xl border flex flex-col justify-between space-y-4 ${
        war.isActive
          ? 'bg-void-900 border-red-500/45 shadow-[0_0_25px_rgba(239,68,68,0.12)]'
          : isFuture
          ? 'bg-void-900/90 border-purple-500/40'
          : 'bg-void-900/75 border-gray-800 hover:border-gold-500/40 transition-colors'
      }`}
    >
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-1.5 text-[10px] font-mono">
          <span className="px-2 py-0.5 rounded bg-void-950 border border-gray-800 text-gold-400 font-bold">
            {era ? `${era.roman}: ${war.startDate} – ${war.endDate}` : war.startDate}
          </span>
          <span
            className={`px-2 py-0.5 rounded border font-bold ${
              war.isActive
                ? 'bg-red-500/15 text-red-300 border-red-500/40'
                : isFuture
                ? 'bg-purple-500/15 text-purple-300 border-purple-500/40'
                : 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30'
            }`}
          >
            {war.status}
          </span>
        </div>

        <div>
          <h4 className="font-serif font-black text-lg text-white leading-snug">{war.name}</h4>
          <p className="text-[11px] font-mono text-emerald-400 mt-0.5">{war.conflictType} • {war.duration}</p>
        </div>

        <p className="text-xs text-gray-300 font-sans leading-relaxed line-clamp-3">
          {war.causeAndBackground}
        </p>

        <div className="p-2.5 rounded-xl bg-void-950/90 border border-gray-800 text-[11px] space-y-1">
          <div className="truncate">
            <span className="font-mono text-gray-500 uppercase text-[9.5px]">Location: </span>
            <span className="text-gray-200">{war.locationSummary}</span>
          </div>
          <div className="truncate">
            <span className="font-mono text-red-400 uppercase text-[9.5px]">Casualties: </span>
            <span className="text-red-300">{war.casualtyEstimate}</span>
          </div>
          <div className="truncate">
            <span className="font-mono text-gold-400 uppercase text-[9.5px]">Outcome: </span>
            <span className="text-gold-300 font-semibold">{war.outcome}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-1">
          {(war.categories || []).slice(0, 3).map((cat) => (
            <span key={cat} className="text-[9.5px] font-mono px-1.5 py-0.5 rounded bg-void-950 border border-gray-800 text-gray-300">
              {cat}
            </span>
          ))}
        </div>
      </div>

      <div className="pt-3 border-t border-gray-800 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
        <button
          type="button"
          onClick={() => onInspectModal(war.id)}
          className="text-gray-300 hover:text-gold-300 cursor-pointer underline decoration-dotted"
        >
          Quick Preview
        </button>

        <Link
          to={`/wars/${war.id}`}
          onClick={playClick}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-gold-500 to-amber-600 text-void-950 font-serif font-bold text-[11px] uppercase tracking-wider hover:brightness-110 transition-all"
        >
          Full War Dossier <ExternalLink className="w-3 h-3" />
        </Link>
      </div>
    </div>
  );
}

export function WarMapSection() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState('radar');
  const [radarLayerMode, setRadarLayerMode] = useState('all'); // 'all' | 'active' | 'historical' | 'future'

  const [filterContinent, setFilterContinent] = useState('all');
  const [filterKingdom, setFilterKingdom] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterEra, setFilterEra] = useState('all');
  const [filterDomain, setFilterDomain] = useState('all');
  const [filterOutcome, setFilterOutcome] = useState('All Outcomes');
  const [searchQuery, setSearchQuery] = useState('');

  const [selectedMarkerId, setSelectedMarkerId] = useState(FRONTLINES_DATA[0].id);
  const [hoveredMarker, setHoveredMarker] = useState(null);
  const [activeWarModalId, setActiveWarModalId] = useState(() => searchParams.get('war') || null);

  const { playHover, playClick } = useAudioContext();
  const { effectiveTier } = usePerformance();
  const isLowPerf = effectiveTier === 'low';

  useEffect(() => {
    const paramWar = searchParams.get('war');
    if (paramWar && getWarById(paramWar)) {
      setActiveWarModalId(paramWar);
    }
  }, [searchParams]);

  const openWarModal = (warId) => {
    playClick();
    setActiveWarModalId(warId);
  };

  const closeWarModal = () => {
    setActiveWarModalId(null);
    if (searchParams.get('war')) setSearchParams({}, { replace: true });
  };

  // Unified War Radar markers: Current Active (7) + Past History (21) + Possible Future (3)
  const radarMarkers = useMemo(() => {
    const activeItems = FRONTLINES_DATA.map((f) => ({
      id: f.id,
      warId: f.warId,
      eraId: 'rune',
      isActive: true,
      isFuture: false,
      code: f.code,
      title: f.region,
      subtitle: f.theater,
      date: f.date,
      category: f.category,
      typeLabel: f.type,
      continentId: f.continentId,
      kingdomIds: f.belligerentKingdomIds || [],
      commanderIds: f.commanderIds || [],
      runeIds: f.runeIds || [],
      belligerents: f.belligerents,
      casualties: f.casualtyEstimate,
      importance: f.strategicImportance,
      coords: f.coords,
    }));

    const historicalItems = HISTORICAL_BATTLES_DATA.map((b) => {
      const parentWar = getWarById(b.warId);
      return {
        id: b.id,
        warId: b.warId,
        eraId: b.eraId,
        isActive: false,
        isFuture: false,
        code: null,
        title: b.name,
        subtitle: parentWar?.name || 'Historical Campaign',
        date: b.date,
        category: b.category,
        typeLabel: `${WARFARE_DOMAIN_META[b.category]?.label || b.category} Campaign`,
        continentId: b.continentId,
        kingdomIds: b.kingdomIds || [],
        commanderIds: b.commanderIds || [],
        runeIds: parentWar?.runeIds?.slice(0, 3) || [],
        belligerents: parentWar ? `${(parentWar.winners || [])[0] || 'Faction A'} vs ${(parentWar.losers || [])[0] || 'Faction B'}` : 'Recorded Campaign',
        casualties: b.casualties,
        importance: b.tacticalSummary,
        coords: b.coords,
      };
    });

    const futureItems = FUTURE_BATTLES_DATA.map((f) => {
      const parentWar = getWarById(f.warId);
      return {
        id: f.id,
        warId: f.warId,
        eraId: 'ascension',
        isActive: false,
        isFuture: true,
        code: null,
        title: f.name,
        subtitle: parentWar?.name || 'Prophetic Horizon',
        date: f.date,
        category: f.category,
        typeLabel: 'Prophetic Projection',
        continentId: f.continentId,
        kingdomIds: f.kingdomIds || [],
        commanderIds: f.commanderIds || [],
        runeIds: parentWar?.runeIds?.slice(0, 3) || [],
        belligerents: 'Unwritten Future Convergence',
        casualties: f.casualties,
        importance: f.tacticalSummary,
        coords: f.coords,
      };
    });

    const combined =
      radarLayerMode === 'active'
        ? activeItems
        : radarLayerMode === 'historical'
        ? historicalItems
        : radarLayerMode === 'future'
        ? futureItems
        : [...activeItems, ...historicalItems, ...futureItems];

    return combined.filter((m) => {
      if (filterContinent !== 'all' && m.continentId !== filterContinent) return false;
      if (filterKingdom !== 'all' && !m.kingdomIds.includes(filterKingdom)) return false;
      if (filterEra !== 'all' && m.eraId !== filterEra) return false;
      if (filterDomain !== 'all' && m.category !== filterDomain) return false;
      const parentWar = getWarById(m.warId);
      if (filterCategory !== 'all' && parentWar && !(parentWar.categories || []).includes(filterCategory)) return false;
      if (filterOutcome !== 'All Outcomes' && parentWar && parentWar.outcomeCategory !== filterOutcome) return false;
      return true;
    });
  }, [radarLayerMode, filterContinent, filterKingdom, filterEra, filterDomain, filterCategory, filterOutcome]);

  const selectedMarker = useMemo(() => {
    return radarMarkers.find((m) => m.id === selectedMarkerId) || radarMarkers[0] || null;
  }, [radarMarkers, selectedMarkerId]);

  const handleStepMarker = (dir) => {
    if (!radarMarkers.length) return;
    playClick();
    const curIdx = radarMarkers.findIndex((m) => m.id === selectedMarker?.id);
    const nextIdx = (Math.max(0, curIdx) + dir + radarMarkers.length) % radarMarkers.length;
    setSelectedMarkerId(radarMarkers[nextIdx].id);
  };

  // Filtered Wars across Past History (Era I–III), Current Active (1492 AE), Possible Future (Era IV)
  const filteredWars = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return [...WARS_DATA]
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .filter((w) => {
        if (filterContinent !== 'all' && !w.continentIds.includes(filterContinent)) return false;
        if (filterKingdom !== 'all' && !w.participatingKingdomIds.includes(filterKingdom)) return false;
        if (filterEra !== 'all' && w.eraId !== filterEra) return false;
        if (filterCategory !== 'all' && !(w.categories || []).includes(filterCategory)) return false;
        if (filterOutcome !== 'All Outcomes' && w.outcomeCategory !== filterOutcome) return false;
        if (!q) return true;
        return (
          w.name.toLowerCase().includes(q) ||
          w.conflictType.toLowerCase().includes(q) ||
          w.causeAndBackground.toLowerCase().includes(q) ||
          w.majorConsequences.toLowerCase().includes(q) ||
          (w.treatyOrResolution || '').toLowerCase().includes(q)
        );
      });
  }, [filterContinent, filterKingdom, filterEra, filterCategory, filterOutcome, searchQuery]);

  const currentWarsList = useMemo(() => filteredWars.filter((w) => w.isActive), [filteredWars]);
  const pastWarsList = useMemo(
    () => filteredWars.filter((w) => !w.isActive && w.eraId !== 'ascension'),
    [filteredWars]
  );
  const futureWarsList = useMemo(
    () => filteredWars.filter((w) => w.eraId === 'ascension'),
    [filteredWars]
  );

  // All Engagements (Active + Historical + Future) for Battle Archives tab
  const filteredBattles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const all = [
      ...FRONTLINES_DATA.map((f) => ({
        id: f.id,
        warId: f.warId,
        eraId: 'rune',
        title: f.region,
        date: f.date,
        continentId: f.continentId,
        kingdomIds: f.belligerentKingdomIds,
        category: f.category,
        isActive: true,
        isFuture: false,
        outcome: f.territorialImpact,
        summary: f.strategicImportance,
      })),
      ...HISTORICAL_BATTLES_DATA.map((b) => ({
        id: b.id,
        warId: b.warId,
        eraId: b.eraId,
        title: b.name,
        date: b.date,
        continentId: b.continentId,
        kingdomIds: b.kingdomIds,
        category: b.category,
        isActive: false,
        isFuture: false,
        outcome: b.outcome,
        summary: b.tacticalSummary,
      })),
      ...FUTURE_BATTLES_DATA.map((f) => ({
        id: f.id,
        warId: f.warId,
        eraId: 'ascension',
        title: f.name,
        date: f.date,
        continentId: f.continentId,
        kingdomIds: f.kingdomIds,
        category: f.category,
        isActive: false,
        isFuture: true,
        outcome: f.outcome,
        summary: f.tacticalSummary,
      })),
    ];

    return all.filter((b) => {
      if (filterContinent !== 'all' && b.continentId !== filterContinent) return false;
      if (filterKingdom !== 'all' && !(b.kingdomIds || []).includes(filterKingdom)) return false;
      if (filterEra !== 'all' && b.eraId !== filterEra) return false;
      if (filterDomain !== 'all' && b.category !== filterDomain) return false;
      if (!q) return true;
      return b.title.toLowerCase().includes(q) || b.summary.toLowerCase().includes(q) || b.date.toLowerCase().includes(q);
    });
  }, [filterContinent, filterKingdom, filterEra, filterDomain, searchQuery]);

  const warCommanders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const byId = new Map();
    for (const war of WARS_DATA) {
      if (filterEra !== 'all' && war.eraId !== filterEra) continue;
      if (filterContinent !== 'all' && !war.continentIds.includes(filterContinent)) continue;
      for (const cid of war.commanderIds || []) {
        const ldr = getLeaderById(cid);
        if (!ldr) continue;
        if (!byId.has(cid)) byId.set(cid, { leader: ldr, wars: [] });
        byId.get(cid).wars.push(war);
      }
    }
    return [...byId.values()]
      .filter((entry) => {
        if (!q) return true;
        return (
          entry.leader.name.toLowerCase().includes(q) ||
          (entry.leader.title || '').toLowerCase().includes(q) ||
          entry.wars.some((w) => w.name.toLowerCase().includes(q))
        );
      })
      .sort((a, b) => b.leader.powerLevel - a.leader.powerLevel);
  }, [filterEra, filterContinent, searchQuery]);

  const handleLocateBattleOnRadar = (battleId) => {
    setActiveWarModalId(null);
    if (searchParams.get('war')) setSearchParams({}, { replace: true });
    setRadarLayerMode('all');
    setFilterContinent('all');
    setFilterKingdom('all');
    setFilterEra('all');
    setFilterDomain('all');
    setFilterCategory('all');
    setFilterOutcome('All Outcomes');
    setSelectedMarkerId(battleId);
    setActiveTab('radar');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetFilters = () => {
    playClick();
    setFilterContinent('all');
    setFilterKingdom('all');
    setFilterCategory('all');
    setFilterEra('all');
    setFilterDomain('all');
    setFilterOutcome('All Outcomes');
    setSearchQuery('');
  };

  const selectedMeta = selectedMarker
    ? WARFARE_DOMAIN_META[selectedMarker.category] || WARFARE_DOMAIN_META.siege
    : WARFARE_DOMAIN_META.siege;
  const SelectedIcon = selectedMarker ? DOMAIN_ICONS[selectedMarker.category] || Swords : Swords;

  return (
    <section
      id="wars"
      className="relative py-12 md:py-16 px-4 sm:px-6 lg:px-10 bg-void-950 border-b border-gray-900 overflow-x-clip"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(239,68,68,0.055),transparent_60%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 space-y-8">
        {/* Top Command Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 text-[10.5px] font-mono uppercase tracking-[0.25em] mb-3">
              <Radio className="w-3 h-3 text-red-400" />
              <span>Imperial Military Archive &amp; Live War Radar</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-wide leading-tight">
              THE WARS OF AETHERIA
            </h1>
            <p className="mt-2 text-xs sm:text-sm text-gray-400 font-sans leading-relaxed">
              Complete geopolitical military encyclopedia spanning past historical wars, the active 1492 AE 5th Continental War across all 7 continents, and Era IV prophetic future scenarios ({WARS_DATA.length} total wars).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
            <span className="px-3 py-1.5 rounded-xl bg-void-900 border border-emerald-500/35 text-emerald-300 font-bold">
              {WARS_DATA.filter((w) => !w.isActive && w.eraId !== 'ascension').length} Past Wars
            </span>
            <span className="px-3 py-1.5 rounded-xl bg-void-900 border border-red-500/35 text-red-300 font-bold">
              {FRONTLINES_DATA.length} Active Fronts (1492 AE)
            </span>
            <span className="px-3 py-1.5 rounded-xl bg-void-900 border border-purple-500/35 text-purple-300 font-bold">
              {WARS_DATA.filter((w) => w.eraId === 'ascension').length} Possible Future
            </span>
          </div>
        </div>

        {/* Dedicated War Navigation Tabs */}
        <div className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-void-900/95 border border-gray-800 overflow-x-auto">
          {WAR_SYSTEM_TABS.map((tab) => {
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
                className={`px-3.5 py-2 rounded-xl text-xs font-mono whitespace-nowrap flex items-center gap-1.5 cursor-pointer transition-all ${
                  active
                    ? 'bg-gold-500 text-void-950 font-bold shadow-md'
                    : 'text-gray-300 hover:text-white hover:bg-void-950/70'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Multi-Facet Search & Filter Bar */}
        <div className="p-4 rounded-2xl bg-void-900/90 border border-gray-800 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-2.5">
            <div className="relative lg:col-span-2">
              <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search war, battle, treaty, commander..."
                aria-label="Search wars and battles"
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-void-950 border border-gray-800 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-gold-500"
              />
            </div>

            <AetheriaSelect
              ariaLabel="Filter by continent"
              icon={Globe}
              variant="compact"
              value={filterContinent}
              onChange={setFilterContinent}
              options={[
                { value: 'all', label: 'All 7 Continents' },
                ...CONTINENTS_DATA.map((c) => ({ value: c.id, label: c.name })),
              ]}
            />

            <AetheriaSelect
              ariaLabel="Filter by historical era"
              icon={Clock}
              variant="compact"
              value={filterEra}
              onChange={setFilterEra}
              options={[
                { value: 'all', label: 'All 4 Eras' },
                ...ERAS_DATA.map((e) => ({ value: e.id, label: e.name, badge: e.roman })),
              ]}
            />

            <AetheriaSelect
              ariaLabel="Filter by war classification"
              icon={Swords}
              variant="compact"
              searchable
              searchPlaceholder="Filter classification..."
              value={filterCategory}
              onChange={setFilterCategory}
              options={[
                { value: 'all', label: 'All 13 War Types' },
                ...WAR_CLASSIFICATIONS.map((c) => ({ value: c, label: c })),
              ]}
            />

            <AetheriaSelect
              ariaLabel="Filter by kingdom"
              icon={Crown}
              variant="compact"
              searchable
              searchPlaceholder="Search kingdom..."
              value={filterKingdom}
              onChange={setFilterKingdom}
              options={[
                { value: 'all', label: 'All 52 Kingdoms' },
                ...KINGDOMS_DATA.filter((k) => filterContinent === 'all' || k.continentId === filterContinent).map((k) => ({
                  value: k.id,
                  label: k.name,
                  meta: getContinentName(k.continentId),
                })),
              ]}
            />

            <AetheriaSelect
              ariaLabel="Filter by outcome"
              icon={Filter}
              variant="compact"
              value={filterOutcome}
              onChange={setFilterOutcome}
              options={OUTCOME_OPTIONS.map((o) => ({ value: o, label: o }))}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-gray-400">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-gray-500">Domain:</span>
              {['all', 'siege', 'land', 'aerial', 'naval', 'covert'].map((dom) => (
                <button
                  key={dom}
                  type="button"
                  onClick={() => {
                    playClick();
                    setFilterDomain(dom);
                  }}
                  className={`px-2 py-0.5 rounded border text-[10px] uppercase cursor-pointer transition-colors ${
                    filterDomain === dom
                      ? 'bg-gold-500 text-void-950 border-gold-400 font-bold'
                      : 'bg-void-950 border-gray-800 text-gray-300 hover:border-gray-600'
                  }`}
                >
                  {dom === 'all' ? 'All Domains' : WARFARE_DOMAIN_META[dom]?.label || dom}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={resetFilters}
              className="text-gold-400 hover:underline cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        </div>

        {/* ===================================================================== */}
        {/* TAB 1: WAR RADAR + COMPLETE WARS SHOWCASE DIRECTLY BELOW ON PAGE       */}
        {/* ===================================================================== */}
        {activeTab === 'radar' && (
          <div className="space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              <div className="lg:col-span-8">
                <WarRadarMap
                  markers={radarMarkers}
                  selectedMarker={selectedMarker}
                  hoveredMarker={hoveredMarker}
                  onSelectMarker={(m) => setSelectedMarkerId(m.id)}
                  onHoverMarker={setHoveredMarker}
                  onStepMarker={handleStepMarker}
                  radarLayerMode={radarLayerMode}
                  setRadarLayerMode={setRadarLayerMode}
                  selectedContinentFilter={filterContinent}
                  isLowPerf={isLowPerf}
                  playHover={playHover}
                  playClick={playClick}
                />
              </div>

              {/* Right Live Briefing Card */}
              <div className="lg:col-span-4 flex flex-col">
                <div className="flex-1 rounded-2xl bg-void-900 border border-red-500/30 p-5 flex flex-col justify-between space-y-4">
                  {selectedMarker ? (
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={selectedMarker.id}
                        initial={isLowPerf ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={isLowPerf ? undefined : { opacity: 0, y: -6 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-3.5"
                      >
                        <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-gray-800">
                          <span className="text-[10px] font-mono uppercase font-bold text-red-400 flex items-center gap-1.5">
                            <ShieldAlert className="w-3.5 h-3.5" />
                            {selectedMarker.isActive
                              ? 'Live 1492 AE Briefing'
                              : selectedMarker.isFuture
                              ? 'Era IV Future Forecast'
                              : 'Historical Engagement'}
                          </span>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-void-950 border border-gray-800 text-gold-300 font-bold">
                            {selectedMarker.code || selectedMarker.date}
                          </span>
                        </div>

                        <div>
                          <span className="text-[11px] font-mono text-emerald-400 flex items-center gap-1">
                            <MapPin className="w-3 h-3 shrink-0" />
                            {getContinentName(selectedMarker.continentId)} • {selectedMarker.subtitle}
                          </span>
                          <h2 className="font-serif text-xl font-extrabold text-white mt-0.5 leading-snug">
                            {selectedMarker.title}
                          </h2>
                          <div className="flex flex-wrap items-center gap-2 mt-2">
                            <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg text-[10.5px] font-mono font-bold border ${selectedMeta.badgeClass}`}>
                              <SelectedIcon className="w-3 h-3" /> {selectedMarker.typeLabel}
                            </span>
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-void-950 border border-gray-800 text-gray-300">
                              {selectedMarker.date}
                            </span>
                          </div>
                        </div>

                        <div className="space-y-2 text-xs">
                          <div className="p-3 rounded-xl bg-void-950 border border-gray-800">
                            <span className="text-[9.5px] font-mono uppercase text-gray-500 block mb-0.5">Belligerents</span>
                            <p className="text-gray-200 font-semibold">{selectedMarker.belligerents}</p>
                          </div>
                          <div className="p-3 rounded-xl bg-void-950 border border-red-500/25 border-l-2 border-l-red-500">
                            <span className="text-[9.5px] font-mono uppercase text-red-400 block mb-0.5">Casualties / Stakes</span>
                            <p className="text-red-300 font-semibold">{selectedMarker.casualties}</p>
                          </div>
                          <div className="p-3 rounded-xl bg-void-950 border border-gold-500/25 border-l-2 border-l-gold-500">
                            <span className="text-[9.5px] font-mono uppercase text-gold-400 block mb-0.5">Tactical Summary</span>
                            <p className="text-gray-300 leading-relaxed">{selectedMarker.importance}</p>
                          </div>

                          <div className="flex flex-wrap gap-1 pt-1">
                            {selectedMarker.commanderIds.slice(0, 3).map((cid) => {
                              const c = getLeaderById(cid);
                              return c ? (
                                <Link key={cid} to={`/supremes/${cid}`} className="px-2 py-0.5 rounded bg-void-950 border border-gray-800 hover:border-gold-400 text-[10px] font-mono text-gold-300">
                                  {c.name.split(',')[0]} (Lv {c.powerLevel})
                                </Link>
                              ) : null;
                            })}
                            {selectedMarker.kingdomIds.slice(0, 3).map((kid) => {
                              const k = getKingdomById(kid);
                              return k ? (
                                <Link key={kid} to={`/kingdoms/${kid}`} className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-[10px] font-mono text-emerald-300">
                                  {k.capital.split(',')[0]}
                                </Link>
                              ) : null;
                            })}
                            {selectedMarker.runeIds.slice(0, 2).map((rid) => {
                              const r = getRuneById(rid);
                              return r ? (
                                <Link key={rid} to="/runes" className="px-2 py-0.5 rounded bg-purple-500/10 border border-purple-500/30 text-[10px] font-mono text-purple-300">
                                  {r.glyph} {r.name}
                                </Link>
                              ) : null;
                            })}
                          </div>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  ) : (
                    <div className="text-xs font-mono text-gray-400 p-4 text-center">
                      No engagements match your current Radar filters.
                    </div>
                  )}

                  {selectedMarker?.warId && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => openWarModal(selectedMarker.warId)}
                        className="py-2.5 px-3 rounded-xl bg-void-950 border border-gold-500/40 text-gold-300 font-mono font-bold text-[11px] uppercase cursor-pointer hover:bg-gold-500/10 transition-colors"
                      >
                        Quick Summary
                      </button>
                      <Link
                        to={`/wars/${selectedMarker.warId}`}
                        onClick={playClick}
                        className="py-2.5 px-3 rounded-xl bg-gradient-to-r from-gold-500 to-amber-600 text-void-950 font-serif font-bold text-[11px] uppercase tracking-wider flex items-center justify-center gap-1 shadow-lg hover:brightness-110 transition-all"
                      >
                        Full War Dossier <ExternalLink className="w-3 h-3" />
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* COMPLETE CHRONOLOGICAL WARS LEDGER VISIBLE DIRECTLY ON /wars */}
            <div className="space-y-10 pt-6 border-t border-gray-900">
              {/* SECTION I: CURRENT ACTIVE WARS */}
              {currentWarsList.length > 0 && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-mono text-red-400 uppercase tracking-[0.25em] font-bold flex items-center gap-1.5">
                        <Radio className="w-3.5 h-3.5" /> Era III • Present Theater (1492 AE)
                      </span>
                      <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-white mt-0.5">
                        I. Current Active Wars ({currentWarsList.length})
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        playClick();
                        setActiveTab('active');
                      }}
                      className="text-xs font-mono text-red-300 hover:underline cursor-pointer"
                    >
                      Inspect All 7 Active Frontlines →
                    </button>
                  </div>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                    {currentWarsList.map((war) => (
                      <WarSummaryCard key={war.id} war={war} onInspectModal={openWarModal} />
                    ))}
                  </div>
                </div>
              )}

              {/* SECTION II: PAST HISTORICAL WARS */}
              {pastWarsList.length > 0 && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-mono text-emerald-400 uppercase tracking-[0.25em] font-bold flex items-center gap-1.5">
                        <History className="w-3.5 h-3.5" /> Eras I–III • Pre-Genesis to 1489 AE
                      </span>
                      <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-white mt-0.5">
                        II. Past Historical Wars ({pastWarsList.length} Documented Conflicts)
                      </h2>
                    </div>
                    <Link to="/timeline" className="text-xs font-mono text-gold-400 hover:underline">
                      Cross-Check 4-Era Timeline →
                    </Link>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {pastWarsList.map((war) => (
                      <WarSummaryCard key={war.id} war={war} onInspectModal={openWarModal} />
                    ))}
                  </div>
                </div>
              )}

              {/* SECTION III: POSSIBLE FUTURE / PROPHETIC WARS */}
              {futureWarsList.length > 0 && (
                <div className="space-y-4">
                  <div>
                    <span className="text-[11px] font-mono text-purple-400 uppercase tracking-[0.25em] font-bold flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" /> Era IV • Unwritten Horizon Projections
                    </span>
                    <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-white mt-0.5">
                      III. Possible Future Wars &amp; Prophetic Scenarios ({futureWarsList.length})
                    </h2>
                    <p className="text-xs text-gray-400 font-sans mt-1">
                      Forecast divergences derived from 1492 AE Void Gate telemetry, dormant guardian seals, and the Trial of Ouroboros. Flagged distinctly from concluded canon history.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {futureWarsList.map((war) => (
                      <WarSummaryCard key={war.id} war={war} onInspectModal={openWarModal} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ===================================================================== */}
        {/* TAB 2: CURRENT ACTIVE WARS & ALL 7 LIVE THEATER FRONTS                */}
        {/* ===================================================================== */}
        {activeTab === 'active' && (
          <div className="space-y-6">
            {currentWarsList.map((activeWar) => (
              <WarSummaryCard key={activeWar.id} war={activeWar} onInspectModal={openWarModal} />
            ))}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {FRONTLINES_DATA.map((front) => {
                const meta = WARFARE_DOMAIN_META[front.category] || WARFARE_DOMAIN_META.siege;
                const Icon = DOMAIN_ICONS[front.category] || Swords;
                return (
                  <div key={front.id} className="p-5 rounded-2xl bg-void-900 border border-gray-800 space-y-3 flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-[10px] font-mono">
                        <span className="text-gold-400 font-bold">{front.code} • {getContinentName(front.continentId)}</span>
                        <span className={`px-2 py-0.5 rounded border font-bold ${meta.badgeClass}`}>
                          <Icon className="w-3 h-3 inline mr-1" />{meta.label}
                        </span>
                      </div>
                      <h3 className="font-serif font-bold text-lg text-white">{front.region}</h3>
                      <p className="text-xs text-gray-300 font-sans">{front.belligerents}</p>
                      <p className="text-[11px] text-red-300 font-mono">Casualties: {front.casualtyEstimate}</p>
                      <p className="text-xs text-gray-400 font-sans">{front.strategicImportance}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleLocateBattleOnRadar(front.id)}
                      className="text-left text-xs font-mono text-emerald-400 hover:underline cursor-pointer pt-2 border-t border-gray-800"
                    >
                      Pinpoint on War Radar →
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ===================================================================== */}
        {/* TAB 3: PAST HISTORICAL WARS                                           */}
        {/* ===================================================================== */}
        {activeTab === 'past' && (
          <div className="space-y-4">
            <div className="text-xs font-mono text-gray-400">
              Showing <strong className="text-emerald-400">{pastWarsList.length}</strong> Historical Wars across Eras I–III
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {pastWarsList.map((war) => (
                <WarSummaryCard key={war.id} war={war} onInspectModal={openWarModal} />
              ))}
            </div>
          </div>
        )}

        {/* ===================================================================== */}
        {/* TAB 4: POSSIBLE FUTURE WARS                                           */}
        {/* ===================================================================== */}
        {activeTab === 'future' && (
          <div className="space-y-4">
            <div className="text-xs font-mono text-purple-300">
              Showing <strong className="text-gold-400">{futureWarsList.length}</strong> Era IV Prophetic War Scenarios
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {futureWarsList.map((war) => (
                <WarSummaryCard key={war.id} war={war} onInspectModal={openWarModal} />
              ))}
            </div>
          </div>
        )}

        {/* ===================================================================== */}
        {/* TAB 5: BATTLE ARCHIVES (31 ACTIVE + HISTORICAL + FUTURE ENGAGEMENTS)  */}
        {/* ===================================================================== */}
        {activeTab === 'battles' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredBattles.map((bat) => {
              const parentWar = getWarById(bat.warId);
              const meta = WARFARE_DOMAIN_META[bat.category] || WARFARE_DOMAIN_META.siege;
              return (
                <div key={bat.id} className="p-5 rounded-2xl bg-void-900 border border-gray-800 space-y-3 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 text-[10px] font-mono">
                      <span className={bat.isActive ? 'text-red-400 font-bold' : bat.isFuture ? 'text-purple-300 font-bold' : 'text-gold-400 font-bold'}>
                        {bat.date}
                      </span>
                      <span className={`px-2 py-0.5 rounded border font-bold ${meta.badgeClass}`}>
                        {meta.label}
                      </span>
                    </div>
                    <h3 className="font-serif font-bold text-base text-white">{bat.title}</h3>
                    <p className="text-[11px] font-mono text-emerald-400">{getContinentName(bat.continentId)} • {parentWar?.name}</p>
                    <p className="text-xs text-gray-300 font-sans">{bat.summary}</p>
                    <p className="text-[11px] text-gray-400 font-sans">
                      <strong>Outcome:</strong> {bat.outcome}
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-gray-800 text-[11px] font-mono">
                    <button
                      type="button"
                      onClick={() => handleLocateBattleOnRadar(bat.id)}
                      className="text-emerald-400 hover:underline cursor-pointer"
                    >
                      Locate on Radar →
                    </button>
                    {parentWar && (
                      <Link to={`/wars/${parentWar.id}`} onClick={playClick} className="text-gold-400 hover:underline">
                        Full War Dossier →
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* ===================================================================== */}
        {/* TAB 6: MILITARY COMMANDERS                                            */}
        {/* ===================================================================== */}
        {activeTab === 'commanders' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {warCommanders.map(({ leader, wars }) => (
              <div key={leader.id} className="p-5 rounded-2xl bg-void-900 border border-gray-800 space-y-3 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[10px] font-mono">
                    <span className="text-gold-400 font-bold">Lv {leader.powerLevel} / 999</span>
                    <span className="px-2 py-0.5 rounded bg-void-950 border border-gray-800 text-emerald-300">{leader.existenceStatus}</span>
                  </div>
                  <h3 className="font-serif font-bold text-lg text-white">{leader.name}</h3>
                  <p className="text-[11px] font-mono text-gray-400">{leader.title} • {getContinentName(leader.continentId)}</p>
                  <div className="space-y-1 pt-1">
                    <span className="text-[10px] font-mono uppercase text-gray-500 block">Recorded Campaigns ({wars.length})</span>
                    {wars.map((w) => (
                      <Link key={w.id} to={`/wars/${w.id}`} onClick={playClick} className="block text-[11px] font-sans text-gold-300 hover:underline">
                        • {w.name} ({w.startDate})
                      </Link>
                    ))}
                  </div>
                </div>
                <Link
                  to={`/supremes/${leader.id}`}
                  onClick={playClick}
                  className="text-xs font-mono text-emerald-400 hover:underline pt-2 border-t border-gray-800 block"
                >
                  Open Character Dossier →
                </Link>
              </div>
            ))}
          </div>
        )}

        {/* ===================================================================== */}
        {/* TAB 7: TREATIES & HISTORICAL CONSEQUENCES                             */}
        {/* ===================================================================== */}
        {activeTab === 'treaties' && (
          <div className="space-y-3">
            {filteredWars.map((war) => {
              const era = ERAS_DATA.find((e) => e.id === war.eraId);
              return (
                <div key={war.id} className="p-5 rounded-2xl bg-void-900 border border-gray-800 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                  <div className="lg:col-span-4 space-y-1">
                    <span className="text-[10px] font-mono text-gold-400 font-bold">
                      {era?.roman} • {war.startDate} – {war.endDate}
                    </span>
                    <h3 className="font-serif font-bold text-base text-white">{war.name}</h3>
                    <p className="text-[11px] font-mono text-emerald-400">{war.outcome}</p>
                  </div>
                  <div className="lg:col-span-6 space-y-1 text-xs font-sans">
                    <p className="text-gray-200">
                      <strong className="text-sky-400 font-mono text-[10px] uppercase mr-1">Treaty / Settlement:</strong>
                      {war.treatyOrResolution}
                    </p>
                    <p className="text-gray-400">
                      <strong className="text-amber-400 font-mono text-[10px] uppercase mr-1">Consequences:</strong>
                      {war.majorConsequences}
                    </p>
                  </div>
                  <div className="lg:col-span-2 flex lg:justify-end">
                    <Link
                      to={`/wars/${war.id}`}
                      onClick={playClick}
                      className="px-3 py-2 rounded-xl bg-void-950 border border-gold-500/40 text-xs font-mono text-gold-300 hover:bg-gold-500 hover:text-void-950 transition-colors"
                    >
                      Full Dossier →
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Optional Quick Modal Preview */}
      {activeWarModalId && (
        <WarDossierModal
          warId={activeWarModalId}
          onClose={closeWarModal}
          onLocateBattleOnRadar={handleLocateBattleOnRadar}
        />
      )}
    </section>
  );
}
