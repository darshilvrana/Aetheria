import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { EMPIRES_DATA, getLeaderById, getKingdomById } from '../data/worldData.js';
import { CONTINENTS_DATA, getContinentName } from '../data/continents.js';
import { getPowerClassification, getExistenceStatusMeta } from '../data/powerSystem.js';
import { getGlobalLeaderRankMap } from '../data/legendaryRosters.js';
import { useAudioContext } from '../context/AudioContext.jsx';
import { 
  Building2, 
  Crown, 
  ChevronRight, 
  Layers
} from 'lucide-react';

export function EmpiresPage() {
  const [selectedContinent, setSelectedContinent] = useState('all');
  const { playHover, playClick } = useAudioContext();

  useEffect(() => {
    document.title = 'The 7 Empires of Aetheria | Imperial Hegemonies';
  }, []);

  const filteredEmpires = EMPIRES_DATA.filter((emp) => {
    return selectedContinent === 'all' || emp.continentId === selectedContinent;
  });

  return (
    <main className="min-h-screen bg-void-950 text-white pt-24 pb-20 px-4 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-400 text-xs font-mono font-bold">
            <Building2 className="w-3.5 h-3.5" /> IMPERIAL HEGEMONIES OF AETHERIA
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight">
            THE 7 EMPIRES
          </h1>
          <p className="text-sm sm:text-base text-gray-300 font-sans leading-relaxed">
            Spanning multiple vassal kingdoms, these continent-spanning empires represent the pinnacle of political authority, military mobilization, and imperial law.
          </p>

          {/* Continent Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            <button
              onClick={() => {
                playClick();
                setSelectedContinent('all');
              }}
              className={`px-4 py-1.5 rounded-full text-xs font-serif font-bold transition-all cursor-pointer ${
                selectedContinent === 'all'
                  ? 'bg-gold-500 text-void-950 shadow-[0_0_15px_rgba(245,158,11,0.4)]'
                  : 'bg-void-900 border border-gray-800 text-gray-400 hover:text-gray-200'
              }`}
            >
              All Empires (7)
            </button>
            {CONTINENTS_DATA.map((c) => (
              <button
                key={c.id}
                onClick={() => {
                  playClick();
                  setSelectedContinent(c.id);
                }}
                className={`px-4 py-1.5 rounded-full text-xs font-serif font-bold transition-all cursor-pointer ${
                  selectedContinent === c.id
                    ? 'bg-emerald-500 text-void-950 shadow-[0_0_15px_rgba(0,255,157,0.4)]'
                    : 'bg-void-900 border border-gray-800 text-gray-400 hover:text-gray-200'
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>
        </div>

        {/* Empires Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredEmpires.map((empire, idx) => {
            const emperor = getLeaderById(empire.emperorLeaderId);
            const continent = CONTINENTS_DATA.find((c) => c.id === empire.continentId);

            return (
              <motion.div
                key={empire.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="p-6 md:p-8 rounded-3xl bg-void-900 border border-gray-800 hover:border-gold-500/50 transition-all duration-300 flex flex-col justify-between group shadow-xl relative overflow-hidden"
              >
                {/* Accent glow corner */}
                <div 
                  className="absolute -top-12 -right-12 w-32 h-32 rounded-full blur-2xl opacity-20 pointer-events-none transition-opacity group-hover:opacity-40"
                  style={{ backgroundColor: empire.bannerColor }}
                />

                <div className="relative z-10">
                  {/* Header Row */}
                  <div className="flex items-center justify-between mb-4">
                    <span 
                      className="text-xs font-mono px-3 py-1 rounded-full border font-bold"
                      style={{ 
                        backgroundColor: `${empire.bannerColor}15`, 
                        borderColor: `${empire.bannerColor}40`,
                        color: empire.bannerColor 
                      }}
                    >
                      {continent?.name || getContinentName(empire.continentId)}
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-void-950 border border-gray-800 text-gray-400">
                      {empire.diplomaticStatus}
                    </span>
                  </div>

                  <h3 className="font-serif font-extrabold text-2xl text-white group-hover:text-gold-300 transition-colors mb-1">
                    {empire.name}
                  </h3>
                  <p className="text-xs font-mono text-gray-400 mb-4">{empire.title}</p>

                  <p className="text-xs text-gray-300 font-sans leading-relaxed mb-6 line-clamp-3">
                    {empire.description}
                  </p>

                  {/* Emperor Spotlight */}
                  {emperor && (() => {
                    const empPower = getPowerClassification(emperor.powerLevel);
                    const empStatus = getExistenceStatusMeta(emperor.existenceStatus || 'Alive');
                    const empRank = getGlobalLeaderRankMap().get(emperor.id);
                    return (
                      <div className="p-3.5 rounded-2xl bg-void-950 border border-gray-800 mb-4 text-xs font-sans">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="text-[10px] font-mono text-gray-500 uppercase">
                            Reigning Emperor {empRank ? `(#${empRank.globalRank})` : ''}
                          </span>
                          <div className="flex items-center gap-1.5">
                            <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded border ${empStatus.badgeClass}`}>
                              {empStatus.label}
                            </span>
                            <span className="font-mono text-xs font-bold text-gold-400">
                              Lv {emperor.powerLevel} <span className="text-[10px] font-normal" style={{ color: empPower.badgeColor }}>• {empPower.shortName}</span>
                            </span>
                          </div>
                        </div>
                        <div className="font-serif font-bold text-gray-100 flex items-center gap-1.5">
                          <Crown className="w-3.5 h-3.5 text-gold-400" /> {emperor.name}
                        </div>
                        <div className="text-[10px] font-mono text-gray-400 mt-0.5">{emperor.title}</div>
                      </div>
                    );
                  })()}

                  {/* Member Kingdoms Quick Summary */}
                  <div className="mb-6">
                    <div className="flex items-center justify-between text-xs font-mono text-gray-400 mb-2">
                      <span className="flex items-center gap-1">
                        <Layers className="w-3.5 h-3.5 text-emerald-400" /> Member Kingdoms:
                      </span>
                      <strong className="text-gray-200">{empire.memberKingdomIds.length} Realms</strong>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {empire.memberKingdomIds.slice(0, 4).map((kId) => {
                        const memberK = getKingdomById(kId);
                        return (
                          <span
                            key={kId}
                            className="text-[10px] font-mono px-2 py-0.5 rounded bg-void-950 border border-gray-800/80 text-gray-300 truncate max-w-[130px]"
                          >
                            {memberK ? memberK.name : kId}
                          </span>
                        );
                      })}
                      {empire.memberKingdomIds.length > 4 && (
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-void-950 border border-gray-800/80 text-gray-500">
                          +{empire.memberKingdomIds.length - 4} more
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="relative z-10 pt-4 border-t border-gray-800/80">
                  <div className="flex items-center justify-between text-xs font-mono text-gray-400 mb-4">
                    <span>Territory: <strong className="text-gray-200">{empire.territory}</strong></span>
                    <span>Mil: <strong className="text-gold-400">{empire.militaryStrength}/100</strong></span>
                  </div>

                  <Link
                    to={`/empires/${empire.id}`}
                    onMouseEnter={playHover}
                    onClick={playClick}
                    className="w-full py-3 rounded-xl bg-void-950 border border-gray-800 group-hover:border-gold-500 text-gray-200 group-hover:text-gold-400 font-serif font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 shadow-md"
                  >
                    Enter Imperial Realm <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
