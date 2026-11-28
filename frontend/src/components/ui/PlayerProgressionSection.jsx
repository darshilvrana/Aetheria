import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CANONICAL_PLAYER_RANKS,
  getInitialProgression,
  saveProgression
} from '../../data/playerProgression.js';
import { useAudioContext } from '../../context/AudioContext.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { apiClient } from '../../services/api.js';
import {
  Award,
  Zap,
  Swords,
  Crown,
  RotateCcw,
  CheckCircle2,
  Info,
  Shield,
  Lock,
  Unlock,
  Flame,
  Compass,
  Sparkles,
  ChevronRight,
  Crosshair,
  MapPin,
  Trophy,
  ScrollText
} from 'lucide-react';

const RANK_ACTS = [
  {
    id: 'act-1',
    roman: 'ACT I',
    title: 'Frontline Military Command',
    category: 'Frontline Command',
    subtitle: 'Tactical battlefield commissions from Recruit to Commander-in-Chief (Ranks #0 – #5)',
    accent: 'emerald',
    badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35',
    borderClass: 'border-emerald-500/30',
    indices: [0, 1, 2, 3, 4, 5]
  },
  {
    id: 'act-2',
    roman: 'ACT II',
    title: 'Regional & Imperial Sovereignty',
    category: 'Regional Sovereign',
    subtitle: 'Geopolitical thrones, charters, and imperial rule across the 52 kingdoms (Ranks #6 – #12)',
    accent: 'gold',
    badgeClass: 'bg-gold-500/15 text-gold-300 border-gold-500/35',
    borderClass: 'border-gold-500/30',
    indices: [6, 7, 8, 9, 10, 11, 12]
  },
  {
    id: 'act-3',
    roman: 'ACT III',
    title: 'Transcendent Ascension',
    category: 'Transcendent Designation',
    subtitle: 'Non-mortal existences beyond the Level 100 ceiling (Ranks #13 – #15)',
    accent: 'purple',
    badgeClass: 'bg-purple-500/15 text-purple-300 border-purple-500/35',
    borderClass: 'border-purple-500/35',
    indices: [13, 14, 15]
  }
];

const BATTLE_OPERATIONS = [
  {
    id: 'skirmish',
    name: 'Border Skirmish',
    xp: 2500,
    territories: 0,
    difficulty: 'Tier I • Recon',
    report: 'Held the forward trench line against raiding vanguard squads.'
  },
  {
    id: 'siege',
    name: 'Fortress Siege',
    xp: 15000,
    territories: 1,
    difficulty: 'Tier II • Assault',
    report: 'Breached bastion gates with Ignis-artillery and captured sector command.'
  },
  {
    id: 'dreadnought',
    name: 'Sky-Fleet Clash',
    xp: 75000,
    territories: 2,
    difficulty: 'Tier III • Theater',
    report: 'Shattered enemy dreadnought formation over contested air-lanes.'
  },
  {
    id: 'crucible',
    name: 'Leyline Crucible',
    xp: 500000,
    territories: 5,
    difficulty: 'Tier IV • Sovereign',
    report: 'Secured primordial leyline nexus and forced regional surrender.'
  }
];

function formatCompactXP(xp) {
  if (xp === 0) return '0 XP';
  if (xp >= 1000000) return `${(xp / 1000000).toFixed(xp % 1000000 === 0 ? 0 : 1)}M XP`;
  if (xp >= 1000) return `${(xp / 1000).toFixed(xp % 1000 === 0 ? 0 : 1)}K XP`;
  return `${xp} XP`;
}

export function PlayerProgressionSection() {
  const [progression, setProgression] = useState({
    currentRankIndex: 0,
    currentXP: 0,
    battlesWon: 0,
    territoriesClaimed: 0
  });
  const [selectedRankPreview, setSelectedRankPreview] = useState(CANONICAL_PLAYER_RANKS[0]);
  const [activeActFilter, setActiveActFilter] = useState('all');
  const [viewMode, setViewMode] = useState('tree'); // 'tree' | 'matrix'
  const [combatLog, setCombatLog] = useState([
    {
      id: 'init',
      title: 'Command Terminal Initialized',
      detail: 'Select a tactical operation to earn XP or inspect any of the 16 canonical ranks.',
      xpGain: 0
    }
  ]);

  const { playHover, playClick, playThunder } = useAudioContext();
  const { user, openAuthModal } = useAuth();
  const [leaderboard, setLeaderboard] = useState([]);
  const [cloudSynced, setCloudSynced] = useState(false);

  const refreshLeaderboard = () => {
    apiClient
      .getLeaderboard(10)
      .then((res) => setLeaderboard(res?.leaderboard || []))
      .catch(() => {});
  };

  // Load from localStorage & sync with PostgreSQL when authenticated
  useEffect(() => {
    const loaded = getInitialProgression();
    setProgression(loaded);
    setSelectedRankPreview(CANONICAL_PLAYER_RANKS[loaded.currentRankIndex] || CANONICAL_PLAYER_RANKS[0]);
    refreshLeaderboard();
  }, []);

  useEffect(() => {
    if (!user) {
      setCloudSynced(false);
      return;
    }
    const controller = new AbortController();
    apiClient
      .getProgression(controller.signal)
      .then((res) => {
        if (res?.progression) {
          const merged = {
            currentRankIndex: res.progression.currentRankIndex ?? 0,
            currentXP: res.progression.currentXP ?? 0,
            battlesWon: res.progression.battlesWon ?? 0,
            territoriesClaimed: res.progression.territoriesClaimed ?? 0,
          };
          setProgression(merged);
          saveProgression(merged);
          setSelectedRankPreview(CANONICAL_PLAYER_RANKS[merged.currentRankIndex] || CANONICAL_PLAYER_RANKS[0]);
          setCloudSynced(true);
        }
      })
      .catch(() => {});
    return () => controller.abort();
  }, [user]);

  const persistProgression = (nextState) => {
    saveProgression(nextState);
    if (user) {
      apiClient
        .saveProgression(nextState)
        .then(() => {
          setCloudSynced(true);
          refreshLeaderboard();
        })
        .catch(() => {});
    }
  };

  const currentRank = CANONICAL_PLAYER_RANKS[progression.currentRankIndex] || CANONICAL_PLAYER_RANKS[0];
  const nextRank = progression.currentRankIndex < 15 ? CANONICAL_PLAYER_RANKS[progression.currentRankIndex + 1] : null;

  // Calculate percentage to next rank
  let xpProgressPercent = 100;
  let xpRemaining = 0;
  if (nextRank) {
    const currentBase = currentRank.xpThreshold;
    const nextTarget = nextRank.xpThreshold;
    const span = nextTarget - currentBase;
    const progressIntoSpan = Math.max(0, progression.currentXP - currentBase);
    xpProgressPercent = Math.min(100, Math.floor((progressIntoSpan / span) * 100));
    xpRemaining = Math.max(0, nextTarget - progression.currentXP);
  }

  const unlockedCount = progression.currentRankIndex + 1;
  const campaignCompletionPercent = Math.round((unlockedCount / CANONICAL_PLAYER_RANKS.length) * 100);

  const visibleActs = useMemo(() => {
    if (activeActFilter === 'all') return RANK_ACTS;
    return RANK_ACTS.filter((a) => a.id === activeActFilter);
  }, [activeActFilter]);

  const handleRunOperation = (op) => {
    playClick();
    const newXP = progression.currentXP + op.xp;
    let newRankIndex = progression.currentRankIndex;

    for (let i = 15; i >= 0; i--) {
      if (newXP >= CANONICAL_PLAYER_RANKS[i].xpThreshold) {
        newRankIndex = i;
        break;
      }
    }

    const promoted = newRankIndex > progression.currentRankIndex;
    if (promoted) {
      playThunder();
    }

    const updated = {
      ...progression,
      currentXP: newXP,
      currentRankIndex: newRankIndex,
      battlesWon: progression.battlesWon + 1,
      territoriesClaimed: (progression.territoriesClaimed || 0) + op.territories
    };

    setProgression(updated);
    persistProgression(updated);
    if (promoted) {
      setSelectedRankPreview(CANONICAL_PLAYER_RANKS[newRankIndex]);
    }

    const promotedRankName = CANONICAL_PLAYER_RANKS[newRankIndex].name;
    setCombatLog((prev) => [
      {
        id: `${Date.now()}-${Math.random()}`,
        title: promoted ? `PROMOTION: ${promotedRankName.toUpperCase()} UNLOCKED` : `${op.name} Victory`,
        detail: op.report,
        xpGain: op.xp,
        promoted
      },
      ...prev.slice(0, 4)
    ]);
  };

  const handlePromoteDirect = (targetIndex) => {
    playThunder();
    playClick();
    const targetRank = CANONICAL_PLAYER_RANKS[targetIndex];
    const updated = {
      ...progression,
      currentRankIndex: targetIndex,
      currentXP: Math.max(progression.currentXP, targetRank.xpThreshold),
      territoriesClaimed: Math.max(progression.territoriesClaimed || 0, targetIndex * 2)
    };
    setProgression(updated);
    persistProgression(updated);
    setSelectedRankPreview(targetRank);
    setCombatLog((prev) => [
      {
        id: `${Date.now()}-${Math.random()}`,
        title: `RANK OVERRIDE: ${targetRank.name.toUpperCase()}`,
        detail: `Command charter manually set to Rank #${targetRank.index} (${targetRank.title}).`,
        xpGain: 0,
        promoted: true
      },
      ...prev.slice(0, 4)
    ]);
  };

  const handleReset = () => {
    playClick();
    const resetState = {
      currentRankIndex: 0,
      currentXP: 0,
      battlesWon: 0,
      territoriesClaimed: 0
    };
    setProgression(resetState);
    persistProgression(resetState);
    setSelectedRankPreview(CANONICAL_PLAYER_RANKS[0]);
    setCombatLog([
      {
        id: `reset-${Date.now()}`,
        title: 'Career Reset',
        detail: 'Returned to Rank #0 (Recruit). All tactical operations cleared.',
        xpGain: 0
      }
    ]);
  };

  return (
    <section
      id="progression"
      className="relative py-16 md:py-24 px-4 md:px-10 bg-void-950 border-b border-gray-900 overflow-hidden"
    >
      {/* Background Ambience */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] max-w-full h-[450px] bg-gold-500/5 blur-[150px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto relative z-10 space-y-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-xs font-mono text-gold-400 uppercase tracking-[0.3em] block mb-2">
            16 CANONICAL PLAYER RANKS • SEPARATE FROM LEADER POWER LEVELS
          </span>
          <h1 className="font-serif text-3xl md:text-5xl font-extrabold text-white tracking-tight">
            PLAYER MILITARY &amp; TRANSCENDENT PROGRESSION
          </h1>
          <p className="mt-3 text-sm md:text-base text-gray-400 font-sans leading-relaxed">
            Ascend from an untested frontline <strong>Recruit</strong> to an omnipotent planetary <strong>God</strong>{' '}
            across three structured command acts and 16 canonical ranks.
          </p>

          <div className="mt-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-void-900 border border-emerald-500/30 text-[11px] font-mono text-emerald-300">
            <Info className="w-3.5 h-3.5 shrink-0 text-emerald-400" />
            <span>
              Command Rank (Recruit → God via XP) governs institutional &amp; campaign authority, distinct from Combat Power Level (Lv 0–999).
            </span>
          </div>
        </div>

        {/* 1. COMMANDER HUD + TELEMETRY PANEL */}
        <div className="rounded-2xl bg-void-900/95 border border-gold-500/30 shadow-[0_0_50px_rgba(245,158,11,0.12)] relative overflow-hidden">
          <div
            className={`absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l ${currentRank.badgeGradient} opacity-15 pointer-events-none`}
          />

          {/* Top Status Bar */}
          <div className="px-6 py-3 bg-void-950/80 border-b border-gray-800/90 flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono">
            <div className="flex items-center gap-2 text-gold-400 font-bold uppercase tracking-wider">
              <Shield className="w-3.5 h-3.5" /> Aetheria Command Terminal • Active Dossier
            </div>
            <div className="flex items-center gap-4 text-gray-400">
              <span>
                Ranks Unlocked: <strong className="text-white">{unlockedCount} / 16</strong>
              </span>
              <span>•</span>
              <span>
                Ascension: <strong className="text-emerald-400">{campaignCompletionPercent}%</strong>
              </span>
            </div>
          </div>

          <div className="p-5 sm:p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center relative z-10">
            {/* Left: Rank Crest & Title */}
            <div className="lg:col-span-5 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-5">
              <div
                className={`w-24 h-24 shrink-0 rounded-2xl bg-gradient-to-br ${currentRank.badgeGradient} flex flex-col items-center justify-center text-white border border-white/25 shadow-2xl relative`}
              >
                <span className="font-mono text-[10px] opacity-80">RANK #{currentRank.index}</span>
                <Crown className="w-9 h-9 my-1 text-gold-300 drop-shadow-md" />
                <span className="text-[9px] font-mono uppercase tracking-wider">
                  {currentRank.category.split(' ')[0]}
                </span>
              </div>

              <div className="space-y-1.5 min-w-0">
                <span className="text-[10.5px] font-mono text-gold-400 uppercase tracking-widest block">
                  Active Command Rank
                </span>
                <h2 className="font-serif text-2xl md:text-3xl font-extrabold text-white truncate">
                  {currentRank.index}. {currentRank.name}
                </h2>
                <p className="text-xs text-gray-300 font-mono">{currentRank.title}</p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  <span className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-void-950 text-emerald-400 border border-gray-800">
                    {currentRank.category}
                  </span>
                  <span className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-void-950 text-sky-300 border border-gray-800">
                    {currentRank.correspondingPowerTier}
                  </span>
                </div>
              </div>
            </div>

            {/* Center: XP Progress & 4-Stat Telemetry Grid */}
            <div className="lg:col-span-4 space-y-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-mono text-gray-300">
                  <span>
                    XP: <strong className="text-gold-400">{progression.currentXP.toLocaleString()}</strong>
                  </span>
                  <span className="text-[11px] text-gray-400">
                    {nextRank ? `Next: ${nextRank.name} (${formatCompactXP(nextRank.xpThreshold)})` : 'MAX APEX'}
                  </span>
                </div>
                <div className="w-full h-3.5 rounded-full bg-void-950 border border-gray-800 overflow-hidden p-0.5">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-gold-500 via-amber-400 to-yellow-300 transition-all duration-500 shadow-[0_0_12px_rgba(245,158,11,0.6)]"
                    style={{ width: `${xpProgressPercent}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-[10.5px] font-mono text-gray-500">
                  <span>{xpProgressPercent}% to next rank</span>
                  <span>{nextRank ? `${xpRemaining.toLocaleString()} XP needed` : 'Omnipotent Apex'}</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div className="p-2.5 rounded-xl bg-void-950/90 border border-gray-800 text-center">
                  <div className="text-[10px] font-mono text-gray-500 uppercase flex items-center justify-center gap-1">
                    <Trophy className="w-3 h-3 text-gold-400" /> Battles
                  </div>
                  <div className="font-mono font-bold text-sm text-white mt-0.5">{progression.battlesWon}</div>
                </div>
                <div className="p-2.5 rounded-xl bg-void-950/90 border border-gray-800 text-center">
                  <div className="text-[10px] font-mono text-gray-500 uppercase flex items-center justify-center gap-1">
                    <MapPin className="w-3 h-3 text-emerald-400" /> Sectors
                  </div>
                  <div className="font-mono font-bold text-sm text-white mt-0.5">
                    {progression.territoriesClaimed || 0}
                  </div>
                </div>
                <div className="p-2.5 rounded-xl bg-void-950/90 border border-gray-800 text-center">
                  <div className="text-[10px] font-mono text-gray-500 uppercase flex items-center justify-center gap-1">
                    <Flame className="w-3 h-3 text-amber-400" /> Authority
                  </div>
                  <div className="font-mono font-bold text-xs text-emerald-300 mt-1">
                    {currentRank.grantsPoliticalSovereignty ? 'Sovereign' : currentRank.isSupernaturalDesignation ? 'Divine' : 'Military'}
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Primary Command Actions */}
            <div className="lg:col-span-3 flex flex-col gap-2.5">
              <button
                onMouseEnter={playHover}
                onClick={() => handleRunOperation(BATTLE_OPERATIONS[0])}
                className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-gold-500 to-amber-600 text-void-950 font-serif font-bold text-xs uppercase tracking-wider shadow-[0_0_20px_rgba(245,158,11,0.35)] hover:brightness-110 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Swords className="w-4 h-4" /> Quick Skirmish (+2,500 XP)
              </button>

              <button
                onMouseEnter={playHover}
                onClick={() => {
                  if (nextRank) handlePromoteDirect(nextRank.index);
                }}
                disabled={!nextRank}
                className="w-full py-2.5 px-4 rounded-xl bg-void-950 border border-emerald-500/40 text-emerald-400 font-serif font-bold text-xs uppercase tracking-wider hover:bg-emerald-500/10 transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer"
              >
                <Zap className="w-3.5 h-3.5" /> {nextRank ? `Advance to ${nextRank.name}` : 'Max Rank Reached'}
              </button>

              <button
                onMouseEnter={playHover}
                onClick={handleReset}
                className="w-full py-1.5 px-4 rounded-xl text-gray-500 hover:text-red-400 text-[10px] font-mono uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" /> Reset Progression
              </button>
            </div>
          </div>
        </div>

        {/* 2. TACTICAL OPERATIONS & LIVE COMBAT FEED */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Operations Console */}
          <div className="lg:col-span-7 p-5 rounded-2xl bg-void-900/75 border border-gray-800 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-serif font-bold text-base text-white flex items-center gap-2">
                <Crosshair className="w-4 h-4 text-gold-400" /> Tactical Operations &amp; XP Missions
              </h3>
              <span className="text-[10.5px] font-mono text-gray-500 uppercase">Deploy to earn XP &amp; Sectors</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {BATTLE_OPERATIONS.map((op) => (
                <button
                  key={op.id}
                  type="button"
                  onMouseEnter={playHover}
                  onClick={() => handleRunOperation(op)}
                  className="p-3.5 rounded-xl bg-void-950/90 border border-gray-800 hover:border-gold-500/50 text-left transition-all cursor-pointer group"
                >
                  <div className="flex items-center justify-between text-[10px] font-mono text-gray-500 mb-1">
                    <span>{op.difficulty}</span>
                    <span className="text-gold-400 font-bold">+{op.xp.toLocaleString()} XP</span>
                  </div>
                  <div className="font-serif font-bold text-sm text-white group-hover:text-gold-300 flex items-center justify-between">
                    <span>{op.name}</span>
                    <ChevronRight className="w-4 h-4 text-gray-600 group-hover:text-gold-400 transition-colors" />
                  </div>
                  <div className="text-[11px] font-mono text-emerald-400/90 mt-1">
                    {op.territories > 0 ? `+${op.territories} Sector${op.territories > 1 ? 's' : ''} Claimed` : 'XP Recon Sortie'}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Live Command Log */}
          <div className="lg:col-span-5 p-5 rounded-2xl bg-void-900/75 border border-gray-800 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-serif font-bold text-base text-white flex items-center gap-2">
                <ScrollText className="w-4 h-4 text-emerald-400" /> Campaign Dispatch Log
              </h3>
              <span className="text-[10.5px] font-mono text-emerald-400">LIVE</span>
            </div>
            <div className="space-y-2 max-h-44 overflow-y-auto pr-1">
              {combatLog.map((entry) => (
                <div
                  key={entry.id}
                  className={`p-2.5 rounded-xl border text-xs ${
                    entry.promoted
                      ? 'bg-gold-500/10 border-gold-500/40'
                      : 'bg-void-950/80 border-gray-800/80'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[10.5px]">
                    <span className={entry.promoted ? 'text-gold-300 font-bold' : 'text-emerald-300 font-semibold'}>
                      {entry.title}
                    </span>
                    {entry.xpGain > 0 && <span className="text-gold-400">+{entry.xpGain.toLocaleString()} XP</span>}
                  </div>
                  <p className="text-[11px] text-gray-400 font-sans mt-0.5">{entry.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 3. STRUCTURED 3-ACT RANK HIERARCHY (OR MATRIX VIEW) */}
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-serif font-bold text-xl md:text-2xl text-white flex items-center gap-2">
                <Compass className="w-5 h-5 text-gold-400" /> The 16 Canonical Ranks — Tiered Command Tree
              </h3>
              <p className="text-xs font-mono text-gray-400 mt-0.5">
                Click any rank card to inspect its full authority charter, power tier, and unlocked tactical perks.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Act Filter Pills */}
              <div className="flex items-center gap-1 bg-void-900 border border-gray-800 rounded-xl p-1 text-[11px] font-mono">
                {[
                  { id: 'all', label: 'All Acts (16)' },
                  { id: 'act-1', label: 'Act I: Military' },
                  { id: 'act-2', label: 'Act II: Sovereign' },
                  { id: 'act-3', label: 'Act III: Divine' }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      playClick();
                      setActiveActFilter(tab.id);
                    }}
                    className={`px-2.5 py-1 rounded-lg cursor-pointer transition-colors ${
                      activeActFilter === tab.id
                        ? 'bg-gold-500 text-void-950 font-bold'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* View Mode Switch */}
              <div className="flex items-center gap-1 bg-void-900 border border-gray-800 rounded-xl p-1 text-[11px] font-mono">
                <button
                  type="button"
                  onClick={() => {
                    playClick();
                    setViewMode('tree');
                  }}
                  className={`px-2.5 py-1 rounded-lg cursor-pointer ${
                    viewMode === 'tree' ? 'bg-emerald-500/20 text-emerald-300 font-bold' : 'text-gray-400'
                  }`}
                >
                  Tree View
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playClick();
                    setViewMode('matrix');
                  }}
                  className={`px-2.5 py-1 rounded-lg cursor-pointer ${
                    viewMode === 'matrix' ? 'bg-emerald-500/20 text-emerald-300 font-bold' : 'text-gray-400'
                  }`}
                >
                  Table Matrix
                </button>
              </div>
            </div>
          </div>

          {viewMode === 'tree' ? (
            <div className="space-y-6">
              {visibleActs.map((act) => {
                const actRanks = act.indices.map((idx) => CANONICAL_PLAYER_RANKS[idx]);
                return (
                  <div
                    key={act.id}
                    className={`p-5 md:p-6 rounded-2xl bg-void-900/70 border ${act.borderClass} space-y-4`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-gray-800/80">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold border ${act.badgeClass}`}>
                            {act.roman}
                          </span>
                          <h4 className="font-serif font-bold text-lg text-white">{act.title}</h4>
                        </div>
                        <p className="text-xs text-gray-400 font-sans mt-1">{act.subtitle}</p>
                      </div>
                      <span className="text-[11px] font-mono text-gray-400">
                        {actRanks.filter((r) => progression.currentRankIndex >= r.index).length} / {actRanks.length} Unlocked
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
                      {actRanks.map((rank) => {
                        const isCurrent = progression.currentRankIndex === rank.index;
                        const isUnlocked = progression.currentRankIndex >= rank.index;
                        const isSelected = selectedRankPreview.index === rank.index;

                        return (
                          <button
                            key={rank.index}
                            type="button"
                            onMouseEnter={playHover}
                            onClick={() => {
                              playClick();
                              setSelectedRankPreview(rank);
                            }}
                            className={`p-4 rounded-xl border text-left transition-all duration-200 relative cursor-pointer flex flex-col justify-between gap-3 ${
                              isCurrent
                                ? 'bg-void-900 border-gold-400 ring-2 ring-gold-400/40 shadow-[0_0_24px_rgba(245,158,11,0.3)]'
                                : isSelected
                                ? 'bg-void-900 border-emerald-400 shadow-[0_0_16px_rgba(16,185,129,0.2)]'
                                : isUnlocked
                                ? 'bg-void-950/90 border-gray-700/80 hover:border-gold-500/40'
                                : 'bg-void-950/50 border-gray-800/70 opacity-75 hover:opacity-100 hover:border-gray-700'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span
                                className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                                  isCurrent
                                    ? 'bg-gold-500 text-void-950'
                                    : isUnlocked
                                    ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                                    : 'bg-void-900 text-gray-500 border border-gray-800'
                                }`}
                              >
                                RANK #{rank.index}
                              </span>

                              <span className="flex items-center gap-1 text-[10px] font-mono">
                                {isCurrent ? (
                                  <span className="text-gold-400 font-bold flex items-center gap-1">
                                    <span className="w-2 h-2 rounded-full bg-gold-400 animate-pulse" /> ACTIVE
                                  </span>
                                ) : isUnlocked ? (
                                  <Unlock className="w-3.5 h-3.5 text-emerald-400" />
                                ) : (
                                  <Lock className="w-3.5 h-3.5 text-gray-600" />
                                )}
                              </span>
                            </div>

                            <div>
                              <div className="font-serif font-extrabold text-base text-white">{rank.name}</div>
                              <div className="text-[11px] font-mono text-gray-400 truncate">{rank.title}</div>
                            </div>

                            <div className="pt-2 border-t border-gray-800/80 flex items-center justify-between text-[10.5px] font-mono">
                              <span className="text-gold-400 font-bold">{formatCompactXP(rank.xpThreshold)}</span>
                              <span className="text-gray-500 truncate max-w-[130px]">
                                {rank.grantsPoliticalSovereignty
                                  ? 'Political Crown'
                                  : rank.isSupernaturalDesignation
                                  ? 'Transcendent'
                                  : 'Military'}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            /* Full 16-Rank Structured Comparison Table */
            <div className="rounded-2xl bg-void-900/80 border border-gray-800 overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-void-950 border-b border-gray-800 text-[10.5px] font-mono uppercase text-gray-400">
                    <th className="py-3 px-4">#</th>
                    <th className="py-3 px-4">Rank &amp; Title</th>
                    <th className="py-3 px-4">Act / Category</th>
                    <th className="py-3 px-4">XP Threshold</th>
                    <th className="py-3 px-4">Power Tier</th>
                    <th className="py-3 px-4">Sovereignty</th>
                    <th className="py-3 px-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800/70">
                  {CANONICAL_PLAYER_RANKS.filter((r) =>
                    activeActFilter === 'all'
                      ? true
                      : RANK_ACTS.find((a) => a.id === activeActFilter)?.indices.includes(r.index)
                  ).map((rank) => {
                    const isCurrent = progression.currentRankIndex === rank.index;
                    const isUnlocked = progression.currentRankIndex >= rank.index;
                    const isSelected = selectedRankPreview.index === rank.index;
                    return (
                      <tr
                        key={rank.index}
                        onClick={() => {
                          playClick();
                          setSelectedRankPreview(rank);
                        }}
                        className={`cursor-pointer transition-colors ${
                          isSelected
                            ? 'bg-gold-500/10'
                            : 'hover:bg-void-950/70'
                        }`}
                      >
                        <td className="py-3 px-4 font-mono font-bold text-gold-400">#{rank.index}</td>
                        <td className="py-3 px-4">
                          <div className="font-serif font-bold text-white">{rank.name}</div>
                          <div className="text-[11px] font-mono text-gray-400">{rank.title}</div>
                        </td>
                        <td className="py-3 px-4 font-mono text-[11px] text-gray-300">{rank.category}</td>
                        <td className="py-3 px-4 font-mono text-gold-300">{rank.xpThreshold.toLocaleString()} XP</td>
                        <td className="py-3 px-4 font-mono text-[11px] text-sky-300">{rank.correspondingPowerTier}</td>
                        <td className="py-3 px-4 font-mono text-[11px]">
                          {rank.grantsPoliticalSovereignty ? (
                            <span className="text-emerald-400">Sovereign</span>
                          ) : rank.isSupernaturalDesignation ? (
                            <span className="text-purple-300">Non-Mortal</span>
                          ) : (
                            <span className="text-gray-500">Military Only</span>
                          )}
                        </td>
                        <td className="py-3 px-4 font-mono text-[10.5px]">
                          {isCurrent ? (
                            <span className="px-2 py-0.5 rounded bg-gold-500 text-void-950 font-bold">ACTIVE</span>
                          ) : isUnlocked ? (
                            <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">UNLOCKED</span>
                          ) : (
                            <span className="px-2 py-0.5 rounded bg-void-950 text-gray-500">LOCKED</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* 4. SELECTED RANK DEEP INSPECTOR (GAME CHARACTER SHEET FORMAT) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedRankPreview.index}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="p-6 md:p-8 rounded-2xl bg-void-900/90 border border-gray-800 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            <div className="lg:col-span-8 space-y-5">
              <div className="flex items-center gap-2.5 flex-wrap">
                <span className="px-3 py-1 rounded-full text-xs font-mono font-bold uppercase bg-gold-500/20 text-gold-400 border border-gold-500/30">
                  Rank #{selectedRankPreview.index} of 15
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-mono bg-void-950 text-gray-300 border border-gray-800">
                  {selectedRankPreview.category}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/25">
                  Requires {selectedRankPreview.xpThreshold.toLocaleString()} XP
                </span>
              </div>

              <div>
                <h3 className="font-serif text-3xl font-extrabold text-white">
                  {selectedRankPreview.name}{' '}
                  <span className="text-gray-400 font-normal text-xl">— {selectedRankPreview.title}</span>
                </h3>
                <p className="mt-2 text-sm text-gray-300 font-sans leading-relaxed">
                  {selectedRankPreview.loreDescription}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="p-4 rounded-xl bg-void-950 border border-gray-800 space-y-2">
                  <span className="text-[10px] font-mono text-gray-500 uppercase block">
                    Command Authority &amp; Classification
                  </span>
                  <p className="text-xs text-gold-300 font-serif font-semibold leading-relaxed">
                    {selectedRankPreview.commandAuthority}
                  </p>
                  <div className="pt-1 flex flex-wrap gap-1.5 text-[10px] font-mono">
                    <span
                      className={`px-2 py-0.5 rounded border ${
                        selectedRankPreview.grantsPoliticalSovereignty
                          ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35'
                          : 'bg-void-900 text-gray-400 border-gray-700'
                      }`}
                    >
                      {selectedRankPreview.grantsPoliticalSovereignty
                        ? 'Confers Political Mandate'
                        : 'No Political Sovereignty'}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded border ${
                        selectedRankPreview.isSupernaturalDesignation
                          ? 'bg-purple-500/15 text-purple-300 border-purple-500/35'
                          : 'bg-void-900 text-sky-300 border-gray-700'
                      }`}
                    >
                      {selectedRankPreview.authorityClass}
                    </span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-void-950 border border-gray-800 space-y-2">
                  <span className="text-[10px] font-mono text-emerald-400 uppercase block">
                    Power Tier &amp; Canon Constraint
                  </span>
                  <p className="text-xs font-mono text-white font-semibold">
                    {selectedRankPreview.correspondingPowerTier}
                  </p>
                  <p className="text-[11px] text-gray-400 font-sans leading-relaxed">
                    {selectedRankPreview.loreConstraintNote}
                  </p>
                </div>
              </div>

              {/* Tactical Perks / Skill Slots */}
              <div>
                <span className="text-[10px] font-mono text-gray-500 uppercase block mb-2.5 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-gold-400" /> Tactical Command Perks &amp; Privileges
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {selectedRankPreview.tacticalPerks.map((perk, i) => (
                    <div
                      key={i}
                      className="p-3 rounded-xl bg-void-950 border border-gray-800 space-y-1"
                    >
                      <div className="flex items-center justify-between text-[9.5px] font-mono text-gray-500">
                        <span>SKILL SLOT 0{i + 1}</span>
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      </div>
                      <div className="text-xs font-serif font-semibold text-gray-200">{perk}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Action / Promotion Preview */}
            <div className="lg:col-span-4 flex flex-col items-center justify-center p-6 rounded-2xl bg-void-950 border border-gray-800 text-center space-y-4">
              <div
                className={`w-24 h-24 rounded-2xl bg-gradient-to-br ${selectedRankPreview.badgeGradient} flex flex-col items-center justify-center text-white border border-white/25 shadow-2xl`}
              >
                <Award className="w-10 h-10 text-gold-300" />
                <span className="text-[9px] font-mono uppercase mt-1 opacity-80">
                  #{selectedRankPreview.index}
                </span>
              </div>

              <div>
                <span className="text-[10px] font-mono text-gray-500 uppercase block">Progression Status</span>
                <div className="mt-2">
                  {progression.currentRankIndex === selectedRankPreview.index ? (
                    <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-gold-500/20 text-gold-300 border border-gold-500/40">
                      Currently Active Rank
                    </span>
                  ) : progression.currentRankIndex > selectedRankPreview.index ? (
                    <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                      Rank Achieved
                    </span>
                  ) : (
                    <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-gray-800 text-gray-300 border border-gray-700">
                      Locked • {(selectedRankPreview.xpThreshold - progression.currentXP).toLocaleString()} XP Left
                    </span>
                  )}
                </div>
              </div>

              <button
                onMouseEnter={playHover}
                onClick={() => handlePromoteDirect(selectedRankPreview.index)}
                className="w-full py-2.5 px-4 rounded-xl bg-void-900 border border-gold-500/40 text-gold-400 font-serif font-bold text-xs uppercase tracking-wider hover:bg-gold-500/10 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                Set Active Rank to {selectedRankPreview.name}
              </button>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* 4. CLOUD SYNC & TOP COMMANDERS LEADERBOARD */}
        <div className="p-6 rounded-2xl bg-void-900/85 border border-gray-800 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-800/80 pb-3">
            <div>
              <h3 className="font-serif font-bold text-lg text-white flex items-center gap-2">
                <Trophy className="w-4 h-4 text-gold-400" /> Top Commanders Leaderboard
              </h3>
              <p className="text-xs text-gray-400 font-sans mt-0.5">
                {user
                  ? cloudSynced
                    ? `Cloud-synced as ${user.username}. Every battle XP update persists to PostgreSQL.`
                    : `Signed in as ${user.username}. Ready to sync command telemetry.`
                  : 'Playing in local guest mode. Sign in to record your rank on the live commander leaderboard.'}
              </p>
            </div>
            {!user && (
              <button
                type="button"
                onClick={() => openAuthModal('login')}
                className="px-4 py-2 rounded-xl bg-gold-500 text-void-950 font-mono text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                Sign In to Sync Rank
              </button>
            )}
          </div>

          {leaderboard.length === 0 ? (
            <p className="text-xs font-mono text-gray-500 py-2">
              No commander records synced yet. Sign in and run a tactical operation to claim Rank #1!
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {leaderboard.map((entry, idx) => {
                const r = CANONICAL_PLAYER_RANKS[entry.currentRankIndex] || CANONICAL_PLAYER_RANKS[0];
                return (
                  <div
                    key={`${entry.username}-${idx}`}
                    className="p-3.5 rounded-xl bg-void-950 border border-gray-800 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-7 h-7 rounded-lg bg-gold-500/15 border border-gold-500/35 text-gold-300 font-mono text-xs font-bold flex items-center justify-center shrink-0">
                        #{idx + 1}
                      </span>
                      <div className="min-w-0">
                        <div className="font-serif font-bold text-sm text-white truncate">{entry.username}</div>
                        <div className="text-[11px] font-mono text-emerald-400 truncate">
                          Rank #{r.index}: {r.name}
                        </div>
                      </div>
                    </div>
                    <div className="text-right font-mono text-[11px] shrink-0">
                      <div className="text-gold-300 font-bold">{Number(entry.currentXP || 0).toLocaleString()} XP</div>
                      <div className="text-gray-500">
                        {entry.battlesWon} Battles • {entry.territoriesClaimed} Sectors
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
