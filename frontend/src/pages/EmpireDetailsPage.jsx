import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  getEmpireById, 
  getLeaderById, 
  getKingdomById 
} from '../data/worldData.js';
import { CONTINENTS_DATA, getContinentName } from '../data/continents.js';
import { getPowerClassification, getExistenceStatusMeta } from '../data/powerSystem.js';
import { getGlobalLeaderRankMap } from '../data/legendaryRosters.js';
import { resolveEmpireDossier } from '../data/worldGraph.js';
import { useAudioContext } from '../context/AudioContext.jsx';
import { 
  Building2, 
  Crown, 
  MapPin, 
  ArrowLeft, 
  ChevronRight, 
  ExternalLink,
  Sparkles,
  Globe,
  Layers
} from 'lucide-react';

export function EmpireDetailsPage() {
  const { id } = useParams();
  const { playHover, playClick } = useAudioContext();

  const empire = getEmpireById(id);

  useEffect(() => {
    if (empire) {
      document.title = `${empire.name} | The 7 Empires of Aetheria`;
    } else {
      document.title = 'Empire Not Found | Aetheria';
    }
  }, [empire]);

  if (!empire) {
    return (
      <main className="min-h-screen bg-void-950 text-white pt-32 pb-20 px-4 text-center">
        <div className="max-w-md mx-auto p-8 rounded-2xl bg-void-900 border border-gray-800">
          <Building2 className="w-12 h-12 text-gold-400 mx-auto mb-4" />
          <h1 className="font-serif text-2xl font-bold mb-2">Empire Not Found</h1>
          <p className="text-xs text-gray-400 mb-6">No imperial hegemony matching ID "{id}" was discovered in the world archives.</p>
          <Link
            to="/empires"
            className="px-6 py-2.5 rounded-full bg-gold-500 text-void-950 font-serif font-bold text-xs uppercase"
          >
            Return to Empires Directory
          </Link>
        </div>
      </main>
    );
  }

  const emperor = empire.emperorLeaderId ? getLeaderById(empire.emperorLeaderId) : null;
  const continent = CONTINENTS_DATA.find((c) => c.id === empire.continentId);
  const emperorPowerInfo = emperor ? getPowerClassification(emperor.powerLevel) : null;
  const emperorStatusMeta = emperor ? getExistenceStatusMeta(emperor.existenceStatus || 'Alive') : null;
  const emperorRankMeta = emperor ? getGlobalLeaderRankMap().get(emperor.id) : null;
  const empireDossier = resolveEmpireDossier(empire.id);

  return (
    <main className="min-h-screen bg-void-950 text-white pt-24 pb-20 px-4 md:px-12">
      <div className="max-w-6xl mx-auto">
        {/* Navigation Breadcrumb Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-gray-800">
          <div className="flex items-center gap-2 text-xs font-mono text-gray-400">
            <Link
              to="/empires"
              onMouseEnter={playHover}
              onClick={playClick}
              className="inline-flex items-center gap-1.5 hover:text-gold-400 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> All Empires
            </Link>
            <span>/</span>
            <Link
              to="/world"
              onMouseEnter={playHover}
              onClick={playClick}
              className="hover:text-emerald-400 transition-colors capitalize"
            >
              {continent ? continent.name : getContinentName(empire.continentId)}
            </Link>
            <span>/</span>
            <span className="text-gold-400 font-bold">{empire.name}</span>
          </div>

          <span className="text-xs font-mono px-3 py-1 rounded-full bg-void-900 border border-gray-800 text-gold-400">
            Status: {empire.diplomaticStatus}
          </span>
        </div>

        {/* Hero Header */}
        <div className="p-8 md:p-12 rounded-3xl bg-void-900 border border-gray-800 relative overflow-hidden mb-12 shadow-2xl">
          <div 
            className="absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl pointer-events-none opacity-20"
            style={{ backgroundColor: empire.bannerColor }}
          />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono">
                <span 
                  className="px-3 py-1 rounded-full border font-bold flex items-center gap-1.5"
                  style={{ 
                    backgroundColor: `${empire.bannerColor}20`, 
                    borderColor: empire.bannerColor,
                    color: empire.bannerColor 
                  }}
                >
                  <Building2 className="w-3.5 h-3.5" /> Imperial Hegemony
                </span>
                <span className="text-gray-400">Continent of {continent?.name}</span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight">
                {empire.name}
              </h1>

              <p className="text-base font-mono text-gold-400">
                {empire.title}
              </p>

              <div className="flex flex-wrap items-center gap-6 text-xs font-mono text-gray-300 pt-2">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-emerald-400" /> Capital: <strong>{empire.capitalCity}</strong>
                </span>
                <span className="flex items-center gap-1.5">
                  <Globe className="w-4 h-4 text-sky-400" /> Authority: <strong>{empire.rulingAuthority}</strong>
                </span>
              </div>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-2 gap-3 p-4 rounded-2xl bg-void-950/80 border border-gray-800 text-center shrink-0">
              <div className="p-3">
                <span className="text-[10px] font-mono text-gray-500 uppercase block">Total Territory</span>
                <span className="font-serif font-bold text-sm text-gray-200">{empire.territory}</span>
              </div>
              <div className="p-3">
                <span className="text-[10px] font-mono text-gray-500 uppercase block">Imperial Military</span>
                <span className="font-serif font-bold text-sm text-gold-400">{empire.militaryStrength}/100</span>
              </div>
              <div className="col-span-2 p-2 border-t border-gray-800/80">
                <span className="text-[10px] font-mono text-gray-500 uppercase block">Member Realms</span>
                <span className="font-serif font-bold text-sm text-emerald-400">{empire.memberKingdomIds.length} Allied Kingdoms</span>
              </div>
            </div>
          </div>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Main Column: Lore & Member Kingdoms */}
          <div className="lg:col-span-2 space-y-8">
            {/* Overview */}
            <div className="p-6 md:p-8 rounded-2xl bg-void-900 border border-gray-800">
              <h2 className="font-serif font-bold text-xl text-white mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-gold-400" /> Imperial Mandate & Chronicle
              </h2>
              <p className="text-sm sm:text-base text-gray-300 font-sans leading-relaxed">
                {empire.description}
              </p>
            </div>

            {/* Member Kingdoms List */}
            <div className="p-6 md:p-8 rounded-2xl bg-void-900 border border-gray-800 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="font-serif font-bold text-xl text-white flex items-center gap-2">
                  <Layers className="w-5 h-5 text-emerald-400" /> Member Vassal & Allied Kingdoms
                </h2>
                <span className="text-xs font-mono text-gray-400">
                  {empire.memberKingdomIds.length} Constituent Realms
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {empire.memberKingdomIds.map((kId) => {
                  const memberKingdom = getKingdomById(kId);
                  if (!memberKingdom) return null;
                  const kRuler = getLeaderById(memberKingdom.rulerLeaderId);

                  return (
                    <Link
                      key={kId}
                      to={`/kingdoms/${kId}`}
                      onMouseEnter={playHover}
                      onClick={playClick}
                      className="p-4 rounded-xl bg-void-950 border border-gray-800 hover:border-gold-500/50 transition-all duration-300 group flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between text-[10px] font-mono text-gray-400 mb-1">
                          <span>{memberKingdom.governmentType}</span>
                          <span className="text-gold-400 font-bold">Mil: {memberKingdom.militaryStrength}</span>
                        </div>
                        <h4 className="font-serif font-bold text-base text-white group-hover:text-gold-300 transition-colors">
                          {memberKingdom.name}
                        </h4>
                        <p className="text-xs text-gray-400 font-sans line-clamp-2 mt-1">
                          {memberKingdom.description}
                        </p>
                      </div>

                      <div className="pt-3 mt-3 border-t border-gray-800/60 flex items-center justify-between text-xs font-mono">
                        <span className="text-gray-400 truncate">Ruler: {kRuler?.name || 'Monarch'}</span>
                        <ChevronRight className="w-4 h-4 text-gray-500 group-hover:text-gold-400 transition-colors shrink-0" />
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Imperial Wars & Historical Era Appearances */}
            {empireDossier && (empireDossier.wars.length > 0 || empireDossier.eraEvents.length > 0) && (
              <div className="p-6 md:p-8 rounded-2xl bg-void-900 border border-gray-800 space-y-5">
                <h2 className="font-serif font-bold text-xl text-white flex items-center gap-2">
                  <Crown className="w-5 h-5 text-gold-400" /> Imperial Wars &amp; Historical Chronology
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-sans">
                  {empireDossier.wars.length > 0 && (
                    <div className="p-4 rounded-xl bg-void-950 border border-red-500/25 space-y-2">
                      <span className="text-[10px] font-mono uppercase font-bold text-red-400 block">Imperial Belligerency</span>
                      {empireDossier.wars.map((w) => (
                        <Link key={w.id} to="/wars" className="block text-gray-200 hover:text-gold-300">
                          • <strong className="text-white">{w.name}</strong> ({w.startDate} – {w.endDate}) — {w.status}
                        </Link>
                      ))}
                    </div>
                  )}
                  {empireDossier.eraEvents.length > 0 && (
                    <div className="p-4 rounded-xl bg-void-950 border border-gold-500/25 space-y-2">
                      <span className="text-[10px] font-mono uppercase font-bold text-gold-400 block">Historical Era Events</span>
                      {empireDossier.eraEvents.map((ev) => (
                        <Link key={ev.id} to="/timeline" className="block text-gray-200 hover:text-gold-300">
                          • [{ev.eraRoman} • {ev.date}] {ev.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Emperor Profile */}
          <div className="space-y-8">
            {emperor ? (
              <div className="p-6 rounded-2xl bg-void-900 border border-gray-800 space-y-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-gold-400 font-bold uppercase tracking-wider">
                    Reigning Emperor
                  </span>
                  {emperorPowerInfo && (
                    <span 
                      className="text-[10px] font-mono px-2 py-0.5 rounded font-black border"
                      style={{ 
                        backgroundColor: `${emperorPowerInfo.badgeColor}20`,
                        color: emperorPowerInfo.badgeColor,
                        borderColor: `${emperorPowerInfo.badgeColor}40`
                      }}
                    >
                      {emperorPowerInfo.classification}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-4">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${emperor.avatarGradient} flex items-center justify-center font-serif font-black text-2xl text-white shadow-xl shrink-0`}>
                    {emperor.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-serif font-extrabold text-xl text-white">
                      {emperor.name}
                    </h3>
                    <p className="text-xs font-mono text-emerald-400">{emperor.title}</p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-void-950 border border-gray-800 space-y-2 text-xs font-mono">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Combat Power:</span>
                    <span className="font-bold text-gold-400">
                      Lv {emperor.powerLevel} / 999 {emperorRankMeta ? `(Rank #${emperorRankMeta.globalRank})` : ''}
                    </span>
                  </div>
                  {emperorPowerInfo && (
                    <div className="flex justify-between">
                      <span className="text-gray-400">Classification:</span>
                      <span className="font-bold" style={{ color: emperorPowerInfo.badgeColor }}>{emperorPowerInfo.classification}</span>
                    </div>
                  )}
                  {emperorStatusMeta && (
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400">Existence Status:</span>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full border font-bold ${emperorStatusMeta.badgeClass}`}>
                        {emperorStatusMeta.label}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-gray-400">Imperial Weapon:</span>
                    <span className="text-gray-200 truncate ml-2">{emperor.weapon}</span>
                  </div>
                  <div className="border-t border-gray-800/60 pt-2">
                    <span className="text-gray-500 text-[10px] uppercase block mb-1">Destructive Potential</span>
                    <span className="text-[11px] text-gray-300 font-sans block leading-tight">
                      {emperor.destructiveTier}
                    </span>
                  </div>
                  {emperor.powerRationale && (
                    <div className="border-t border-gray-800/60 pt-2">
                      <span className="text-gray-500 text-[10px] uppercase block mb-1">Lore Rationale &amp; Independence</span>
                      <span className="text-[11px] text-gray-400 font-sans block leading-relaxed">
                        {emperor.powerRationale} Note: Political sovereignty (&ldquo;Emperor&rdquo;) is distinct from Emperor-Tier classification (Lv 101–249).
                      </span>
                    </div>
                  )}
                </div>

                <div>
                  <span className="text-[10px] font-mono text-gray-500 uppercase block mb-2">Imperial Strengths</span>
                  <div className="flex flex-wrap gap-1">
                    {emperor.strengths.map((str, idx) => (
                      <span key={idx} className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        ✓ {str}
                      </span>
                    ))}
                  </div>
                </div>

                <Link
                  to={`/supremes/${emperor.id}`}
                  onMouseEnter={playHover}
                  onClick={playClick}
                  className="w-full py-3 rounded-xl bg-void-950 border border-gray-800 hover:border-gold-500 text-gray-200 hover:text-gold-400 font-serif font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 shadow-md"
                >
                  View Emperor Dossier <ExternalLink className="w-3.5 h-3.5" />
                </Link>
              </div>
            ) : (
              <div className="p-6 rounded-2xl bg-void-900 border border-gray-800 text-center text-gray-400 text-xs">
                No Emperor data registered
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
