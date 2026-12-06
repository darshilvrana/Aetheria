import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  KINGDOMS_DATA, 
  getStrongestKnownLeaders, 
  getHiddenExistences,
  getAllPublicLeadersSortedByPower 
} from '../../data/worldData.js';
import {
  getPowerClassification,
  POWER_CLASSIFICATION_THRESHOLDS,
  POWER_TIER_GROUPS,
  EXISTENCE_STATUSES,
  getExistenceStatusMeta
} from '../../data/powerSystem.js';
import {
  KINGDOM_LEGENDARY_ROSTERS,
  HISTORICAL_EXISTENCE_RECORDS,
  getGlobalLeaderRankMap,
  getAllIndexedIndividuals,
  getRosterCoverageSummary,
  compareCombatEntities
} from '../../data/legendaryRosters.js';
import { getContinentName } from '../../data/continents.js';
import { useAudioContext } from '../../context/AudioContext.jsx';
import { 
  Volume2, 
  X, 
  Star, 
  Lock, 
  Unlock, 
  Eye, 
  AlertTriangle, 
  Crown, 
  Search, 
  Zap,
  ExternalLink,
  ShieldCheck,
  Flame,
  Sun,
  Moon,
  Mountain,
  Wind,
  Sparkles,
  Swords,
  Activity,
  Scale,
  Users,
  Layers,
  BookOpen,
  ArrowUpDown
} from 'lucide-react';
import { AetheriaSelect } from './AetheriaSelect.jsx';
import { CharacterIcon } from './CharacterVisual.jsx';

// Continental Theme Palettes & Icons for the 7 Apex Leaders
const CONTINENT_LEADER_THEMES = {
  aethelheim: {
    color: '#FDE047',
    border: 'border-yellow-400/50 hover:border-yellow-300',
    shadow: 'shadow-[0_0_30px_rgba(250,204,21,0.25)]',
    bgGradient: 'from-amber-500/25 via-yellow-600/10 to-void-950',
    icon: Crown,
    tag: 'Celestial Apex'
  },
  ashenfell: {
    color: '#EF4444',
    border: 'border-red-500/50 hover:border-red-400',
    shadow: 'shadow-[0_0_30px_rgba(239,68,68,0.25)]',
    bgGradient: 'from-red-600/25 via-rose-900/10 to-void-950',
    icon: Flame,
    tag: 'Volcanic Forge'
  },
  solaria: {
    color: '#F59E0B',
    border: 'border-amber-500/50 hover:border-amber-400',
    shadow: 'shadow-[0_0_30px_rgba(245,158,11,0.25)]',
    bgGradient: 'from-amber-600/25 via-yellow-700/10 to-void-950',
    icon: Sun,
    tag: 'Solar Crown'
  },
  umbralis: {
    color: '#C084FC',
    border: 'border-purple-500/50 hover:border-purple-400',
    shadow: 'shadow-[0_0_30px_rgba(192,132,252,0.25)]',
    bgGradient: 'from-purple-600/25 via-indigo-950/15 to-void-950',
    icon: Moon,
    tag: 'Abyssal Veil'
  },
  kaelros: {
    color: '#38BDF8',
    border: 'border-sky-500/50 hover:border-sky-400',
    shadow: 'shadow-[0_0_30px_rgba(56,189,248,0.25)]',
    bgGradient: 'from-sky-500/25 via-cyan-950/15 to-void-950',
    icon: Mountain,
    tag: 'Glacial Throne'
  },
  nadirah: {
    color: '#00FF9D',
    border: 'border-teal-500/50 hover:border-teal-400',
    shadow: 'shadow-[0_0_30px_rgba(0,255,157,0.25)]',
    bgGradient: 'from-teal-500/25 via-emerald-950/15 to-void-950',
    icon: Wind,
    tag: 'Skyfleet Command'
  },
  virendra: {
    color: '#10B981',
    border: 'border-emerald-500/50 hover:border-emerald-400',
    shadow: 'shadow-[0_0_30px_rgba(16,185,129,0.25)]',
    bgGradient: 'from-emerald-600/25 via-green-950/15 to-void-950',
    icon: Sparkles,
    tag: 'World Canopy'
  }
};

const CONTINENT_FILTERS = [
  { id: 'all', label: 'All Continents' },
  { id: 'solaria', label: 'Zarathune' },
  { id: 'kaelros', label: 'Frosthollow' },
  { id: 'virendra', label: 'Thornwyld' },
  { id: 'ashenfell', label: 'Vulkrath' },
  { id: 'nadirah', label: 'Aetherion' },
  { id: 'umbralis', label: 'Noxmourn' },
  { id: 'aethelheim', label: 'Astraveth' },
];

const TIER_FILTERS = [
  { id: 'all', label: 'All Power Tiers' },
  { id: 'top7', label: 'Top 7 Mortals (Lv 94–100)' },
  { id: 'mortal-apex', label: 'Mortal Apex (Lv 100)' },
  { id: 'legendary', label: 'Legendary Mortal (Lv 90–99)' },
  { id: '80-89', label: 'Upper Sovereign (Lv 80–89)' },
  { id: '65-79', label: 'Sovereign-Class (Lv 65–79)' },
  { id: 'emperor', label: 'Emperor-Tier (101–249)' },
  { id: 'saint', label: 'Saint-Tier (250–449)' },
  { id: 'demigod', label: 'Demigod-Tier (450–699)' },
  { id: 'god', label: 'God-Tier (700–899)' },
  { id: 'primordial', label: 'Primordial-Tier (900–998)' },
  { id: 'absolute-apex', label: 'Absolute Apex (Lv 999)' },
];

const SORT_OPTIONS = [
  { id: 'power-desc', label: 'Sort: Highest Power Level' },
  { id: 'power-asc', label: 'Sort: Lowest Power Level' },
  { id: 'significance-desc', label: 'Sort: Historical Significance' },
  { id: 'kingdom-asc', label: 'Sort: Kingdom' },
  { id: 'continent-asc', label: 'Sort: Continent' },
  { id: 'status-asc', label: 'Sort: Existence Status' },
];

const RANK_FILTERS = [
  { id: 'all', label: 'All Ranks' },
  { id: 'top10', label: 'Monarch Top 1–10' },
  { id: '11-25', label: 'Monarch Rank 11–25' },
  { id: '26-52', label: 'Monarch Rank 26–52' },
  { id: 'transcendent', label: 'Transcendent Legends (> Lv 100)' },
  { id: 'reassigned', label: 'Lore-Reassigned Monarchs' },
];

const NON_MORTAL_TIER_IDS = ['emperor', 'saint', 'demigod', 'god', 'primordial', 'absolute-apex'];
const NON_ALIVE_STATUSES = ['Dormant', 'Sealed', 'Resurrecting', 'Deceased', 'Extinct', 'Unknown'];

export function SupremesSection() {
  const [selectedContinentFilter, setSelectedContinentFilter] = useState('all');
  const [selectedKingdomFilter, setSelectedKingdomFilter] = useState('all');
  const [selectedTierFilter, setSelectedTierFilter] = useState('all');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState('all');
  const [selectedRankFilter, setSelectedRankFilter] = useState('all');
  const [selectedSortBy, setSelectedSortBy] = useState('power-desc');
  const [includeTranscendents, setIncludeTranscendents] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeDirectoryTab, setActiveDirectoryTab] = useState('leaderboard');
  const [selectedRosterKingdomId, setSelectedRosterKingdomId] = useState('k-aeth-1');
  const [compareIdA, setCompareIdA] = useState('ldr-aeth-1');
  const [compareIdB, setCompareIdB] = useState('ldr-sol-2');
  const [compareIncludeHidden, setCompareIncludeHidden] = useState(false);
  const [activeModalLeader, setActiveModalLeader] = useState(null);
  const [showHiddenExistences, setShowHiddenExistences] = useState(false);
  const [unlockedHiddenIds, setUnlockedHiddenIds] = useState({});
  const { playHover, playClick, playThunder } = useAudioContext();

  const strongest7 = useMemo(() => getStrongestKnownLeaders(), []);
  const hiddenExistences = useMemo(() => getHiddenExistences(), []);
  const allPublicLeaders = useMemo(() => getAllPublicLeadersSortedByPower(), []);
  const globalRankMap = useMemo(() => getGlobalLeaderRankMap(), []);
  const indexedIndividuals = useMemo(() => getAllIndexedIndividuals(), []);
  const coverageSummary = useMemo(() => getRosterCoverageSummary(), []);

  const comparableIndividuals = useMemo(() => {
    const base = compareIncludeHidden
      ? indexedIndividuals
      : indexedIndividuals.filter((e) => !e.isHiddenExistence);
    return [...base].sort((a, b) => b.powerLevel - a.powerLevel);
  }, [indexedIndividuals, compareIncludeHidden]);

  const comparisonResult = useMemo(
    () => compareCombatEntities(compareIdA, compareIdB),
    [compareIdA, compareIdB]
  );

  // Base pool per directory tab so continent counts & sorting remain completely honest
  const baseDirectoryPool = useMemo(() => {
    if (activeDirectoryTab === 'transcendents') {
      return indexedIndividuals.filter((l) => l.isHiddenExistence);
    }
    const needsHidden =
      includeTranscendents ||
      NON_MORTAL_TIER_IDS.includes(selectedTierFilter) ||
      selectedRankFilter === 'transcendent' ||
      NON_ALIVE_STATUSES.includes(selectedStatusFilter);

    return needsHidden
      ? indexedIndividuals
      : indexedIndividuals.filter((l) => !l.isHiddenExistence);
  }, [
    indexedIndividuals,
    activeDirectoryTab,
    includeTranscendents,
    selectedTierFilter,
    selectedRankFilter,
    selectedStatusFilter,
  ]);

  const dynamicContinentFilters = useMemo(() => {
    const pool =
      activeDirectoryTab === 'rosters' ? KINGDOM_LEGENDARY_ROSTERS : baseDirectoryPool;
    return CONTINENT_FILTERS.map((cf) => {
      const count =
        cf.id === 'all' ? pool.length : pool.filter((item) => item.continentId === cf.id).length;
      return {
        ...cf,
        count,
        label: `${cf.label} (${count})`,
      };
    });
  }, [activeDirectoryTab, baseDirectoryPool]);

  const visibleTierFilters = useMemo(() => {
    if (activeDirectoryTab === 'transcendents') {
      return TIER_FILTERS.filter(
        (tf) => tf.id === 'all' || NON_MORTAL_TIER_IDS.includes(tf.id)
      );
    }
    return TIER_FILTERS;
  }, [activeDirectoryTab]);

  // Memoized multi-dimensional filter & sort across monarchs and/or transcendents
  const filteredLeaders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const filtered = baseDirectoryPool.filter((leader) => {
      const matchesContinent =
        selectedContinentFilter === 'all' ||
        leader.continentId === selectedContinentFilter ||
        leader.nativeContinentId === selectedContinentFilter ||
        (leader.travelledContinentIds || []).includes(selectedContinentFilter);
      const matchesKingdom =
        selectedKingdomFilter === 'all' || leader.kingdomId === selectedKingdomFilter;
      const matchesStatus =
        selectedStatusFilter === 'all' || leader.existenceStatus === selectedStatusFilter;

      let matchesTier = true;
      if (selectedTierFilter === 'top7') {
        matchesTier = !!leader.isOneOfSevenStrongest;
      } else if (selectedTierFilter === 'mortal-apex') {
        matchesTier = leader.powerLevel === 100;
      } else if (selectedTierFilter === 'legendary') {
        matchesTier = leader.powerLevel >= 90 && leader.powerLevel <= 99;
      } else if (selectedTierFilter === '80-89') {
        matchesTier = leader.powerLevel >= 80 && leader.powerLevel <= 89;
      } else if (selectedTierFilter === '65-79') {
        matchesTier = leader.powerLevel >= 65 && leader.powerLevel <= 79;
      } else if (selectedTierFilter === 'emperor') {
        matchesTier = leader.powerLevel >= 101 && leader.powerLevel <= 249;
      } else if (selectedTierFilter === 'saint') {
        matchesTier = leader.powerLevel >= 250 && leader.powerLevel <= 449;
      } else if (selectedTierFilter === 'demigod') {
        matchesTier = leader.powerLevel >= 450 && leader.powerLevel <= 699;
      } else if (selectedTierFilter === 'god') {
        matchesTier = leader.powerLevel >= 700 && leader.powerLevel <= 899;
      } else if (selectedTierFilter === 'primordial') {
        matchesTier = leader.powerLevel >= 900 && leader.powerLevel <= 998;
      } else if (selectedTierFilter === 'absolute-apex') {
        matchesTier = leader.powerLevel === 999;
      }

      let matchesRank = true;
      if (selectedRankFilter === 'top10') {
        matchesRank = leader.rankScope === 'monarch' && leader.ordinalPosition <= 10;
      } else if (selectedRankFilter === '11-25') {
        matchesRank =
          leader.rankScope === 'monarch' &&
          leader.ordinalPosition >= 11 &&
          leader.ordinalPosition <= 25;
      } else if (selectedRankFilter === '26-52') {
        matchesRank = leader.rankScope === 'monarch' && leader.ordinalPosition >= 26;
      } else if (selectedRankFilter === 'transcendent') {
        matchesRank = !!leader.isHiddenExistence;
      } else if (selectedRankFilter === 'reassigned') {
        matchesRank =
          typeof leader.powerRationale === 'string' &&
          (leader.powerRationale.startsWith('Refined') ||
            leader.powerRationale.startsWith('Reassigned'));
      }

      const contName = getContinentName(leader.continentId).toLowerCase();
      const nativeContName = (leader.nativeContinentName || '').toLowerCase();
      const kName = leader.kingdom?.name?.toLowerCase() || '';
      const species = (leader.species || '').toLowerCase();
      const affinity = (leader.elementalAffinity || '').toLowerCase();
      const faction = (leader.ancientFaction || '').toLowerCase();
      const statusStr = (leader.existenceStatus || '').toLowerCase();
      const clsStr = (leader.powerInfo?.classification || '').toLowerCase();
      const lvStr = String(leader.powerLevel);

      const matchesSearch =
        !q ||
        leader.name.toLowerCase().includes(q) ||
        leader.title.toLowerCase().includes(q) ||
        contName.includes(q) ||
        nativeContName.includes(q) ||
        kName.includes(q) ||
        species.includes(q) ||
        affinity.includes(q) ||
        faction.includes(q) ||
        statusStr.includes(q) ||
        clsStr.includes(q) ||
        lvStr === q ||
        `lv ${lvStr}`.includes(q) ||
        leader.weapon.toLowerCase().includes(q) ||
        leader.abilities.some((a) => a.toLowerCase().includes(q)) ||
        (leader.secondaryAbilities || []).some((a) => a.toLowerCase().includes(q));

      return (
        matchesContinent &&
        matchesKingdom &&
        matchesStatus &&
        matchesTier &&
        matchesRank &&
        matchesSearch
      );
    });

    return [...filtered].sort((a, b) => {
      if (selectedSortBy === 'power-asc') {
        return a.powerLevel - b.powerLevel || a.name.localeCompare(b.name);
      }
      if (selectedSortBy === 'significance-desc') {
        return (
          (b.significanceScore || 0) - (a.significanceScore || 0) || b.powerLevel - a.powerLevel
        );
      }
      if (selectedSortBy === 'kingdom-asc') {
        const kA = a.kingdom?.name || a.ancientFaction || a.governmentAffiliation || 'zzz';
        const kB = b.kingdom?.name || b.ancientFaction || b.governmentAffiliation || 'zzz';
        return kA.localeCompare(kB) || b.powerLevel - a.powerLevel;
      }
      if (selectedSortBy === 'continent-asc') {
        return (
          a.continentName.localeCompare(b.continentName) || b.powerLevel - a.powerLevel
        );
      }
      if (selectedSortBy === 'status-asc') {
        return (
          (a.existenceStatus || '').localeCompare(b.existenceStatus || '') ||
          b.powerLevel - a.powerLevel
        );
      }
      // Default: highest power level
      if (b.powerLevel !== a.powerLevel) return b.powerLevel - a.powerLevel;
      return (b.significanceScore || 0) - (a.significanceScore || 0) || a.ordinalPosition - b.ordinalPosition;
    });
  }, [
    baseDirectoryPool,
    selectedContinentFilter,
    selectedKingdomFilter,
    selectedStatusFilter,
    selectedTierFilter,
    selectedRankFilter,
    selectedSortBy,
    searchQuery,
  ]);

  const filteredRosters = useMemo(() => {
    const q = searchQuery.toLowerCase();
    return KINGDOM_LEGENDARY_ROSTERS.filter((roster) => {
      const matchesCont =
        selectedContinentFilter === 'all' || roster.continentId === selectedContinentFilter;
      const matchesK =
        selectedKingdomFilter === 'all' || roster.kingdomId === selectedKingdomFilter;
      const matchesStatus =
        selectedStatusFilter === 'all' ||
        roster.monarchStatus === selectedStatusFilter ||
        roster.slots.some((s) => s.isEstablished && s.existenceStatus === selectedStatusFilter);
      const matchesQ =
        !q ||
        roster.kingdomName.toLowerCase().includes(q) ||
        (roster.monarch?.name?.toLowerCase() || '').includes(q) ||
        roster.continentName.toLowerCase().includes(q) ||
        roster.slots.some((s) => s.entity?.name?.toLowerCase().includes(q));
      return matchesCont && matchesK && matchesStatus && matchesQ;
    });
  }, [selectedContinentFilter, selectedKingdomFilter, selectedStatusFilter, searchQuery]);

  const activeRoster = useMemo(() => {
    return (
      filteredRosters.find((r) => r.kingdomId === selectedRosterKingdomId) ||
      filteredRosters[0] ||
      KINGDOM_LEGENDARY_ROSTERS[0]
    );
  }, [filteredRosters, selectedRosterKingdomId]);

  const handleUnlockHidden = (id) => {
    playThunder();
    playClick();
    setUnlockedHiddenIds((prev) => ({ ...prev, [id]: true }));
  };

  const continentFilters = CONTINENT_FILTERS;
  const tierFilters = TIER_FILTERS;

  return (
    <section id="supremes" className="relative py-24 px-4 md:px-12 bg-void-950 border-b border-gray-900">
      {/* Anchor for leaders */}
      <span id="leaders" className="absolute -top-24" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-void-900 border border-emerald-500/30 text-emerald-400 text-xs font-mono uppercase tracking-[0.25em] mb-3 shadow-md">
            <Sparkles className="w-3.5 h-3.5 text-gold-400" />
            <span>CANONICAL POWER LEVEL ARCHITECTURE • SCALE 0–999</span>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl font-black text-white tracking-tight">
            WORLD LEADERS & POWER HIERARCHY
          </h2>
          <p className="mt-4 text-sm md:text-base text-gray-300 font-sans leading-relaxed">
            Every sovereign kingdom is ruled by a primary leader (min Level 65). Levels 0–100 encompass the complete Mortal Realm, capped strictly at Level 100 (Mortal Apex). Beyond Level 100, non-mortal existences ascend through Emperor-Tier, Saint-Tier, Demigod-Tier, God-Tier, Primordial-Tier, and the theoretical Level 999 Absolute Apex.
          </p>
        </div>

        {/* 1. CANONICAL WORLD POWER LAWS (Comprehensive 0–999 Hierarchy & Dual-Scale Separation) */}
        <div className="mb-14 p-5 sm:p-7 rounded-3xl bg-void-900/85 border border-gold-500/25 shadow-[0_0_40px_rgba(0,0,0,0.85)] backdrop-blur-xl relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold-500 to-transparent opacity-60" />

          {/* Header Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-5">
            <div className="flex items-center gap-2.5 text-xs font-mono text-gold-400 uppercase tracking-widest">
              <Zap className="w-4 h-4 text-emerald-400 animate-pulse shrink-0" />
              <span className="font-bold text-sm sm:text-base">Canonical World Power Laws (Lv 0–999)</span>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono uppercase tracking-wider">
              <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
                Mortal Ceiling: Lv 100
              </span>
              <span className="px-2.5 py-1 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/30">
                Non-Mortal: Lv 101–999
              </span>
              <span className="px-2.5 py-1 rounded-full bg-gold-500/10 text-gold-300 border border-gold-500/30">
                13 Tiers
              </span>
            </div>
          </div>

          {/* Combat Power vs Command Rank Clarification Banner */}
          <div className="mb-6 p-3.5 sm:p-4 rounded-2xl bg-void-950/90 border border-emerald-500/25 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <p className="text-xs text-gray-300 font-sans leading-relaxed">
                <strong className="text-emerald-300 font-mono uppercase tracking-wide text-[11px] mr-1.5">
                  Combat Level (0–999) ≠ Command Rank (Recruit → God):
                </strong>
                Combat Power measures innate biological or supernatural lethality. Player Command Rank is earned strictly via XP to unlock military privileges. Likewise, <strong className="text-purple-300">Emperor-Tier (Lv 101–249)</strong> is a non-mortal power classification, completely separate from the political sovereign title of <strong className="text-gold-300">Emperor</strong>.
              </p>
            </div>
          </div>

          {/* Two-Column Realm Matrix: Mortal Realm (0-100) vs Non-Mortal Transcendent Scale (101-999) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-5">
            {/* Mortal Realm Column */}
            <div className="lg:col-span-6 p-4 sm:p-5 rounded-2xl bg-void-950/90 border border-emerald-500/25 flex flex-col">
              <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-gray-800/80">
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                    Mortal Realm • Lv 0–100
                  </span>
                  <h4 className="font-serif font-black text-base text-white mt-1.5">
                    Complete Mortal Progression (7 Tiers)
                  </h4>
                </div>
                <Crown className="w-5 h-5 text-gold-400 shrink-0" />
              </div>

              <div className="space-y-2 flex-1">
                {POWER_CLASSIFICATION_THRESHOLDS.filter((t) => t.isMortal).map((tier) => {
                  const rangeLabel = tier.minLevel === tier.maxLevel ? `Lv ${tier.minLevel}` : `Lv ${tier.minLevel}–${tier.maxLevel}`;
                  const milestoneTag =
                    tier.minLevel === 65 ? 'Min Leader' :
                    tier.minLevel === 90 ? 'Top 7 Realm' :
                    tier.minLevel === 100 ? 'Hard Ceiling' : null;
                  return (
                    <div
                      key={tier.classification}
                      className="p-2.5 sm:p-3 rounded-xl bg-void-900/80 border border-gray-800/90 hover:border-gray-700 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <div className="flex items-start sm:items-center gap-2.5 min-w-0">
                        <span
                          className="w-2.5 h-2.5 rounded-full shrink-0 mt-1 sm:mt-0"
                          style={{ backgroundColor: tier.badgeColor, boxShadow: `0 0 8px ${tier.badgeColor}80` }}
                        />
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="font-serif font-bold text-xs sm:text-sm text-white">
                              {tier.classification}
                            </span>
                            {milestoneTag && (
                              <span
                                className="text-[9px] font-mono font-bold uppercase px-1.5 py-0.5 rounded border"
                                style={{
                                  color: tier.badgeColor,
                                  borderColor: `${tier.badgeColor}50`,
                                  backgroundColor: `${tier.badgeColor}15`
                                }}
                              >
                                {milestoneTag}
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-gray-400 font-sans leading-snug mt-0.5">
                            {tier.destructivePotential}
                          </p>
                        </div>
                      </div>
                      <span
                        className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-lg bg-void-950 border border-gray-800 shrink-0 self-start sm:self-center"
                        style={{ color: tier.badgeColor }}
                      >
                        {rangeLabel}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Non-Mortal Transcendent Scale Column */}
            <div className="lg:col-span-6 p-4 sm:p-5 rounded-2xl bg-void-950/90 border border-purple-500/25 flex flex-col">
              <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-gray-800/80">
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-purple-500/15 text-purple-300 border border-purple-500/30">
                    Non-Mortal Scale • Lv 101–999
                  </span>
                  <h4 className="font-serif font-black text-base text-white mt-1.5">
                    Transcendent &amp; Primordial Tiers (6 Tiers)
                  </h4>
                </div>
                <Eye className="w-5 h-5 text-purple-400 shrink-0" />
              </div>

              <div className="space-y-2 flex-1">
                {POWER_CLASSIFICATION_THRESHOLDS.filter((t) => !t.isMortal).map((tier) => {
                  const rangeLabel = tier.minLevel === tier.maxLevel ? `Lv ${tier.minLevel}` : `Lv ${tier.minLevel}–${tier.maxLevel}`;
                  const group = POWER_TIER_GROUPS[tier.tierGroup] || POWER_TIER_GROUPS.emperor;
                  return (
                    <div
                      key={tier.classification}
                      className="p-2.5 sm:p-3 rounded-xl bg-void-900/80 border transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                      style={{ borderColor: `${tier.badgeColor}35` }}
                    >
                      <div className="flex items-start sm:items-center gap-2.5 min-w-0">
                        <span
                          className="w-2.5 h-2.5 rounded-full shrink-0 mt-1 sm:mt-0"
                          style={{ backgroundColor: tier.badgeColor, boxShadow: `0 0 10px ${tier.badgeColor}` }}
                        />
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="font-serif font-bold text-xs sm:text-sm text-white">
                              {tier.classification}
                            </span>
                            <span className={`text-[9px] font-mono uppercase px-1.5 py-0.5 rounded border ${group.badgeClass}`}>
                              {tier.minLevel === 999 ? 'Theoretical Zenith' : 'Beyond Mortal'}
                            </span>
                          </div>
                          <p className="text-[11px] text-gray-300/90 font-sans leading-snug mt-0.5">
                            {tier.destructivePotential}
                          </p>
                        </div>
                      </div>
                      <span
                        className="text-[11px] font-mono font-black px-2.5 py-1 rounded-lg bg-void-950 border shrink-0 self-start sm:self-center"
                        style={{ color: tier.badgeColor, borderColor: `${tier.badgeColor}45` }}
                      >
                        {rangeLabel}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="mt-3 p-3 rounded-xl bg-void-900/60 border border-gray-800/80 text-[11px] text-gray-400 font-sans leading-relaxed">
                <strong className="text-gray-200">Gap Principle:</strong> Every tier jump represents a decisive gulf in durability, dominion, and destructive scope. Rated threats reflect situational capability, never guaranteed combat outcomes.
              </div>
            </div>
          </div>

          {/* Concise World Scaling Invariants Footer */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-[11px] font-sans">
            <div className="p-3 rounded-xl bg-void-950/80 border border-gray-800/90">
              <span className="font-mono text-[10px] uppercase text-amber-400 font-bold block mb-0.5">Sovereign Floor (Lv 65+)</span>
              <span className="text-gray-300">Primary kingdom leaders hold at least Sovereign-Class Mortal rating (Lv 65–89+).</span>
            </div>
            <div className="p-3 rounded-xl bg-void-950/80 border border-gray-800/90">
              <span className="font-mono text-[10px] uppercase text-gold-400 font-bold block mb-0.5">7 Strongest Champions (Lv 90–100)</span>
              <span className="text-gray-300">All 7 continental mortal apex leaders remain strictly inside Levels 90–100.</span>
            </div>
            <div className="p-3 rounded-xl bg-void-950/80 border border-gray-800/90">
              <span className="font-mono text-[10px] uppercase text-rose-400 font-bold block mb-0.5">Mortal Ceiling (Lv 100)</span>
              <span className="text-gray-300">No ordinary mortal exceeds Level 100; Mortal Apex holds sustained country-scale power.</span>
            </div>
            <div className="p-3 rounded-xl bg-void-950/80 border border-gray-800/90">
              <span className="font-mono text-[10px] uppercase text-amber-200 font-bold block mb-0.5">Theoretical Limit (Lv 999)</span>
              <span className="text-gray-300">Level 999 Absolute Apex represents the ultimate unreached cap of the power hierarchy.</span>
            </div>
          </div>
        </div>

        {/* 2. THE 7 STRONGEST KNOWN LEADERS (MORTAL SUMMIT) */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <div>
              <span className="text-xs font-mono text-gold-400 uppercase tracking-widest block font-bold">
                Mortal Summit
              </span>
              <h3 className="font-serif text-2xl md:text-3xl font-black text-white flex items-center gap-2 mt-0.5">
                <Crown className="w-6 h-6 text-gold-400" /> The 7 Strongest Known Leaders
              </h3>
            </div>
            <span className="text-xs font-mono text-emerald-400 hidden sm:block bg-void-900 px-3 py-1 rounded-full border border-gray-800">
              One Champion per Continent
            </span>
          </div>

          {/* Responsive 7-Card Grid with Complete Formatting & No Ellipsis Truncation */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-4">
            {strongest7.map((leader, idx) => {
              const theme = CONTINENT_LEADER_THEMES[leader.continentId] || CONTINENT_LEADER_THEMES.aethelheim;
              const IconComponent = theme.icon;

              return (
                <motion.div
                  key={leader.id}
                  whileHover={{ y: -6, scale: 1.02 }}
                  transition={{ duration: 0.25 }}
                  onClick={() => {
                    playClick();
                    setActiveModalLeader(leader);
                  }}
                  className={`p-4 sm:p-5 rounded-2xl bg-void-950/90 border ${theme.border} transition-all duration-300 cursor-pointer flex flex-col justify-between min-h-[340px] relative overflow-hidden group shadow-lg ${theme.shadow} backdrop-blur-xl`}
                >
                  {/* Ambient Background Glow and Energy Beam */}
                  <div className={`absolute inset-0 bg-gradient-to-b ${theme.bgGradient} opacity-15 group-hover:opacity-30 transition-opacity`} />
                  <div
                    className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-current to-transparent opacity-40 group-hover:opacity-100 transition-opacity"
                    style={{ color: theme.color }}
                  />

                  {/* Header Row: Rank Badge & Continent Pill */}
                  <div className="relative z-10 flex items-center justify-between gap-1 mb-2">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-black uppercase tracking-wider flex items-center gap-1 shadow-sm ${
                        idx === 0
                          ? 'bg-gradient-to-r from-yellow-400 via-amber-300 to-amber-500 text-void-950 shadow-[0_0_12px_rgba(250,204,21,0.6)]'
                          : 'bg-void-900 border border-gray-700 text-gray-200'
                      }`}
                    >
                      {idx === 0 && <Crown className="w-2.5 h-2.5 fill-current text-void-950" />}
                      TOP #{idx + 1}
                    </span>
                    <span
                      className="text-[9.5px] font-mono uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-void-900/90 border border-gray-800"
                      style={{ color: theme.color }}
                    >
                      {getContinentName(leader.continentId)}
                    </span>
                  </div>
                  <div className="relative z-10 flex items-center justify-center mb-1">
                    <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded-full border ${getExistenceStatusMeta(leader.existenceStatus || 'Alive').badgeClass}`}>
                      {leader.existenceStatus || 'Alive'}
                    </span>
                  </div>

                  {/* Illustrated Sigil / Character Icon */}
                  <div className="relative z-10 flex items-center justify-center my-2">
                    <CharacterIcon
                      character={leader}
                      size="md"
                      fallbackIcon={IconComponent}
                      className={`group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(245,158,11,0.3)] transition-all duration-300`}
                    />
                  </div>

                  {/* Leader Name & Epithet Title (No Truncation) */}
                  <div className="relative z-10 text-center my-2">
                    <h4 className="font-serif font-black text-sm text-white group-hover:text-gold-300 transition-colors leading-snug">
                      {leader.name}
                    </h4>
                    <p className="text-[10.5px] font-mono mt-1 leading-snug line-clamp-2" style={{ color: theme.color }}>
                      {leader.title}
                    </p>
                  </div>

                  {/* Power Rating Gauge with Level Progress Bar */}
                  <div className="relative z-10 border-t border-gray-800/80 pt-3 mt-1">
                    <div className="flex items-center justify-between text-xs font-mono mb-1.5">
                      <span className="text-[10px] text-gray-400 uppercase tracking-wider">Combat Rank</span>
                      <span className="font-black flex items-center gap-1" style={{ color: theme.color }}>
                        <Star className="w-3 h-3 fill-current" /> Lv {leader.powerLevel}
                      </span>
                    </div>

                    {/* Animated Level Progress Bar */}
                    <div className="w-full h-1.5 bg-void-900 rounded-full overflow-hidden border border-gray-800">
                      <div 
                        className="h-full rounded-full transition-all duration-500" 
                        style={{ 
                          width: `${(leader.powerLevel / 100) * 100}%`,
                          backgroundColor: theme.color,
                          boxShadow: `0 0 10px ${theme.color}`
                        }} 
                      />
                    </div>

                    <div className="flex items-center justify-between text-[9px] font-mono text-gray-500 mt-2">
                      <span className="font-bold text-gray-400 uppercase">
                        {getPowerClassification(leader.powerLevel).classification}
                      </span>
                      <span className="group-hover:text-gold-400 transition-colors font-bold">Dossier →</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* 2.5 EXISTENCE STATUS TAXONOMY & POWER COMPARATOR */}
        <div className="mb-12 grid grid-cols-1 xl:grid-cols-12 gap-6">
          {/* 7-State Existence Status System Overview */}
          <div className="xl:col-span-5 p-5 sm:p-6 rounded-3xl bg-void-900/80 border border-gray-800 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-emerald-400 flex items-center gap-1.5">
                  <Activity className="w-4 h-4" /> Existence Status System (7 States)
                </span>
                <span className="text-[10px] font-mono text-gray-500">Monarchs &amp; Legends</span>
              </div>
              <p className="text-xs text-gray-400 font-sans leading-relaxed mb-4">
                Each individual carries an independent existence state distinguishing active sovereigns from ancient dormant titans, sealed threats, fallen war dynasties, or prophetic resurrections.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {EXISTENCE_STATUSES.map((st) => {
                  const charCount = coverageSummary.statusCounts[st.id] || 0;
                  const histCount = HISTORICAL_EXISTENCE_RECORDS.filter(
                    (h) => h.existenceStatus === st.id
                  ).length;
                  const active = selectedStatusFilter === st.id;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => {
                        playClick();
                        setSelectedStatusFilter(active ? 'all' : st.id);
                      }}
                      className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                        active
                          ? 'bg-void-950 border-gold-400 shadow-[0_0_15px_rgba(245,158,11,0.2)]'
                          : 'bg-void-950/70 border-gray-800 hover:border-gray-700'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1 mb-1">
                        <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border ${st.badgeClass}`}>
                          {st.label}
                        </span>
                        <span className="text-[9.5px] font-mono text-gray-500">
                          {charCount} unique • {histCount} rec
                        </span>
                      </div>
                      <p className="text-[10.5px] text-gray-400 font-sans leading-snug line-clamp-2">
                        {st.summary}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="mt-3 pt-3 border-t border-gray-800/80 flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono text-gray-400">
              <span>
                {coverageSummary.totalMonarchs} Monarchs + {coverageSummary.totalTranscendents} Transcendents ({coverageSummary.totalDocumentedCharacters} Unique) • {coverageSummary.establishedCount}/364 Roster Slots
              </span>
              {selectedStatusFilter !== 'all' && (
                <button
                  type="button"
                  onClick={() => setSelectedStatusFilter('all')}
                  className="text-gold-400 hover:underline cursor-pointer"
                >
                  Clear Status Filter
                </button>
              )}
            </div>
          </div>

          {/* Interactive Entity Power & Status Comparator */}
          <div className="xl:col-span-7 p-5 sm:p-6 rounded-3xl bg-void-900/80 border border-gold-500/25 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2 text-xs font-mono text-gold-400 uppercase tracking-widest font-bold">
                  <Scale className="w-4 h-4 text-emerald-400" />
                  <span>Power &amp; Status Comparator</span>
                </div>
                <label className="inline-flex items-center gap-2 text-[11px] font-mono text-purple-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={compareIncludeHidden}
                    onChange={(e) => {
                      const next = e.target.checked;
                      setCompareIncludeHidden(next);
                      if (!next) {
                        if (compareIdA.startsWith('hid-') || compareIdA.startsWith('tr-')) {
                          setCompareIdA('ldr-aeth-1');
                        }
                        if (compareIdB.startsWith('hid-') || compareIdB.startsWith('tr-')) {
                          setCompareIdB('ldr-sol-2');
                        }
                      }
                    }}
                    className="accent-purple-500"
                  />
                  Include Transcendent Legends ({coverageSummary.totalTranscendents} Beings, Lv 101–999)
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                <div>
                  <label className="text-[10px] font-mono uppercase text-gray-400 block mb-1">Combatant A</label>
                  <AetheriaSelect
                    ariaLabel="Select Combatant A"
                    icon={Swords}
                    variant="compact"
                    searchable
                    searchPlaceholder="Search combatant name or tier..."
                    value={compareIdA}
                    onChange={setCompareIdA}
                    options={comparableIndividuals.map((item) => ({
                      value: item.id,
                      label: item.name,
                      meta: item.powerInfo.classification,
                      badge: `Lv ${item.powerLevel}`,
                    }))}
                  />
                </div>
                <div>
                  <label className="text-[10px] font-mono uppercase text-gray-400 block mb-1">Combatant B</label>
                  <AetheriaSelect
                    ariaLabel="Select Combatant B"
                    icon={Swords}
                    variant="compact"
                    searchable
                    searchPlaceholder="Search combatant name or tier..."
                    value={compareIdB}
                    onChange={setCompareIdB}
                    options={comparableIndividuals.map((item) => ({
                      value: item.id,
                      label: item.name,
                      meta: item.powerInfo.classification,
                      badge: `Lv ${item.powerLevel}`,
                    }))}
                  />
                </div>
              </div>

              {comparisonResult && (
                <div className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[comparisonResult.entityA, comparisonResult.entityB].map((ent, idx) => (
                      <div key={ent.id + '-' + idx} className="p-3.5 rounded-2xl bg-void-950/90 border border-gray-800 space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-mono text-gray-400 uppercase">
                            #{ent.globalRank} {ent.rankScope === 'monarch' ? 'Monarch' : 'Transcendent'} • {ent.continentName}
                          </span>
                          <span className={`text-[9.5px] font-mono font-bold px-2 py-0.5 rounded-full border ${ent.existenceStatusMeta.badgeClass}`}>
                            {ent.existenceStatus}
                          </span>
                        </div>
                        <div className="flex items-center gap-2.5">
                          <CharacterIcon character={ent} size="sm" isMasked={Boolean(ent.isHiddenExistence && !compareIncludeHidden)} />
                          <div className="min-w-0">
                            <h4 className="font-serif font-bold text-sm text-white truncate">{ent.name}</h4>
                            <p className="text-[10.5px] font-mono text-emerald-400 truncate">
                              {ent.kingdom?.name || ent.governmentAffiliation}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-xs font-mono pt-1 border-t border-gray-800/80">
                          <span className="font-black text-gold-400">Lv {ent.powerLevel} / 999</span>
                          <span className="text-[10px] font-bold" style={{ color: ent.powerInfo.badgeColor }}>
                            {ent.powerInfo.classification}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-[10px] font-mono text-gray-500">
                          <span>Kingdom Mil Index: {ent.kingdom?.militaryStrength || 'N/A'}/100</span>
                          <span className="text-gray-400">{ent.powerInfo.isMortal ? 'Mortal' : 'Non-Mortal'}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="p-3.5 rounded-xl bg-void-950 border border-emerald-500/25 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                    <div>
                      <span className="text-[10px] font-mono uppercase text-emerald-400 font-bold block">
                        {comparisonResult.realmGap} (Δ {comparisonResult.absDelta} Levels)
                      </span>
                      <p className="text-gray-300 font-sans text-xs mt-0.5">{comparisonResult.combatNote}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
            <div className="mt-3 pt-3 border-t border-gray-800/80 text-[10px] font-mono text-gray-500">
              Note: Combat Power Level (0–999) evaluates individual lethality independently of Military Index (kingdom armies) and XP Command Rank.
            </div>
          </div>
        </div>

        {/* 3. SEARCH & MULTI-DIMENSIONAL FILTERS + 3-TAB DIRECTORY BAR */}
        <div className="space-y-4 mb-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 p-1 rounded-xl bg-void-900 border border-gray-800">
              <button
                type="button"
                onClick={() => {
                  playClick();
                  setActiveDirectoryTab('leaderboard');
                }}
                className={`px-4 py-2 rounded-lg text-xs font-serif font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeDirectoryTab === 'leaderboard'
                    ? 'bg-gold-500 text-void-950 shadow-md'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <Users className="w-3.5 h-3.5" /> Monarchs &amp; Legends Leaderboard (
                {activeDirectoryTab === 'leaderboard' ? filteredLeaders.length : coverageSummary.totalMonarchs})
              </button>
              <button
                type="button"
                onClick={() => {
                  playClick();
                  setActiveDirectoryTab('transcendents');
                  if (!NON_MORTAL_TIER_IDS.includes(selectedTierFilter)) {
                    setSelectedTierFilter('all');
                  }
                }}
                className={`px-4 py-2 rounded-lg text-xs font-serif font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeDirectoryTab === 'transcendents'
                    ? 'bg-purple-500 text-white shadow-md'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" /> Documented Transcendent Legends (
                {activeDirectoryTab === 'transcendents'
                  ? filteredLeaders.length
                  : coverageSummary.totalTranscendents}
                )
              </button>
              <button
                type="button"
                onClick={() => {
                  playClick();
                  setActiveDirectoryTab('rosters');
                }}
                className={`px-4 py-2 rounded-lg text-xs font-serif font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeDirectoryTab === 'rosters'
                    ? 'bg-emerald-500 text-void-950 shadow-md'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <Layers className="w-3.5 h-3.5" /> 52-Kingdom 7-Legend Rosters (364 Slots)
              </button>
            </div>

            {activeDirectoryTab === 'leaderboard' && (
              <label className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-void-900 border border-purple-500/30 text-[11px] font-mono text-purple-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeTranscendents}
                  onChange={(e) => setIncludeTranscendents(e.target.checked)}
                  className="accent-purple-500"
                />
                Mix Transcendent Legends ({coverageSummary.totalTranscendents}) Into Leaderboard
              </label>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
            {/* Search */}
            <div className="md:col-span-4 relative">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search name, title, species, kingdom, weapon, ability, Lv..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-void-950 border border-gray-800 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-gold-500"
              />
            </div>

            {/* Kingdom Filter */}
            <div className="md:col-span-2">
              <AetheriaSelect
                ariaLabel="Filter individuals by sovereign kingdom"
                icon={Crown}
                searchable
                searchPlaceholder="Search 52 kingdoms..."
                value={selectedKingdomFilter}
                onChange={(val) => {
                  setSelectedKingdomFilter(val);
                  if (val !== 'all') setSelectedRosterKingdomId(val);
                }}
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

            {/* Existence Status Filter */}
            <div className="md:col-span-2">
              <AetheriaSelect
                ariaLabel="Filter individuals by existence status"
                icon={Activity}
                value={selectedStatusFilter}
                onChange={setSelectedStatusFilter}
                options={[
                  {
                    value: 'all',
                    label: 'All Statuses',
                    badge: `${coverageSummary.totalDocumentedCharacters}`,
                  },
                  ...EXISTENCE_STATUSES.map((st) => ({
                    value: st.id,
                    label: st.label,
                    badge: `${coverageSummary.statusCounts[st.id] || 0}`,
                  })),
                ]}
              />
            </div>

            {/* Ranking Filter */}
            <div className="md:col-span-2">
              <AetheriaSelect
                ariaLabel="Filter individuals by global ranking"
                icon={ShieldCheck}
                value={selectedRankFilter}
                onChange={setSelectedRankFilter}
                options={RANK_FILTERS.map((rf) => ({
                  value: rf.id,
                  label: rf.label,
                }))}
              />
            </div>

            {/* Sort By Selector */}
            <div className="md:col-span-2">
              <AetheriaSelect
                ariaLabel="Sort individuals"
                icon={ArrowUpDown}
                variant="emerald"
                value={selectedSortBy}
                onChange={setSelectedSortBy}
                options={SORT_OPTIONS.map((so) => ({
                  value: so.id,
                  label: so.label,
                }))}
              />
            </div>
          </div>

          {/* Power Tier Filter Chips */}
          {activeDirectoryTab !== 'rosters' && (
            <div className="flex flex-wrap gap-1.5">
              {visibleTierFilters.map((tf) => (
                <button
                  key={tf.id}
                  onClick={() => {
                    playClick();
                    setSelectedTierFilter(tf.id);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-[11px] font-mono transition-all cursor-pointer ${
                    selectedTierFilter === tf.id
                      ? 'bg-gold-500 text-void-950 font-bold shadow-[0_0_12px_rgba(245,158,11,0.4)]'
                      : 'bg-void-950 border border-gray-800 text-gray-400 hover:text-gray-200'
                  }`}
                >
                  {tf.label}
                </button>
              ))}
            </div>
          )}

          {/* Continent Filter Tabs (with real dynamic counts for active pool) */}
          <div className="flex flex-wrap items-center gap-2">
            {dynamicContinentFilters.map((tab) => (
              <button
                key={tab.id}
                onMouseEnter={playHover}
                onClick={() => {
                  playClick();
                  setSelectedContinentFilter(tab.id);
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-serif font-bold transition-all duration-200 cursor-pointer ${
                  selectedContinentFilter === tab.id
                    ? 'bg-emerald-500 text-void-950 shadow-[0_0_12px_rgba(0,255,157,0.4)] scale-105'
                    : 'bg-void-950 border border-gray-800 text-gray-400 hover:text-gray-200 hover:border-gray-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* 4. LEADERBOARD / TRANSCENDENT LEGENDS GRID OR 52-KINGDOM 7-LEGEND ROSTER INSPECTOR */}
        {activeDirectoryTab !== 'rosters' ? (
          filteredLeaders.length === 0 ? (
            <div className="p-10 rounded-3xl bg-void-900/70 border border-gray-800 text-center space-y-3 mb-16">
              <p className="font-serif font-bold text-lg text-white">No Entities Match Active Filter Combination</p>
              <p className="text-xs text-gray-400 font-sans max-w-lg mx-auto">
                No canonical records match all selected tier, kingdom, continent, status, and search filters simultaneously.
              </p>
              <button
                type="button"
                onClick={() => {
                  playClick();
                  setSelectedContinentFilter('all');
                  setSelectedKingdomFilter('all');
                  setSelectedTierFilter('all');
                  setSelectedStatusFilter('all');
                  setSelectedRankFilter('all');
                  setSearchQuery('');
                }}
                className="px-4 py-2 rounded-xl bg-gold-500 text-void-950 font-mono font-bold text-xs cursor-pointer"
              >
                Reset All Directory Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5 mb-16">
            {filteredLeaders.map((leader) => {
              const kingdom = leader.kingdom;
              const leaderPower = leader.powerInfo;
              const statusMeta = leader.existenceStatusMeta;
              const barPct = leader.isHiddenExistence
                ? Math.min(100, (leader.powerLevel / 999) * 100)
                : Math.min(100, (leader.powerLevel / 100) * 100);

              return (
                <motion.button
                  key={leader.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  whileHover={{ y: -4, scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                  onMouseEnter={playHover}
                  onClick={() => {
                    playClick();
                    setActiveModalLeader(leader);
                  }}
                  className={`p-4 rounded-2xl bg-void-950/90 border text-left transition-all duration-300 group flex flex-col justify-between min-h-[215px] relative overflow-hidden cursor-pointer backdrop-blur-md ${
                    leader.isHiddenExistence
                      ? 'border-purple-500/40 hover:border-purple-400 hover:shadow-[0_0_25px_rgba(168,85,247,0.25)]'
                      : 'border-gray-800 hover:border-gold-500/60 hover:shadow-[0_0_25px_rgba(245,158,11,0.2)]'
                  }`}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${leader.avatarGradient} opacity-10 group-hover:opacity-25 transition-opacity`} />
                  
                  <div className="relative z-10 flex items-center justify-between text-[10px] font-mono mb-2 gap-1">
                    <span className="text-gold-400 font-bold px-1.5 py-0.5 rounded bg-void-900 border border-gray-800">
                      {leader.rankScope === 'monarch' ? `#${leader.globalRank}` : `T#${leader.globalRank}`} • {getContinentName(leader.continentId).slice(0, 3).toUpperCase()}
                    </span>
                    <span className={`px-2 py-0.5 rounded-full font-bold flex items-center gap-1 shadow-sm ${
                      leader.powerLevel > 100 ? 'bg-purple-500/25 text-purple-200 border border-purple-400/50' :
                      leader.powerLevel === 100 ? 'bg-gradient-to-r from-red-500 via-amber-400 to-yellow-400 text-void-950 font-black shadow-[0_0_12px_rgba(239,68,68,0.5)]' :
                      leader.powerLevel >= 90 ? 'bg-gold-500/20 text-gold-400 border border-gold-500/40' :
                      leader.powerLevel >= 80 ? 'bg-amber-500/15 text-amber-300 border border-amber-500/35' :
                      'bg-void-900 text-gray-300 border border-gray-800'
                    }`}>
                      <Star className="w-2.5 h-2.5 fill-current" /> Lv {leader.powerLevel}
                    </span>
                  </div>

                  <div className="relative z-10 my-auto py-1">
                    <div className="flex items-center gap-2.5 mb-2">
                      <CharacterIcon
                        character={leader}
                        size="sm"
                        isMasked={leader.isHiddenExistence && !unlockedHiddenIds[leader.id]}
                      />
                      <div className="min-w-0 flex-1">
                        <span className={`inline-block text-[9px] font-mono font-bold px-1.5 py-0.5 rounded border mb-1 ${statusMeta.badgeClass}`}>
                          {statusMeta.label}
                        </span>
                        <h4 className="font-serif font-black text-sm text-gray-100 group-hover:text-gold-300 transition-colors line-clamp-1">
                          {leader.name}
                        </h4>
                      </div>
                    </div>
                    <p className="text-[10.5px] font-mono text-emerald-400 line-clamp-1 mt-0.5 font-medium">
                      {kingdom ? kingdom.name : leader.governmentAffiliation}
                    </p>
                    <p className="text-[10px] font-sans text-gray-400 line-clamp-1 mt-1 flex items-center gap-1">
                      <Swords className="w-3 h-3 text-gold-400/80 shrink-0" />
                      <span className="truncate">{leader.weapon}</span>
                    </p>
                  </div>

                  {/* Progress Bar & Canonical Classification */}
                  <div className="relative z-10 border-t border-gray-800/80 pt-2.5 mt-2">
                    <div className="w-full h-1 bg-void-900 rounded-full overflow-hidden border border-gray-800 mb-1.5">
                      <div 
                        className="h-full rounded-full" 
                        style={{ width: `${barPct}%`, backgroundColor: leaderPower.badgeColor }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-[9px] font-mono text-gray-500">
                      <span className="truncate font-semibold" style={{ color: leaderPower.badgeColor }}>
                        {leaderPower.shortName}
                      </span>
                      <span className="group-hover:text-gold-400 transition-colors ml-1">View →</span>
                    </div>
                  </div>
                </motion.button>
              );
            })}
            </div>
          )
        ) : (
          <div className="mb-16 space-y-6">
            {/* Roster Coverage Audit Header */}
            <div className="p-5 rounded-2xl bg-void-900/90 border border-emerald-500/30 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              <div className="p-3 rounded-xl bg-void-950 border border-gray-800">
                <span className="text-[10px] font-mono uppercase text-gray-500 block">52 Kingdom Rosters</span>
                <span className="font-serif font-black text-lg text-white">{coverageSummary.totalKingdoms} Realms</span>
              </div>
              <div className="p-3 rounded-xl bg-void-950 border border-gray-800">
                <span className="text-[10px] font-mono uppercase text-gray-500 block">Max Roster Slots (7 Each)</span>
                <span className="font-serif font-black text-lg text-gold-400">{coverageSummary.totalSlots} Slots</span>
              </div>
              <div className="p-3 rounded-xl bg-void-950 border border-gray-800">
                <span className="text-[10px] font-mono uppercase text-gray-500 block">Established Canonical Legends</span>
                <span className="font-serif font-black text-lg text-emerald-400">
                  {coverageSummary.establishedCount} <span className="text-[11px] font-mono text-gray-400">({coverageSummary.canonicalExceptions} Exceptions)</span>
                </span>
              </div>
              <div className="p-3 rounded-xl bg-void-950 border border-gray-800">
                <span className="text-[10px] font-mono uppercase text-gray-500 block">Awaiting Lore Creation</span>
                <span className="font-serif font-black text-lg text-amber-300">{coverageSummary.missingLoreSlots} Missing</span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left List of Filtered Kingdoms */}
              <div className="lg:col-span-5 max-h-[540px] overflow-y-auto space-y-2 pr-1">
                {filteredRosters.map((roster) => {
                  const selected = activeRoster?.kingdomId === roster.kingdomId;
                  return (
                    <button
                      key={roster.kingdomId}
                      type="button"
                      onClick={() => {
                        playClick();
                        setSelectedRosterKingdomId(roster.kingdomId);
                      }}
                      className={`w-full p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between gap-3 ${
                        selected
                          ? 'bg-void-900 border-gold-500 shadow-[0_0_20px_rgba(245,158,11,0.2)]'
                          : 'bg-void-950/90 border-gray-800 hover:border-gray-700'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 text-[10px] font-mono text-gray-400 mb-0.5">
                          <span className="text-emerald-400 uppercase font-bold">{roster.continentName}</span>
                          <span>•</span>
                          <span>Monarch Lv {roster.monarchLevel}</span>
                        </div>
                        <h4 className="font-serif font-bold text-sm text-white truncate">{roster.kingdomName}</h4>
                        <p className="text-[11px] font-mono text-gray-400 truncate">
                          Ruler: {roster.monarch?.name}
                        </p>
                      </div>
                      <div className="text-right shrink-0 space-y-1">
                        <span className={`block text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border ${
                          roster.establishedCount > 0
                            ? 'bg-purple-500/15 text-purple-300 border-purple-500/40'
                            : 'bg-void-900 text-gray-400 border-gray-800'
                        }`}>
                          {roster.establishedCount}/7 Established
                        </span>
                        <span className="block text-[9.5px] font-mono text-amber-300/80">
                          {roster.missingCount} Missing Lore
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Right Selected Kingdom 7-Member Roster Detail */}
              {activeRoster && (
                <div className="lg:col-span-7 p-5 sm:p-6 rounded-3xl bg-void-900/90 border border-gold-500/30 space-y-4">
                  <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-gray-800">
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 block">
                        {activeRoster.continentName} • {activeRoster.governmentType}
                      </span>
                      <h3 className="font-serif font-black text-xl text-white mt-0.5">
                        {activeRoster.kingdomName}
                      </h3>
                      <p className="text-xs font-mono text-gray-400 mt-0.5">
                        Reigning Monarch: <strong className="text-gold-400">{activeRoster.monarch?.name}</strong> (Lv {activeRoster.monarchLevel} • {activeRoster.monarchClassification} • {activeRoster.monarchStatus})
                      </p>
                    </div>
                    <Link
                      to={`/kingdoms/${activeRoster.kingdomId}`}
                      className="px-3.5 py-2 rounded-xl bg-void-950 border border-gold-500/40 text-gold-400 font-mono text-xs hover:bg-gold-500/15 flex items-center gap-1.5"
                    >
                      Kingdom Profile <ExternalLink className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <div className="space-y-2">
                    {activeRoster.slots.map((slot) => {
                      const statusMeta = getExistenceStatusMeta(slot.existenceStatus);
                      return (
                        <div
                          key={slot.slotId}
                          className={`p-3 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                            slot.isEstablished
                              ? 'bg-void-950 border-purple-500/40'
                              : 'bg-void-950/60 border-gray-800/80'
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-1.5 mb-1">
                              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-void-900 text-gold-400 border border-gray-800">
                                Rank #{slot.rank}
                              </span>
                              <span className="text-[10px] font-mono text-gray-400">
                                Target: {slot.targetClassification} ({slot.targetLevelRange})
                              </span>
                              {slot.isCanonicalException && (
                                <span className="text-[9px] font-mono uppercase px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/35">
                                  Canonical Exception
                                </span>
                              )}
                            </div>

                            {slot.isEstablished ? (
                              <div>
                                <div className="flex flex-wrap items-center gap-2">
                                  <CharacterIcon character={slot.entity} size="xs" />
                                  <button
                                    type="button"
                                    onClick={() => {
                                      playClick();
                                      setActiveModalLeader(slot.entity);
                                    }}
                                    className="font-serif font-bold text-sm text-white hover:text-gold-400 transition-colors cursor-pointer text-left"
                                  >
                                    {slot.entity.name}
                                  </button>
                                  <span className="text-xs font-mono font-bold text-purple-300">
                                    Lv {slot.actualLevel} ({slot.actualClassification})
                                  </span>
                                </div>
                                {slot.exceptionNote && (
                                  <p className="text-[10.5px] text-amber-300/85 font-sans mt-1 leading-snug">
                                    {slot.exceptionNote}
                                  </p>
                                )}
                              </div>
                            ) : (
                              <div>
                                <span className="text-xs font-mono text-amber-300/90 font-semibold block">
                                  {slot.loreStatus}
                                </span>
                                <p className="text-[11px] text-gray-500 font-sans leading-snug mt-0.5">
                                  {slot.recommendedBrief}
                                </p>
                              </div>
                            )}
                          </div>

                          <div className="shrink-0 flex items-center gap-2 self-start sm:self-center">
                            <span className={`text-[9.5px] font-mono font-bold px-2 py-0.5 rounded-full border ${statusMeta.badgeClass}`}>
                              {statusMeta.label}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* 5. CLASSIFIED ARCHIVES: BEYOND-MORTAL HIDDEN EXISTENCES (LEVELS 101–999) */}
        <div className="p-8 rounded-3xl bg-void-950 border border-purple-500/40 relative overflow-hidden shadow-[0_0_50px_rgba(147,51,234,0.18)]">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-purple-400 uppercase tracking-widest mb-1 font-bold">
                <AlertTriangle className="w-4 h-4 text-purple-400 animate-pulse" /> Classified Planetary Archive • {coverageSummary.totalTranscendents} Transcendent Entities Across 7 Continents
              </div>
              <h3 className="font-serif text-2xl font-black text-white">
                BEYOND-MORTAL HIDDEN EXISTENCES (LEVELS 101–999)
              </h3>
              <p className="text-xs text-gray-300 font-sans mt-1 leading-relaxed">
                Level 100 is the strict Mortal Apex ceiling. Non-mortal legends span Emperor-Tier (101–249), Saint-Tier (250–449), Demigod-Tier (450–699), God-Tier (700–899), Primordial-Tier (900–998), and the theoretical Level 999 Absolute Apex.
              </p>
            </div>

            <button
              onMouseEnter={playHover}
              onClick={() => {
                playClick();
                setShowHiddenExistences(!showHiddenExistences);
              }}
              className="px-5 py-2.5 rounded-xl bg-purple-600/20 border border-purple-500/50 text-purple-300 font-serif font-bold text-xs uppercase tracking-wider hover:bg-purple-600 hover:text-white transition-all flex items-center gap-2 cursor-pointer shadow-lg hover:shadow-[0_0_20px_rgba(147,51,234,0.5)] shrink-0"
            >
              <Eye className="w-4 h-4" /> {showHiddenExistences ? 'Hide Classified Terminal' : `Access Classified Archives (${hiddenExistences.length})`}
            </button>
          </div>

          {showHiddenExistences && (
            <div className="space-y-4 pt-4 border-t border-gray-800/80">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-gray-400">
                <span>
                  Showing{' '}
                  <strong className="text-purple-300">
                    {selectedContinentFilter === 'all'
                      ? hiddenExistences.length
                      : hiddenExistences.filter((h) => h.continentId === selectedContinentFilter).length}
                  </strong>{' '}
                  classified transcendent records
                  {selectedContinentFilter !== 'all' ? ` in ${getContinentName(selectedContinentFilter)}` : ' across all 7 continents'}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    playThunder();
                    playClick();
                    const allMap = {};
                    hiddenExistences.forEach((h) => {
                      allMap[h.id] = true;
                    });
                    setUnlockedHiddenIds(allMap);
                  }}
                  className="px-3 py-1 rounded-lg bg-purple-500/20 border border-purple-500/40 text-purple-200 hover:bg-purple-500 hover:text-white cursor-pointer"
                >
                  Batch Decrypt Visible Terminal Records
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-h-[780px] overflow-y-auto pr-1">
              {(selectedContinentFilter === 'all'
                ? hiddenExistences
                : hiddenExistences.filter((h) => h.continentId === selectedContinentFilter)
              ).map((hidden) => {
                const isDecrypted = unlockedHiddenIds[hidden.id];
                const hiddenPower = getPowerClassification(hidden.powerLevel);

                return (
                  <motion.div
                    key={hidden.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`p-6 rounded-2xl border transition-all ${
                      isDecrypted 
                        ? 'bg-void-900 border-purple-500/60 shadow-[0_0_30px_rgba(147,51,234,0.3)]' 
                        : 'bg-void-950/80 border-gray-800 hover:border-gray-700'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-4 gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className="text-[10px] font-mono px-2.5 py-0.5 rounded-full font-bold border"
                          style={isDecrypted ? {
                            backgroundColor: `${hiddenPower.badgeColor}20`,
                            borderColor: `${hiddenPower.badgeColor}50`,
                            color: hiddenPower.badgeColor
                          } : {
                            backgroundColor: 'rgba(168, 85, 247, 0.15)',
                            borderColor: 'rgba(168, 85, 247, 0.3)',
                            color: '#C084FC'
                          }}
                        >
                          {isDecrypted ? `Lv ${hidden.powerLevel} • ${hiddenPower.classification}` : `RESTRICTED • ${getContinentName(hidden.continentId).toUpperCase()}`}
                        </span>
                        {isDecrypted && (
                          <span className={`text-[9.5px] font-mono font-bold px-2 py-0.5 rounded-full border ${getExistenceStatusMeta(hidden.existenceStatus || 'Dormant').badgeClass}`}>
                            {hidden.existenceStatus || 'Dormant'}
                          </span>
                        )}
                      </div>
                      {isDecrypted ? (
                        <Unlock className="w-4 h-4 text-emerald-400 shrink-0" />
                      ) : (
                        <Lock className="w-4 h-4 text-red-400 shrink-0" />
                      )}
                    </div>

                    <div className="flex items-center gap-3 mb-2">
                      <CharacterIcon
                        character={hidden}
                        size="md"
                        isMasked={!isDecrypted}
                      />
                      <div className="min-w-0">
                        <h4 className="font-serif font-black text-lg text-white leading-tight">
                          {isDecrypted ? hidden.name : '████████████ (Undisclosed Being)'}
                        </h4>
                        <p className="text-xs font-mono mt-0.5" style={{ color: isDecrypted ? hiddenPower.badgeColor : '#C084FC' }}>
                          {isDecrypted ? hidden.title : 'Non-Mortal Classified Entity (Lv 101–999)'}
                        </p>
                      </div>
                    </div>

                    <p className="text-xs text-gray-300 font-sans mb-4 leading-relaxed">
                      {isDecrypted ? hidden.biography : 'Entity existence detected by seismic and atmospheric rune sensors. Combat ability exceeds mortal index threshold.'}
                    </p>

                    {isDecrypted ? (
                      <div className="space-y-2 text-xs font-sans border-t border-gray-800 pt-3">
                        <div className="text-[10px] font-mono text-gold-400 uppercase font-bold">{hiddenPower.destructivePotential}</div>
                        <div className="text-gray-200 font-bold">{hidden.abilities[0]}</div>
                        <div className="p-3 rounded-xl bg-void-950 border border-gray-800 text-[11px] text-gray-400 font-serif italic">
                          "{hidden.secretLore}"
                        </div>
                        <Link
                          to={`/supremes/${hidden.id}`}
                          onClick={playClick}
                          className="w-full mt-3 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-serif font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all shadow-md hover:scale-[1.02]"
                        >
                          Access Full Classified Dossier <ExternalLink className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    ) : (
                      <div className="p-3.5 rounded-xl bg-void-950 border border-gray-800 text-xs font-mono text-gray-400 space-y-2">
                        <span className="text-[10px] text-gold-400 block uppercase font-bold">Reveal Condition:</span>
                        <p className="text-gray-300">{hidden.revealCondition}</p>
                        <button
                          onClick={() => handleUnlockHidden(hidden.id)}
                          className="w-full mt-2 py-2 rounded-lg bg-purple-500/20 border border-purple-500/40 text-purple-300 hover:bg-purple-500 hover:text-white font-mono text-[10px] uppercase font-bold transition-all cursor-pointer"
                        >
                          Simulate Condition Met & Reveal
                        </button>
                      </div>
                    )}
                  </motion.div>
                );
              })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* LEADER PROFILE DOSSIER MODAL */}
      {activeModalLeader && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-void-950/90 backdrop-blur-md">
          <div className="w-full max-w-xl bg-void-900 border border-gold-500/40 rounded-3xl p-6 md:p-8 flex flex-col shadow-[0_0_50px_rgba(245,158,11,0.3)] relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => {
                playClick();
                setActiveModalLeader(null);
              }}
              className="absolute top-4 right-4 p-2 rounded-xl bg-void-950 text-gray-400 hover:text-white border border-gray-800 cursor-pointer transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-4 mb-6">
              <CharacterIcon
                character={activeModalLeader}
                size="lg"
                fallbackIcon={Crown}
              />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-mono text-emerald-400 uppercase font-bold">
                    {getContinentName(activeModalLeader.continentId)} Continent
                  </span>
                  {globalRankMap.get(activeModalLeader.id) && (
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-void-950 border border-gray-800 text-gold-400 font-bold">
                      {globalRankMap.get(activeModalLeader.id).scope === 'monarch'
                        ? `Monarch Rank #${globalRankMap.get(activeModalLeader.id).globalRank}`
                        : `Transcendent #${globalRankMap.get(activeModalLeader.id).globalRank}`}
                    </span>
                  )}
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border font-bold ${getExistenceStatusMeta(activeModalLeader.existenceStatus || (activeModalLeader.isHiddenExistence ? 'Dormant' : 'Alive')).badgeClass}`}>
                    {activeModalLeader.existenceStatus || (activeModalLeader.isHiddenExistence ? 'Dormant' : 'Alive')}
                  </span>
                  {activeModalLeader.isOneOfSevenStrongest && (
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-gold-500 text-void-950 font-black">
                      TOP 7 PUBLIC APEX
                    </span>
                  )}
                </div>
                <h3 className="font-serif font-black text-2xl text-white mt-0.5">{activeModalLeader.name}</h3>
                <p className="text-xs text-gold-400 font-mono">{activeModalLeader.title}</p>
              </div>
            </div>

            {/* Power Rating Callout */}
            {(() => {
              const modalPowerInfo = getPowerClassification(activeModalLeader.powerLevel);
              return (
                <div className="p-4 rounded-2xl bg-void-950 border border-gold-500/30 mb-6 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-mono text-gray-400 uppercase block">Numerical Power</span>
                      <span className="text-2xl font-mono font-black text-gold-400">
                        Level {activeModalLeader.powerLevel} <span className="text-xs text-gray-500">/ 999</span>
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] font-mono text-gray-400 uppercase block">Classification</span>
                      <span 
                        className="text-xs font-mono font-bold px-2 py-0.5 rounded-full border inline-block"
                        style={{
                          backgroundColor: `${modalPowerInfo.badgeColor}20`,
                          borderColor: `${modalPowerInfo.badgeColor}40`,
                          color: modalPowerInfo.badgeColor
                        }}
                      >
                        {modalPowerInfo.classification}
                      </span>
                    </div>
                  </div>

                  {/* Level Gauge in Modal */}
                  <div className="w-full h-2 bg-void-900 rounded-full overflow-hidden border border-gray-800">
                    <div 
                      className="h-full bg-gradient-to-r from-emerald-500 via-amber-500 to-gold-400 rounded-full" 
                      style={{
                        width: `${
                          activeModalLeader.powerLevel > 100
                            ? Math.min(100, (activeModalLeader.powerLevel / 999) * 100)
                            : Math.min(100, (activeModalLeader.powerLevel / 100) * 100)
                        }%`
                      }}
                    />
                  </div>

                  <p className="text-xs text-gray-300 font-sans italic border-t border-gray-800/80 pt-2">
                    {modalPowerInfo.description}
                  </p>
                  <p className="text-[11px] font-mono text-emerald-400/90">
                    Threat Benchmark: {activeModalLeader.destructiveTier}
                  </p>
                  {activeModalLeader.powerRationale && (
                    <p className="text-[11px] text-gray-400 font-sans leading-relaxed border-t border-gray-800/70 pt-2">
                      <strong className="text-gold-400">Lore Rationale:</strong> {activeModalLeader.powerRationale}
                    </p>
                  )}
                  {activeModalLeader.existenceStatusDetail && (
                    <p className="text-[11px] text-gray-400 font-sans leading-relaxed">
                      <strong className="text-emerald-300">Status Detail:</strong> {activeModalLeader.existenceStatusDetail}
                    </p>
                  )}
                </div>
              );
            })()}

            {/* Biography */}
            <div className="mb-5">
              <h4 className="text-xs font-mono text-gold-400 uppercase tracking-wider mb-2 font-bold">
                Leader Chronicle & Bio
              </h4>
              <p className="text-xs text-gray-300 font-sans leading-relaxed">
                {activeModalLeader.biography}
              </p>
            </div>

            {/* Extended Species, Element, Faction & Travel Metadata */}
            <div className="grid grid-cols-2 gap-3 text-xs font-mono mb-5">
              <div className="p-3 rounded-xl bg-void-950 border border-gray-800">
                <span className="text-gray-500 block text-[10px] uppercase font-bold">Signature Weapon</span>
                <span className="text-white font-serif font-bold text-xs mt-0.5 block">{activeModalLeader.weapon}</span>
              </div>
              <div className="p-3 rounded-xl bg-void-950 border border-gray-800">
                <span className="text-gray-500 block text-[10px] uppercase font-bold">Allegiance / Faction</span>
                <span className="text-white font-serif font-bold text-xs mt-0.5 block">
                  {activeModalLeader.ancientFaction || activeModalLeader.governmentAffiliation}
                </span>
              </div>
              {activeModalLeader.species && (
                <div className="p-3 rounded-xl bg-void-950 border border-gray-800">
                  <span className="text-gray-500 block text-[10px] uppercase font-bold">Species / Origin</span>
                  <span className="text-purple-200 font-sans font-semibold text-xs mt-0.5 block">{activeModalLeader.species}</span>
                </div>
              )}
              {activeModalLeader.elementalAffinity && (
                <div className="p-3 rounded-xl bg-void-950 border border-gray-800">
                  <span className="text-gray-500 block text-[10px] uppercase font-bold">Elemental Affinity</span>
                  <span className="text-emerald-300 font-sans font-semibold text-xs mt-0.5 block">{activeModalLeader.elementalAffinity}</span>
                </div>
              )}
            </div>

            {activeModalLeader.travelledContinentIds?.length > 0 && (
              <p className="text-[11px] font-mono text-gray-400 mb-5">
                Native: <strong className="text-emerald-400">{getContinentName(activeModalLeader.nativeContinentId || activeModalLeader.continentId)}</strong> • Traversed:{' '}
                <strong className="text-gold-300">
                  {activeModalLeader.travelledContinentIds.map((cid) => getContinentName(cid)).join(', ')}
                </strong>
              </p>
            )}

            {/* Abilities */}
            <div className="mb-6">
              <h4 className="text-xs font-mono text-emerald-400 uppercase tracking-wider mb-2 font-bold">
                Combat Abilities &amp; Secondary Arts
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {activeModalLeader.abilities?.map((ability, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-sans"
                  >
                    {ability}
                  </span>
                ))}
                {activeModalLeader.secondaryAbilities?.map((ability, i) => (
                  <span
                    key={`sec-${i}`}
                    className="px-2.5 py-1 rounded-lg bg-purple-500/10 border border-purple-500/30 text-purple-200 text-xs font-sans"
                  >
                    {ability}
                  </span>
                ))}
              </div>
            </div>

            <Link
              to={`/supremes/${activeModalLeader.id}`}
              onClick={playClick}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-gold-500 via-amber-600 to-gold-500 text-void-950 font-serif font-black text-xs uppercase tracking-wider shadow-lg hover:scale-[1.02] transition-transform text-center flex items-center justify-center gap-2"
            >
              <span>Inspect Full Sovereign Dossier</span>
              <ExternalLink className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </section>
  );
}
