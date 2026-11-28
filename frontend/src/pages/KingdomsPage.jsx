import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  KINGDOMS_DATA, 
  LEADERS_DATA
} from '../data/worldData.js';
import { CONTINENTS_DATA, getContinentName } from '../data/continents.js';
import { getPowerClassification, getExistenceStatusMeta } from '../data/powerSystem.js';
import { getKingdomLegendaryRoster, getGlobalLeaderRankMap } from '../data/legendaryRosters.js';
import { useAudioContext } from '../context/AudioContext.jsx';
import { 
  Crown, 
  Search, 
  ChevronRight,
  Globe,
  Landmark,
  Shield
} from 'lucide-react';
import { AetheriaSelect } from '../components/ui/AetheriaSelect.jsx';

const LEADER_BY_ID = new Map(LEADERS_DATA.map((l) => [l.id, l]));
const GOVERNMENT_TYPES = [
  'Constitutional Monarchy',
  'Absolute Monarchy',
  'Democratic Republic',
  'Military Dictatorship',
  'Arch-Theocracy',
  'Imperial Oligarchy',
  'Federated Guild Republic',
  'Magocratic Technocracy',
];

export function KingdomsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedContinent, setSelectedContinent] = useState('all');
  const [selectedGov, setSelectedGov] = useState('all');
  const [selectedPowerFilter, setSelectedPowerFilter] = useState('all');
  const { playHover, playClick } = useAudioContext();

  useEffect(() => {
    document.title = '52 Sovereign Kingdoms Directory | Aetheria OneWar';
  }, []);

  const filteredKingdoms = useMemo(() => {
    const q = searchQuery.toLowerCase();
    return KINGDOMS_DATA.filter((k) => {
      const leader = LEADER_BY_ID.get(k.rulerLeaderId);
      const roster = getKingdomLegendaryRoster(k.id);
      const contName = getContinentName(k.continentId).toLowerCase();
      const matchesSearch =
        !q ||
        k.name.toLowerCase().includes(q) ||
        k.capital.toLowerCase().includes(q) ||
        contName.includes(q) ||
        (leader && leader.name.toLowerCase().includes(q)) ||
        k.resources.some((r) => r.toLowerCase().includes(q));

      const matchesContinent = selectedContinent === 'all' || k.continentId === selectedContinent;
      const matchesGov = selectedGov === 'all' || k.governmentType === selectedGov;
      let matchesPower = true;
      if (selectedPowerFilter === 'has-legend') {
        matchesPower = (roster?.establishedCount || 0) > 0;
      } else if (selectedPowerFilter === 'missing-lore') {
        matchesPower = (roster?.establishedCount || 0) === 0;
      } else if (selectedPowerFilter === 'legendary-ruler') {
        matchesPower = (leader?.powerLevel || 0) >= 90;
      } else if (selectedPowerFilter === 'dormant-ruler') {
        matchesPower = leader?.existenceStatus === 'Dormant';
      }

      return matchesSearch && matchesContinent && matchesGov && matchesPower;
    });
  }, [searchQuery, selectedContinent, selectedGov, selectedPowerFilter]);

  return (
    <main className="min-h-screen bg-void-950 text-white pt-24 pb-20 px-4 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-mono text-gold-400 uppercase tracking-[0.3em] block mb-2">
            CANONICAL GEOPOLITICAL REGISTRY
          </span>
          <h1 className="font-serif text-3xl md:text-5xl font-extrabold text-white">
            THE 52 SOVEREIGN KINGDOMS
          </h1>
          <p className="mt-4 text-sm md:text-base text-gray-400 font-sans leading-relaxed">
            Explore the geopolitical boundaries, rulers, populations, resources, and military powers across all 7 continents of Aetheria.
          </p>

          <div className="mt-6 inline-flex items-center gap-3 px-4 py-2 rounded-full bg-void-900 border border-gray-800 text-xs font-mono text-gray-300">
            <span className="flex items-center gap-1.5 text-gold-400 font-bold">
              <Crown className="w-4 h-4" /> 52 Kingdoms
            </span>
            <span className="text-gray-600">•</span>
            <span>7 Continents</span>
            <span className="text-gray-600">•</span>
            <span className="text-emerald-400">7 Empires & Free Republics</span>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="p-6 rounded-2xl bg-void-900 border border-gray-800 shadow-2xl mb-10 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            {/* Search */}
            <div className="md:col-span-4 relative">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search kingdom name, ruler, capital city, resources..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-void-950 border border-gray-800 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-gold-500"
              />
            </div>

            {/* Continent Filter */}
            <div className="md:col-span-3">
              <AetheriaSelect
                ariaLabel="Filter kingdoms by continent"
                icon={Globe}
                value={selectedContinent}
                onChange={setSelectedContinent}
                options={[
                  { value: 'all', label: 'All 7 Continents', badge: '52' },
                  ...CONTINENTS_DATA.map((c) => ({
                    value: c.id,
                    label: c.name,
                    meta: c.title,
                    badge: `${c.kingdomsCount || 8} Realms`,
                    color: c.accentGlow || c.color,
                  })),
                ]}
              />
            </div>

            {/* Government Type Filter */}
            <div className="md:col-span-3">
              <AetheriaSelect
                ariaLabel="Filter kingdoms by government type"
                icon={Landmark}
                value={selectedGov}
                onChange={setSelectedGov}
                options={[
                  { value: 'all', label: 'All Governments', badge: '8 Types' },
                  ...GOVERNMENT_TYPES.map((gov) => ({ value: gov, label: gov })),
                ]}
              />
            </div>

            {/* Roster & Power Filter */}
            <div className="md:col-span-2">
              <AetheriaSelect
                ariaLabel="Filter kingdoms by roster status"
                icon={Shield}
                value={selectedPowerFilter}
                onChange={setSelectedPowerFilter}
                options={[
                  { value: 'all', label: 'All Rosters', badge: '52' },
                  { value: 'has-legend', label: 'Has Legend', badge: '7' },
                  { value: 'missing-lore', label: 'Awaits Lore', badge: '45' },
                  { value: 'legendary-ruler', label: 'Ruler Lv 90–100' },
                  { value: 'dormant-ruler', label: 'Dormant Ruler' },
                ]}
              />
            </div>
          </div>
        </div>

        {/* Kingdom Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredKingdoms.map((kingdom) => {
            const ruler = LEADER_BY_ID.get(kingdom.rulerLeaderId);

            return (
              <motion.div
                key={kingdom.id}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="p-6 rounded-2xl bg-void-900/90 border border-gray-800 hover:border-gold-500 transition-all flex flex-col justify-between group shadow-xl relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-28 h-28 bg-gold-500/5 rounded-full blur-xl group-hover:bg-gold-500/10 transition-all" />

                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-void-950 text-emerald-400 border border-gray-800">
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

                  <h3 className="font-serif font-extrabold text-xl text-white group-hover:text-gold-300 transition-colors mb-1 line-clamp-1">
                    {kingdom.name}
                  </h3>
                  <p className="text-xs font-mono text-gray-400 mb-4">{kingdom.governmentType}</p>

                  <p className="text-xs text-gray-300 font-sans leading-relaxed mb-6 line-clamp-2">
                    {kingdom.description}
                  </p>

                  {/* Ruler Box */}
                  {(() => {
                    const rulerPower = getPowerClassification(ruler ? ruler.powerLevel : 65);
                    const rulerStatus = getExistenceStatusMeta(ruler?.existenceStatus || 'Alive');
                    const roster = getKingdomLegendaryRoster(kingdom.id);
                    const rankMeta = ruler ? getGlobalLeaderRankMap().get(ruler.id) : null;
                    return (
                      <div className="p-3 rounded-xl bg-void-950 border border-gray-800 mb-4 text-xs font-sans space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-mono text-gray-500 uppercase">
                            Ruler {rankMeta ? `• #${rankMeta.globalRank}` : ''}
                          </span>
                          <div className="flex items-center gap-1">
                            <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded border ${rulerStatus.badgeClass}`}>
                              {rulerStatus.label}
                            </span>
                            <span
                              className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded border"
                              style={{
                                color: rulerPower.badgeColor,
                                borderColor: `${rulerPower.badgeColor}40`,
                                backgroundColor: `${rulerPower.badgeColor}15`
                              }}
                            >
                              {rulerPower.shortName}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="font-serif font-bold text-gray-200 truncate">{ruler ? ruler.name : 'Unknown Ruler'}</span>
                          <span className="font-mono text-xs font-black text-gold-400 shrink-0 ml-2">
                            Lv {ruler ? ruler.powerLevel : 65}
                          </span>
                        </div>
                        {roster && (
                          <div className="pt-1 border-t border-gray-800/70 flex items-center justify-between text-[10px] font-mono">
                            <span className="text-gray-500">7-Legend Roster:</span>
                            <span className={roster.establishedCount > 0 ? 'text-purple-300 font-bold' : 'text-amber-300/80'}>
                              {roster.establishedCount}/7 Established ({roster.missingCount} Missing)
                            </span>
                          </div>
                        )}
                      </div>
                    );
                  })()}
                </div>

                <div>
                  {/* Stats Bar */}
                  <div className="grid grid-cols-2 gap-2 text-[10px] font-mono text-gray-400 border-t border-gray-800/80 pt-3 mb-4">
                    <div>Cap: <strong className="text-gray-300">{kingdom.capital}</strong></div>
                    <div>Mil: <strong className="text-gold-400">{kingdom.militaryStrength}/100</strong></div>
                  </div>

                  {/* Link to Dedicated Kingdom Profile */}
                  <Link
                    to={`/kingdoms/${kingdom.id}`}
                    onMouseEnter={playHover}
                    onClick={playClick}
                    className="w-full py-2.5 rounded-xl bg-void-950 border border-gray-800 group-hover:border-gold-500/50 text-gray-300 group-hover:text-gold-400 font-serif font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-1.5"
                  >
                    View Kingdom Profile <ChevronRight className="w-3.5 h-3.5" />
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
