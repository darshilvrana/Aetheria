import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  getLeaderById, 
  getKingdomById 
} from '../data/worldData.js';
import { CONTINENTS_DATA, getContinentName } from '../data/continents.js';
import { getPowerClassification, POWER_CLASSIFICATION_THRESHOLDS, POWER_TIER_GROUPS, getExistenceStatusMeta } from '../data/powerSystem.js';
import { getGlobalLeaderRankMap, CANONICAL_EXCEPTIONS_BY_LEADER_ID, getKingdomLegendaryRoster } from '../data/legendaryRosters.js';
import { resolveCharacterDossier } from '../data/worldGraph.js';
import { useAudioContext } from '../context/AudioContext.jsx';
import { SaveToLibraryButton } from '../components/ui/SaveToLibraryButton.jsx';
import { 
  Shield, 
  Swords, 
  Crown, 
  Zap, 
  Sparkles, 
  ArrowLeft, 
  Lock, 
  Unlock, 
  AlertTriangle,
  Building2,
  Flame,
  Award,
  BookOpen,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

export function SupremeDetailsPage() {
  const { id } = useParams();
  const { playHover, playClick, playThunder } = useAudioContext();
  const [showAllChapters, setShowAllChapters] = useState(false);

  const rawLeader = getLeaderById(id);
  const dossierGraph = rawLeader ? resolveCharacterDossier(rawLeader.id) : null;
  const leader = dossierGraph?.leader || rawLeader;

  useEffect(() => {
    if (leader) {
      document.title = `${leader.name} | World Supreme Dossier`;
    } else {
      document.title = 'Supreme Not Found | Aetheria';
    }
  }, [leader]);

  const [isDecrypted, setIsDecrypted] = useState(leader ? !leader.isHiddenExistence : true);

  if (!leader) {
    return (
      <main className="min-h-screen bg-void-950 text-white pt-32 pb-20 px-4 text-center">
        <div className="max-w-md mx-auto p-8 rounded-2xl bg-void-900 border border-gray-800">
          <Crown className="w-12 h-12 text-gold-400 mx-auto mb-4" />
          <h1 className="font-serif text-2xl font-bold mb-2">Supreme Leader Not Found</h1>
          <p className="text-xs text-gray-400 mb-6">No leader matching ID "{id}" was found in the sovereign power hierarchy.</p>
          <Link
            to="/supremes"
            className="px-6 py-2.5 rounded-full bg-gold-500 text-void-950 font-serif font-bold text-xs uppercase"
          >
            Return to Supremes Directory
          </Link>
        </div>
      </main>
    );
  }

  const kingdom = leader.kingdomId ? getKingdomById(leader.kingdomId) : null;
  const continent = CONTINENTS_DATA.find((c) => c.id === leader.continentId);
  const powerInfo = getPowerClassification(leader.powerLevel);
  const statusId = leader.existenceStatus || (leader.isHiddenExistence ? 'Dormant' : 'Alive');
  const statusMeta = getExistenceStatusMeta(statusId);
  const rankMeta = getGlobalLeaderRankMap().get(leader.id);
  const canonicalException = CANONICAL_EXCEPTIONS_BY_LEADER_ID[leader.id] || null;
  const kingdomRoster = leader.kingdomId ? getKingdomLegendaryRoster(leader.kingdomId) : null;
  const legendSlot = kingdomRoster?.slots.find((s) => s.entityId === leader.id) || null;

  const handleToggleDecrypt = () => {
    if (!isDecrypted) {
      playThunder();
    }
    playClick();
    setIsDecrypted(!isDecrypted);
  };

  return (
    <main className="min-h-screen bg-void-950 text-white pt-24 pb-20 px-4 md:px-12">
      <div className="max-w-6xl mx-auto">
        {/* Navigation Breadcrumb Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-gray-800">
          <div className="flex items-center gap-2 text-xs font-mono text-gray-400">
            <Link
              to="/supremes"
              onMouseEnter={playHover}
              onClick={playClick}
              className="inline-flex items-center gap-1.5 hover:text-gold-400 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> World Supremes
            </Link>
            <span>/</span>
            <span className="capitalize">{continent?.name || getContinentName(leader.continentId)}</span>
            <span>/</span>
            <span className="text-gold-400 font-bold">
              {leader.isHiddenExistence && !isDecrypted ? '██████ (Restricted)' : leader.name}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <SaveToLibraryButton
              itemType="character"
              itemId={leader.id}
              title={leader.isHiddenExistence && !isDecrypted ? 'Sealed Transcendent' : leader.name}
              subtitle={`${powerInfo.classification} • ${continent?.name || ''}`}
              href={`/supremes/${leader.id}`}
            />
            {rankMeta && (!leader.isHiddenExistence || isDecrypted) && (
              <span className="text-xs font-mono px-3 py-1 rounded-full bg-void-900 border border-gray-800 text-gold-400 font-bold">
                {rankMeta.scope === 'monarch'
                  ? `Monarch Rank #${rankMeta.globalRank} / ${rankMeta.totalInScope}`
                  : `Transcendent Rank #${rankMeta.globalRank} / ${rankMeta.totalInScope}`}
              </span>
            )}
            <span className={`text-xs font-mono px-3 py-1 rounded-full border font-bold ${statusMeta.badgeClass}`}>
              Status: {statusMeta.label}
            </span>
            <span 
              className="text-xs font-mono px-3 py-1 rounded-full border font-bold"
              style={{
                backgroundColor: `${powerInfo.badgeColor}20`,
                borderColor: `${powerInfo.badgeColor}40`,
                color: powerInfo.badgeColor
              }}
            >
              {powerInfo.classification} (Lv {leader.isHiddenExistence && !isDecrypted ? '???' : leader.powerLevel})
            </span>
          </div>
        </div>

        {/* Hidden Intel Alert Banner */}
        {leader.isHiddenExistence && (
          <div className={`p-6 rounded-2xl mb-8 border transition-all ${
            isDecrypted 
              ? 'bg-purple-950/40 border-purple-500/60 shadow-[0_0_30px_rgba(147,51,234,0.3)]' 
              : 'bg-void-900 border-red-500/40'
          }`}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className={`w-5 h-5 shrink-0 mt-0.5 ${isDecrypted ? 'text-purple-400' : 'text-red-400'}`} />
                <div>
                  <h4 className="font-serif font-bold text-base text-white">
                    {isDecrypted ? 'CLASSIFIED DOSSIER DECRYPTED' : 'RESTRICTED BEYOND-MORTAL EXISTENCE'}
                  </h4>
                  <p className="text-xs text-gray-300 font-sans mt-0.5">
                    {isDecrypted 
                      ? 'Displaying sealed cosmic intelligence. Destructive potential exceeds continental plate boundaries.'
                      : leader.revealCondition || 'Security clearance required to view this transcendental being.'}
                  </p>
                </div>
              </div>

              <button
                onMouseEnter={playHover}
                onClick={handleToggleDecrypt}
                className={`px-5 py-2.5 rounded-xl font-serif font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shrink-0 cursor-pointer ${
                  isDecrypted 
                    ? 'bg-purple-600/30 border border-purple-500 text-purple-200 hover:bg-purple-600 hover:text-white' 
                    : 'bg-red-500/20 border border-red-500 text-red-300 hover:bg-red-500 hover:text-white shadow-[0_0_15px_rgba(239,68,68,0.3)]'
                }`}
              >
                {isDecrypted ? (
                  <><Lock className="w-4 h-4" /> Re-Seal Intel</>
                ) : (
                  <><Unlock className="w-4 h-4" /> Decrypt Restricted Profile</>
                )}
              </button>
            </div>
          </div>
        )}

        {/* Hero Header */}
        <div className="p-8 md:p-12 rounded-3xl bg-void-900 border border-gray-800 relative overflow-hidden mb-12 shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center gap-8">
            <div className={`w-28 h-28 md:w-36 md:h-36 rounded-3xl bg-gradient-to-br ${leader.avatarGradient} flex items-center justify-center font-serif font-black text-4xl md:text-5xl text-white shadow-2xl shrink-0 border border-white/20`}>
              {leader.isHiddenExistence && !isDecrypted ? '?' : leader.name.charAt(0)}
            </div>

            <div className="space-y-3 flex-1">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                {leader.isOneOfSevenStrongest && (
                  <span className="px-3 py-1 rounded-full bg-gold-500/20 text-gold-400 border border-gold-500/40 font-bold flex items-center gap-1.5">
                    <Crown className="w-3.5 h-3.5" /> Apex Sovereign (Top 7 Known)
                  </span>
                )}
                <span className="px-3 py-1 rounded-full bg-void-950 border border-gray-800 text-gray-300">
                  {leader.governmentAffiliation}
                </span>
                <span className="text-gray-400">
                  Continent: <strong className="capitalize text-emerald-400">{continent?.name || getContinentName(leader.continentId)}</strong>
                </span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight">
                {leader.isHiddenExistence && !isDecrypted ? '████████████' : leader.name}
              </h1>

              <p className="text-base font-mono text-gold-400">
                {leader.isHiddenExistence && !isDecrypted ? 'Classified Title' : leader.title}
              </p>

              <div className="flex flex-wrap items-center gap-6 text-xs font-mono text-gray-400 pt-2">
                <span>Armament: <strong className="text-gray-200">{leader.isHiddenExistence && !isDecrypted ? 'Sealed Weapon' : (leader.weapon || 'Innate Primordial Manifestation')}</strong></span>
                {leader.species && (!leader.isHiddenExistence || isDecrypted) && (
                  <span>Species: <strong className="text-purple-300">{leader.species}</strong></span>
                )}
                {leader.elementalAffinity && (!leader.isHiddenExistence || isDecrypted) && (
                  <span>Element: <strong className="text-emerald-300">{leader.elementalAffinity}</strong></span>
                )}
                {kingdom && (
                  <Link
                    to={`/kingdoms/${kingdom.id}`}
                    onMouseEnter={playHover}
                    onClick={playClick}
                    className="flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 transition-colors"
                  >
                    <Building2 className="w-3.5 h-3.5" /> Associated Kingdom: <strong>{kingdom.name}</strong>
                  </Link>
                )}
              </div>
              {leader.travelledContinentIds?.length > 0 && (!leader.isHiddenExistence || isDecrypted) && (
                <div className="text-xs font-mono text-gray-400">
                  Native Continent: <strong className="text-emerald-400">{getContinentName(leader.nativeContinentId || leader.continentId)}</strong> • Traversed:{' '}
                  <strong className="text-gold-300">{leader.travelledContinentIds.map((cid) => getContinentName(cid)).join(', ')}</strong>
                </div>
              )}

              {(!leader.isHiddenExistence || isDecrypted) && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 pt-2 text-[11px] font-mono">
                  <div className="px-3 py-2 rounded-xl bg-void-950 border border-gray-800">
                    <span className="text-[9.5px] uppercase text-gray-500 block">Birth Date ({leader.birthDateType || 'Record'})</span>
                    <span className="text-gold-300 font-bold">{leader.birthDate}</span>
                  </div>
                  <div className="px-3 py-2 rounded-xl bg-void-950 border border-gray-800">
                    <span className="text-[9.5px] uppercase text-gray-500 block">Age &amp; Lifespan</span>
                    <span className="text-emerald-300 font-bold">{leader.ageText}</span>
                  </div>
                  <div className="px-3 py-2 rounded-xl bg-void-950 border border-gray-800">
                    <span className="text-[9.5px] uppercase text-gray-500 block">Birthplace</span>
                    <span className="text-gray-200">{leader.birthplace}</span>
                  </div>
                  <div className="px-3 py-2 rounded-xl bg-void-950 border border-gray-800">
                    <span className="text-[9.5px] uppercase text-gray-500 block">Lineage / Ancestry</span>
                    <span className="text-purple-300">{leader.ancestry}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Power Level Showcase Pillar */}
            <div className="p-6 rounded-2xl bg-void-950 border border-gray-800 text-center shrink-0 min-w-[200px]">
              <span className="text-[10px] font-mono text-gray-500 uppercase block mb-1">
                Canonical Power Rating
              </span>
              <div className="font-serif font-black text-4xl text-gold-400 flex items-center justify-center gap-1">
                Lv {leader.isHiddenExistence && !isDecrypted ? '???' : leader.powerLevel}
                <span className="text-xs font-mono text-gray-500">/ 999</span>
              </div>
              <div 
                className="mt-2 text-xs font-mono font-bold px-3 py-1 rounded-full border inline-block"
                style={{
                  backgroundColor: `${powerInfo.badgeColor}20`,
                  borderColor: `${powerInfo.badgeColor}40`,
                  color: powerInfo.badgeColor
                }}
              >
                {powerInfo.classification}
              </div>
            </div>
          </div>
        </div>

        {/* Details Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Main Dossier Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Existence Status & Power Rationale Box */}
            {(!leader.isHiddenExistence || isDecrypted) && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-void-900 border border-gray-800 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-mono text-gray-500 uppercase font-bold tracking-wider">
                      Existence Status
                    </span>
                    <span className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full border ${statusMeta.badgeClass}`}>
                      {statusMeta.label}
                    </span>
                  </div>
                  <p className="text-xs text-gray-300 font-sans leading-relaxed">
                    {leader.existenceStatusDetail || statusMeta.summary}
                  </p>
                  {legendSlot && (
                    <span className="inline-block text-[10px] font-mono text-purple-300 bg-purple-500/10 border border-purple-500/30 px-2 py-0.5 rounded">
                      Kingdom Legendary Roster Slot #{legendSlot.rank} ({kingdom?.name})
                    </span>
                  )}
                </div>

                <div className="p-5 rounded-2xl bg-void-900 border border-gray-800 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-mono text-gold-400 uppercase font-bold tracking-wider">
                      Lore Power Justification
                    </span>
                    {canonicalException && (
                      <span className="text-[9px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/35">
                        Canonical Exception
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-300 font-sans leading-relaxed">
                    {canonicalException ? canonicalException.reason : (leader.powerRationale || powerInfo.worldbuildingMeaning)}
                  </p>
                  {dossierGraph && (
                    <div className="pt-2 border-t border-gray-800 flex flex-wrap gap-1.5 text-[10px] font-mono">
                      <span className="px-2 py-0.5 rounded bg-void-950 border border-gray-700 text-sky-300">
                        Authority: {dossierGraph.authorityDesignation.name} ({dossierGraph.authorityDesignation.authorityClass})
                      </span>
                      {dossierGraph.runes.map((r) => (
                        <Link key={r.id} to="/runes" className="px-2 py-0.5 rounded bg-purple-500/10 border border-purple-500/35 text-purple-200 hover:bg-purple-500/20">
                          {r.glyph} {r.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Synchronized Wars, Historical Appearances & Story Chapters */}
            {(!leader.isHiddenExistence || isDecrypted) && dossierGraph && (dossierGraph.wars.length > 0 || dossierGraph.eraEvents.length > 0 || dossierGraph.chapters.length > 0) && (
              <div className="p-6 rounded-2xl bg-void-900 border border-gray-800 space-y-4">
                <h2 className="font-serif font-bold text-lg text-white flex items-center gap-2">
                  <Flame className="w-5 h-5 text-red-400" /> Synchronized World Connections (Wars, History &amp; Novel)
                </h2>

                {(dossierGraph.wars.length > 0 || dossierGraph.eraEvents.length > 0) && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-sans">
                    {dossierGraph.wars.length > 0 && (
                      <div className="p-3.5 rounded-xl bg-void-950 border border-red-500/25 space-y-1.5">
                        <span className="font-mono text-[10px] uppercase font-bold text-red-400 block">Wars &amp; Frontlines</span>
                        {dossierGraph.wars.map((w) => (
                          <Link key={w.id} to="/wars" className="block text-gray-200 hover:text-gold-300 underline decoration-dotted">
                            • {w.name} ({w.startDate})
                          </Link>
                        ))}
                      </div>
                    )}
                    {dossierGraph.eraEvents.length > 0 && (
                      <div className="p-3.5 rounded-xl bg-void-950 border border-gold-500/25 space-y-1.5">
                        <span className="font-mono text-[10px] uppercase font-bold text-gold-400 block">Historical Era Appearances</span>
                        {dossierGraph.eraEvents.map((ev) => (
                          <Link key={ev.id} to="/timeline" className="block text-gray-200 hover:text-gold-300 underline decoration-dotted">
                            • [{ev.eraRoman}] {ev.title}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {dossierGraph.chapters.length > 0 && (
                  <div className="p-4 rounded-xl bg-void-950 border border-emerald-500/25 space-y-3 text-xs font-sans">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase font-bold text-emerald-400 flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5" />
                        Webnovel Appearances ({dossierGraph.chapters.length} Chapter{dossierGraph.chapters.length === 1 ? '' : 's'})
                      </span>
                      {dossierGraph.chapters.length > 6 && (
                        <button
                          type="button"
                          onClick={() => {
                            playClick();
                            setShowAllChapters((prev) => !prev);
                          }}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-void-900 border border-emerald-500/35 text-[10.5px] font-mono text-emerald-300 hover:border-emerald-400 cursor-pointer transition-colors"
                        >
                          {showAllChapters ? (
                            <>
                              Show Fewer <ChevronUp className="w-3 h-3" />
                            </>
                          ) : (
                            <>
                              Show All {dossierGraph.chapters.length} Chapters <ChevronDown className="w-3 h-3" />
                            </>
                          )}
                        </button>
                      )}
                    </div>

                    <div
                      className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 ${
                        showAllChapters ? 'max-h-72 overflow-y-auto pr-1' : ''
                      }`}
                    >
                      {(showAllChapters ? dossierGraph.chapters : dossierGraph.chapters.slice(0, 6)).map((ch) => {
                        const cleanTitle = (ch.title || '').replace(/^Chapter\s+\d+:\s*/i, '');
                        return (
                          <Link
                            key={ch.id}
                            to={`/chapters/${ch.id}`}
                            onMouseEnter={playHover}
                            onClick={playClick}
                            className="px-3 py-2 rounded-lg bg-void-900/90 border border-gray-800 hover:border-emerald-500/50 text-emerald-300 hover:text-emerald-200 transition-colors flex items-center gap-2 min-w-0"
                            title={ch.title}
                          >
                            <span className="font-mono text-[10px] font-bold text-gold-400 shrink-0">
                              Ch.{ch.id}
                            </span>
                            <span className="truncate text-[11.5px]">{cleanTitle || ch.title}</span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Biography & Chronicle */}
            <div className="p-6 md:p-8 rounded-2xl bg-void-900 border border-gray-800 space-y-4">
              <h2 className="font-serif font-bold text-xl text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-gold-400" /> Biography & Historical Exploits
              </h2>
              <p className="text-sm sm:text-base text-gray-300 font-sans leading-relaxed">
                {leader.isHiddenExistence && !isDecrypted 
                  ? 'Historical records pertaining to this existence have been redacted from public libraries by order of the High Supreme Assembly.'
                  : leader.biography}
              </p>

              {(!leader.isHiddenExistence || isDecrypted) && leader.physicalAppearance && (
                <div className="p-3.5 rounded-xl bg-void-950 border border-gray-800 text-xs font-sans space-y-1">
                  <span className="font-mono text-[10px] uppercase font-bold text-sky-400 block">
                    Physical Appearance &amp; Presence
                  </span>
                  <p className="text-gray-300 leading-relaxed">{leader.physicalAppearance}</p>
                </div>
              )}

              {(!leader.isHiddenExistence || isDecrypted) && (leader.achievements?.length > 0 || leader.majorBattles?.length > 0 || leader.relationships?.length > 0) && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-gray-800/80 text-xs font-sans">
                  {leader.achievements?.length > 0 && (
                    <div className="p-3.5 rounded-xl bg-void-950 border border-gray-800 space-y-1.5">
                      <span className="font-mono text-[10px] uppercase font-bold text-gold-400 block">Legendary Achievements</span>
                      <ul className="space-y-1 text-gray-300">
                        {leader.achievements.map((ach, idx) => (
                          <li key={idx}>• {ach}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {leader.majorBattles?.length > 0 && (
                    <div className="p-3.5 rounded-xl bg-void-950 border border-gray-800 space-y-1.5">
                      <span className="font-mono text-[10px] uppercase font-bold text-rose-400 block">Major Historical Battles</span>
                      <ul className="space-y-1 text-gray-300">
                        {leader.majorBattles.map((bat, idx) => (
                          <li key={idx}>• {bat}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {leader.relationships?.length > 0 && (
                    <div className="md:col-span-2 p-3.5 rounded-xl bg-void-950 border border-gray-800 space-y-1.5">
                      <span className="font-mono text-[10px] uppercase font-bold text-emerald-400 block">Rivalries, Bloodlines &amp; Connections</span>
                      <ul className="space-y-1 text-gray-300">
                        {leader.relationships.map((rel, idx) => (
                          <li key={idx}>• {rel}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {leader.secretLore && isDecrypted && (
                <div className="mt-4 p-4 rounded-xl bg-purple-950/30 border border-purple-500/40 text-xs sm:text-sm font-sans text-purple-200">
                  <span className="font-mono font-bold text-purple-400 block mb-1 uppercase tracking-wider text-[10px]">
                    ✦ Secret Ancient Lore (Canonical)
                  </span>
                  {leader.secretLore}
                </div>
              )}
            </div>

            {/* Combat Abilities & Runic Arts */}
            <div className="p-6 md:p-8 rounded-2xl bg-void-900 border border-gray-800 space-y-4">
              <h2 className="font-serif font-bold text-xl text-white flex items-center gap-2">
                <Zap className="w-5 h-5 text-gold-400" /> Signature Abilities &amp; Weapons
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(leader.abilities || []).map((ability, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-void-950 border border-gray-800 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-gold-500/10 border border-gold-500/30 flex items-center justify-center font-mono text-xs font-bold text-gold-400 shrink-0">
                      0{idx + 1}
                    </div>
                    <span className="font-serif font-bold text-sm text-gray-200">
                      {leader.isHiddenExistence && !isDecrypted ? '████████████' : ability}
                    </span>
                  </div>
                ))}
              </div>

              {(!leader.isHiddenExistence || isDecrypted) && (leader.supernaturalAbilities?.length > 0 || leader.passiveAbilities?.length > 0 || leader.skillsAndTalents?.length > 0) && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2 text-xs">
                  {leader.supernaturalAbilities?.length > 0 && (
                    <div className="p-3.5 rounded-xl bg-void-950 border border-purple-500/25 space-y-1.5">
                      <span className="font-mono text-[10px] uppercase font-bold text-purple-400 block">Supernatural Arts</span>
                      <ul className="space-y-1 text-gray-300 font-sans">
                        {leader.supernaturalAbilities.map((ab, i) => (
                          <li key={i}>• {ab}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {leader.passiveAbilities?.length > 0 && (
                    <div className="p-3.5 rounded-xl bg-void-950 border border-sky-500/25 space-y-1.5">
                      <span className="font-mono text-[10px] uppercase font-bold text-sky-400 block">Passive Auras</span>
                      <ul className="space-y-1 text-gray-300 font-sans">
                        {leader.passiveAbilities.map((ab, i) => (
                          <li key={i}>• {ab}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {leader.skillsAndTalents?.length > 0 && (
                    <div className="p-3.5 rounded-xl bg-void-950 border border-emerald-500/25 space-y-1.5">
                      <span className="font-mono text-[10px] uppercase font-bold text-emerald-400 block">Special Skills &amp; Talents</span>
                      <ul className="space-y-1 text-gray-300 font-sans">
                        {leader.skillsAndTalents.map((sk, i) => (
                          <li key={i}>• {sk}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {(!leader.isHiddenExistence || isDecrypted) && dossierGraph?.artifacts?.length > 0 && (
                <div className="pt-4 border-t border-gray-800/80 space-y-2.5">
                  <span className="text-[10px] font-mono uppercase text-gold-400 font-bold tracking-wider block">
                    Linked Grand Reliquary Armaments ({dossierGraph.artifacts.length})
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {dossierGraph.artifacts.map((art) => (
                      <Link
                        key={art.id}
                        to={`/reliquary/${art.slug}`}
                        onClick={playClick}
                        className="p-3 rounded-xl bg-void-950 border border-amber-500/30 hover:border-gold-400 transition-colors flex items-center justify-between gap-2 text-xs"
                      >
                        <div className="min-w-0">
                          <div className="font-serif font-bold text-white truncate">{art.name}</div>
                          <div className="text-[10.5px] font-mono text-emerald-400 truncate">
                            {art.classification} • {art.conditionStatus}
                          </div>
                        </div>
                        <span className="font-mono text-[10px] font-bold text-gold-300 shrink-0">
                          Lv {art.powerLevel}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Tactical Strengths & Weaknesses */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Strengths */}
              <div className="p-6 rounded-2xl bg-void-900 border border-gray-800">
                <h3 className="font-serif font-bold text-base text-white mb-4 flex items-center gap-2">
                  <Shield className="w-4 h-4 text-emerald-400" /> Tactical Strengths
                </h3>
                <ul className="space-y-2 text-xs sm:text-sm font-sans text-gray-300">
                  {(leader.strengths?.length > 0
                    ? leader.strengths
                    : leader.secondaryAbilities?.length > 0
                    ? leader.secondaryAbilities
                    : ['Transcendent existence beyond standard mortal combat metrics.']
                  ).map((str, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-emerald-400 mt-0.5">✦</span>
                      <span>{leader.isHiddenExistence && !isDecrypted ? 'Classified Tactical Advantage' : str}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Weaknesses */}
              <div className="p-6 rounded-2xl bg-void-900 border border-gray-800">
                <h3 className="font-serif font-bold text-base text-white mb-4 flex items-center gap-2">
                  <Swords className="w-4 h-4 text-red-400" /> Vulnerabilities & Weaknesses
                </h3>
                <ul className="space-y-2 text-xs sm:text-sm font-sans text-gray-300">
                  {(leader.weaknesses?.length > 0
                    ? leader.weaknesses
                    : [leader.existenceStatusDetail || 'No conventional mortal vulnerabilities recorded in 1492 AE imperial archives.']
                  ).map((weak, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-red-400 mt-0.5">✕</span>
                      <span>{leader.isHiddenExistence && !isDecrypted ? 'Classified Counter-Measure' : weak}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right Column: Power System Framework */}
          <div className="space-y-8">
            {/* Destructive Capability Breakdown */}
            <div className="p-6 rounded-2xl bg-void-900 border border-gray-800 space-y-4">
              <h3 className="font-serif font-bold text-lg text-white flex items-center gap-2">
                <Flame className="w-5 h-5 text-gold-400" /> Destructive Potential
              </h3>

              <div className="p-4 rounded-xl bg-void-950 border border-gray-800 space-y-2">
                <span className="text-[10px] font-mono text-gray-500 uppercase block mb-1">Combat Scale</span>
                <span className="font-serif font-bold text-base text-gold-400 block">
                  {leader.destructiveTier}
                </span>
                <p className="text-xs text-gray-300 font-sans leading-relaxed">
                  {powerInfo.destructivePotential}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-void-950 border border-gray-800 text-xs font-sans text-gray-400 space-y-2 leading-relaxed">
                <strong className="text-gray-200 block">Canonical Rules of Engagement:</strong>
                <p>• <strong>Level 100 Mortal Apex Ceiling:</strong> Levels 0–100 encompass all mortal progression. No ordinary mortal may exceed Level 100, which represents sustained country-destroying capability.</p>
                <p>• <strong>Emperor-Tier (Levels 101–249):</strong> A non-mortal power classification distinct from the political title of Emperor, carrying continent-threatening potential under suitable circumstances.</p>
                <p>• <strong>Non-Mortal Scaling &amp; Situational Output:</strong> Each higher tier reflects a drastic gulf in power and threat scope, evaluated strictly as situational potential rather than automatic victory.</p>
                <p>• <strong>Independent Command Rank:</strong> Military rank progression (Recruit #0 → God #15 via XP) is wholly separate from combat power level.</p>
              </div>
            </div>

            {/* 0–999 Power Hierarchy Reference */}
            <div className="p-6 rounded-2xl bg-void-900 border border-gray-800 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-serif font-bold text-base text-white flex items-center gap-2">
                  <Award className="w-4 h-4 text-emerald-400" /> Canonical 0–999 Hierarchy
                </h3>
                <span className="text-[10px] font-mono text-gray-400">{POWER_CLASSIFICATION_THRESHOLDS.length} Mutually Exclusive Tiers</span>
              </div>
              <div className="space-y-1.5 text-xs font-mono">
                {POWER_CLASSIFICATION_THRESHOLDS.map((tier) => {
                  const isCurrent = tier.classification === powerInfo.classification;
                  const group = POWER_TIER_GROUPS[tier.tierGroup] || POWER_TIER_GROUPS.mortal;
                  return (
                    <div
                      key={tier.classification}
                      className={`p-2.5 rounded-lg flex items-center justify-between border transition-all ${
                        isCurrent 
                          ? 'bg-gold-500/10 border-gold-500 text-gold-300 font-bold shadow-[0_0_15px_rgba(245,158,11,0.2)]' 
                          : 'bg-void-950 border-gray-800/80 text-gray-400'
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span 
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: tier.badgeColor }}
                        />
                        <span className="text-[11px] truncate">{tier.classification}</span>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0 ml-2">
                        <span className="text-[10px] text-gray-500">
                          {tier.minLevel === tier.maxLevel ? `Lv ${tier.minLevel}` : `Lv ${tier.minLevel}–${tier.maxLevel}`}
                        </span>
                        <span className={`text-[9px] px-1.5 py-0.5 rounded border ${group.badgeClass}`}>
                          {tier.isMortal ? 'Mortal' : group.label}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
