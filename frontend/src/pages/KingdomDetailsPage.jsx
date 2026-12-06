import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  getKingdomById, 
  getLeaderById, 
  getEmpireById 
} from '../data/worldData.js';
import { CONTINENTS_DATA, getContinentName } from '../data/continents.js';
import { getPowerClassification, getExistenceStatusMeta } from '../data/powerSystem.js';
import { getKingdomLegendaryRoster, getGlobalLeaderRankMap } from '../data/legendaryRosters.js';
import { resolveKingdomDossier } from '../data/worldGraph.js';
import { useAudioContext } from '../context/AudioContext.jsx';
import { SaveToLibraryButton } from '../components/ui/SaveToLibraryButton.jsx';
import { CharacterIcon } from '../components/ui/CharacterVisual.jsx';
import { ArtifactThumbnail } from '../components/ui/ArtifactVisual.jsx';
import { 
  Crown, 
  Shield, 
  MapPin, 
  Building2, 
  ArrowLeft, 
  Swords, 
  Globe, 
  Sparkles,
  ExternalLink,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  BookOpen,
  Handshake
} from 'lucide-react';

export function KingdomDetailsPage() {
  const { id } = useParams();
  const { playHover, playClick } = useAudioContext();
  const [showAllChapters, setShowAllChapters] = useState(false);

  const kingdom = getKingdomById(id);

  useEffect(() => {
    if (kingdom) {
      document.title = `${kingdom.name} | 52 Sovereign Kingdoms Dossier`;
    } else {
      document.title = 'Kingdom Not Found | Aetheria';
    }
  }, [kingdom]);

  if (!kingdom) {
    return (
      <main className="min-h-screen bg-void-950 text-white pt-32 pb-20 px-4 text-center">
        <div className="max-w-md mx-auto p-8 rounded-2xl bg-void-900 border border-gray-800">
          <Crown className="w-12 h-12 text-gold-400 mx-auto mb-4" />
          <h1 className="font-serif text-2xl font-bold mb-2">Kingdom Not Found</h1>
          <p className="text-xs text-gray-400 mb-6">No sovereign realm matching ID "{id}" was discovered in the imperial registry.</p>
          <Link
            to="/kingdoms"
            className="px-6 py-2.5 rounded-full bg-gold-500 text-void-950 font-serif font-bold text-xs uppercase"
          >
            Return to Kingdoms Directory
          </Link>
        </div>
      </main>
    );
  }

  const ruler = kingdom.rulerLeaderId ? getLeaderById(kingdom.rulerLeaderId) : null;
  const empire = kingdom.empireId ? getEmpireById(kingdom.empireId) : null;
  const continent = CONTINENTS_DATA.find((c) => c.id === kingdom.continentId);
  const rulerPowerInfo = ruler ? getPowerClassification(ruler.powerLevel) : null;
  const rulerStatusMeta = ruler ? getExistenceStatusMeta(ruler.existenceStatus || 'Alive') : null;
  const rulerRankMeta = ruler ? getGlobalLeaderRankMap().get(ruler.id) : null;
  const kingdomRoster = getKingdomLegendaryRoster(kingdom.id);
  const rawDossier = resolveKingdomDossier(kingdom.id);
  const enrichedKingdom = rawDossier?.kingdom || kingdom;
  const kingdomArmory = rawDossier?.armory || null;
  const kingdomDossier = rawDossier;

  return (
    <main className="min-h-screen bg-void-950 text-white pt-24 pb-20 px-4 md:px-12">
      <div className="max-w-6xl mx-auto">
        {/* Navigation Breadcrumb Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-gray-800">
          <div className="flex items-center gap-2 text-xs font-mono text-gray-400">
            <Link
              to="/kingdoms"
              onMouseEnter={playHover}
              onClick={playClick}
              className="inline-flex items-center gap-1.5 hover:text-gold-400 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> 52 Kingdoms
            </Link>
            <span>/</span>
            <Link
              to="/world"
              onMouseEnter={playHover}
              onClick={playClick}
              className="hover:text-emerald-400 transition-colors capitalize"
            >
              {continent ? continent.name : getContinentName(kingdom.continentId)}
            </Link>
            <span>/</span>
            <span className="text-gold-400 font-bold">{kingdom.name}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <SaveToLibraryButton
              itemType="kingdom"
              itemId={kingdom.id}
              title={kingdom.name}
              subtitle={`${continent ? continent.name : getContinentName(kingdom.continentId)} • ${kingdom.currentStatus}`}
              href={`/kingdoms/${kingdom.id}`}
            />
            <span className={`text-xs font-mono px-3 py-1 rounded-full border ${
              kingdom.currentStatus === 'Mobilizing for War' ? 'bg-red-500/10 border-red-500/40 text-red-400' :
              kingdom.currentStatus === 'Frontline Defense' ? 'bg-amber-500/10 border-amber-500/40 text-amber-400' :
              'bg-emerald-500/10 border-emerald-500/40 text-emerald-400'
            }`}>
              {kingdom.currentStatus}
            </span>
          </div>
        </div>

        {/* Hero Header */}
        <div className="p-8 md:p-12 rounded-3xl bg-void-900 border border-gray-800 relative overflow-hidden mb-12 shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                <span className="px-2.5 py-1 rounded bg-gold-500/20 text-gold-400 border border-gold-500/30 flex items-center gap-1.5">
                  <Crown className="w-3.5 h-3.5" /> Kingdom Dossier
                </span>
                <span className="px-2.5 py-1 rounded bg-void-950 text-gray-400 border border-gray-800">
                  Sigil: {kingdom.sigil}
                </span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight">
                {kingdom.name}
              </h1>

              <p className="text-sm font-mono text-emerald-400 flex items-center gap-2">
                <MapPin className="w-4 h-4" /> Capital: <strong>{kingdom.capital}</strong> • Continent: <strong className="capitalize">{continent?.name || getContinentName(kingdom.continentId)}</strong>
              </p>
            </div>

            {/* Quick Stats Pillar */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-void-950/80 border border-gray-800 text-center shrink-0">
              <div className="p-2">
                <span className="text-[10px] font-mono text-gray-500 uppercase block">Population</span>
                <span className="font-serif font-bold text-sm text-gray-200">{kingdom.population}</span>
              </div>
              <div className="p-2">
                <span className="text-[10px] font-mono text-gray-500 uppercase block">Territory</span>
                <span className="font-serif font-bold text-sm text-gray-200">{kingdom.territory}</span>
              </div>
              <div className="p-2 col-span-2 sm:col-span-1">
                <span className="text-[10px] font-mono text-gray-500 uppercase block">Military Index</span>
                <span className="font-serif font-bold text-sm text-gold-400">{kingdom.militaryStrength}/100</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Grid: Details & Lore */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Left Column: Lore and Strategic Resources */}
          <div className="lg:col-span-2 space-y-8">
            {/* Overview / Story Excerpt */}
            <div className="p-6 md:p-8 rounded-2xl bg-void-900 border border-gray-800">
              <h2 className="font-serif font-bold text-xl text-white mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-gold-400" /> Historical & Geopolitical Chronicle
              </h2>
              <p className="text-sm sm:text-base text-gray-300 font-sans leading-relaxed">
                {enrichedKingdom.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 mt-4 border-t border-gray-800/80 text-xs">
                <div className="p-3.5 rounded-xl bg-void-950 border border-gray-800 space-y-1">
                  <span className="text-[10px] font-mono uppercase text-gold-400 font-bold block">
                    Foundation &amp; Founder ({enrichedKingdom.foundationDateType})
                  </span>
                  <div className="text-white font-semibold">{enrichedKingdom.foundationDate}</div>
                  <div className="text-gray-400 font-sans">{enrichedKingdom.founder}</div>
                </div>
                <div className="p-3.5 rounded-xl bg-void-950 border border-gray-800 space-y-1">
                  <span className="text-[10px] font-mono uppercase text-emerald-400 font-bold block">
                    Military Doctrine &amp; Organization
                  </span>
                  <div className="text-gray-200 font-sans leading-snug">{enrichedKingdom.militaryOrganization}</div>
                </div>
                <div className="p-3.5 rounded-xl bg-void-950 border border-gray-800 space-y-1">
                  <span className="text-[10px] font-mono uppercase text-sky-400 font-bold block">
                    Government Structure
                  </span>
                  <div className="text-gray-300 font-sans leading-snug">{enrichedKingdom.governmentStructure}</div>
                </div>
                <div className="p-3.5 rounded-xl bg-void-950 border border-gray-800 space-y-1">
                  <span className="text-[10px] font-mono uppercase text-purple-400 font-bold block">
                    Culture &amp; Traditions
                  </span>
                  <div className="text-gray-300 font-sans leading-snug">{enrichedKingdom.culturalTraditions}</div>
                </div>
              </div>

              {enrichedKingdom.majorSettlements?.length > 0 && (
                <div className="pt-4 mt-4 border-t border-gray-800/80 space-y-2 text-xs">
                  <span className="text-[10px] font-mono uppercase text-gray-400 font-bold block">
                    Major Settlements &amp; Strategic Citadels
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {enrichedKingdom.majorSettlements.map((s, idx) => (
                      <span key={idx} className="px-2.5 py-1 rounded-lg bg-void-950 border border-gray-800 text-gray-300 font-mono text-[11px]">
                        • {s}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {enrichedKingdom.historicalRulers?.length > 0 && (
                <div className="pt-4 mt-4 border-t border-gray-800/80 space-y-2 text-xs">
                  <span className="text-[10px] font-mono uppercase text-gold-400 font-bold block">
                    Dynastic Succession &amp; Historical Rulers
                  </span>
                  <div className="space-y-2">
                    {enrichedKingdom.historicalRulers.map((rEntry, idx) => (
                      <div key={idx} className="p-3 rounded-xl bg-void-950 border border-gray-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <span className="font-mono text-[10px] text-emerald-400 block">{rEntry.period} • {rEntry.era}</span>
                          <span className="font-serif font-bold text-white">{rEntry.rulerName}</span>
                        </div>
                        <span className="text-gray-400 font-sans text-[11px]">{rEntry.note}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Strategic Resources & Industry */}
            <div className="p-6 md:p-8 rounded-2xl bg-void-900 border border-gray-800">
              <h2 className="font-serif font-bold text-xl text-white mb-4 flex items-center gap-2">
                <Shield className="w-5 h-5 text-emerald-400" /> Strategic Assets & Raw Resources
              </h2>
              <div className="flex flex-wrap gap-2">
                {kingdom.resources.map((res, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 rounded-xl bg-void-950 border border-gray-800 text-xs font-mono text-gray-300"
                  >
                    ✦ {res}
                  </span>
                ))}
              </div>
            </div>

            {/* 7-Member Kingdom Legendary Roster (Saint & Demigod Hierarchy) */}
            {kingdomRoster && (
              <div className="p-6 md:p-8 rounded-2xl bg-void-900 border border-purple-500/30 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="font-serif font-bold text-xl text-white flex items-center gap-2">
                      <Crown className="w-5 h-5 text-purple-400" /> Seven Strongest Legendary Roster
                    </h2>
                    <p className="text-xs text-gray-400 font-sans mt-0.5">
                      Ranks #1–#3 target Demigod-Tier (Lv 450–699); Ranks #4–#7 target Saint-Tier (Lv 250–449). Distinct from reigning mortal monarchs and XP military rank.
                    </p>
                  </div>
                  <span className="text-xs font-mono px-3 py-1 rounded-full bg-void-950 border border-gray-800 text-purple-300 font-bold">
                    {kingdomRoster.establishedCount}/7 Established • {kingdomRoster.missingCount} Missing
                  </span>
                </div>

                <div className="space-y-2.5">
                  {kingdomRoster.slots.map((slot) => {
                    const slotStatus = getExistenceStatusMeta(slot.existenceStatus);
                    return (
                      <div
                        key={slot.slotId}
                        className={`p-3.5 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                          slot.isEstablished
                            ? 'bg-void-950 border-purple-500/40'
                            : 'bg-void-950/60 border-gray-800/80'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5 mb-1">
                            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-void-900 text-gold-400 border border-gray-800">
                              Legend #{slot.rank}
                            </span>
                            <span className="text-[10px] font-mono text-gray-400">
                              {slot.targetClassification} ({slot.targetLevelRange})
                            </span>
                            {slot.isCanonicalException && (
                              <span className="text-[9px] font-mono uppercase px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/35">
                                Canonical Exception
                              </span>
                            )}
                          </div>

                          {slot.isEstablished ? (
                            <div className="space-y-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <CharacterIcon character={slot.entity} size="xs" />
                                <Link
                                  to={`/supremes/${slot.entityId}`}
                                  onMouseEnter={playHover}
                                  onClick={playClick}
                                  className="font-serif font-bold text-sm text-white hover:text-gold-400 transition-colors"
                                >
                                  {slot.entity.name}
                                </Link>
                                <span className="text-xs font-mono font-bold text-purple-300">
                                  Lv {slot.actualLevel} ({slot.actualClassification})
                                </span>
                              </div>
                              {slot.exceptionNote && (
                                <p className="text-[11px] text-amber-300/85 font-sans leading-snug">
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
                          <span className={`text-[9.5px] font-mono font-bold px-2 py-0.5 rounded-full border ${slotStatus.badgeClass}`}>
                            {slotStatus.label}
                          </span>
                          {slot.isEstablished && (
                            <Link
                              to={`/supremes/${slot.entityId}`}
                              className="text-[10px] font-mono text-emerald-400 hover:underline"
                            >
                              Dossier →
                            </Link>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Diplomatic Matrix */}
            <div className="p-6 md:p-8 rounded-2xl bg-void-900 border border-gray-800 space-y-6">
              <h2 className="font-serif font-bold text-xl text-white flex items-center gap-2">
                <Globe className="w-5 h-5 text-sky-400" /> Geopolitical & Diplomatic Matrix
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Alliances */}
                <div className="p-4 rounded-xl bg-void-950 border border-emerald-500/20">
                  <span className="text-xs font-mono text-emerald-400 font-bold flex items-center gap-1.5 mb-3">
                    <Handshake className="w-4 h-4" /> Military Alliances
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {kingdom.diplomaticRelationships.alliances.length > 0 ? (
                      kingdom.diplomaticRelationships.alliances.map((allyId) => {
                        const ally = getKingdomById(allyId);
                        return (
                          <Link
                            key={allyId}
                            to={`/kingdoms/${allyId}`}
                            onMouseEnter={playHover}
                            onClick={playClick}
                            className="text-xs font-mono px-2 py-1 rounded bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20 transition-colors border border-emerald-500/30"
                          >
                            {ally ? ally.name : allyId}
                          </Link>
                        );
                      })
                    ) : (
                      <span className="text-xs text-gray-500 font-mono">None (Neutral stance)</span>
                    )}
                  </div>
                </div>

                {/* Rivals */}
                <div className="p-4 rounded-xl bg-void-950 border border-red-500/20">
                  <span className="text-xs font-mono text-red-400 font-bold flex items-center gap-1.5 mb-3">
                    <Swords className="w-4 h-4" /> Belligerents & Rivals
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {kingdom.diplomaticRelationships.rivals.length > 0 ? (
                      kingdom.diplomaticRelationships.rivals.map((rivalId) => {
                        const rival = getKingdomById(rivalId);
                        return (
                          <Link
                            key={rivalId}
                            to={`/kingdoms/${rivalId}`}
                            onMouseEnter={playHover}
                            onClick={playClick}
                            className="text-xs font-mono px-2 py-1 rounded bg-red-500/10 text-red-300 hover:bg-red-500/20 transition-colors border border-red-500/30"
                          >
                            {rival ? rival.name : rivalId}
                          </Link>
                        );
                      })
                    ) : (
                      <span className="text-xs text-gray-500 font-mono">No active belligerents</span>
                    )}
                  </div>
                </div>

                {/* Trade Partners */}
                <div className="p-4 rounded-xl bg-void-950 border border-gold-500/20">
                  <span className="text-xs font-mono text-gold-400 font-bold flex items-center gap-1.5 mb-3">
                    <Building2 className="w-4 h-4" /> Trade Treaties
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {kingdom.diplomaticRelationships.tradePartners.length > 0 ? (
                      kingdom.diplomaticRelationships.tradePartners.map((partnerId) => {
                        const partner = getKingdomById(partnerId);
                        return (
                          <Link
                            key={partnerId}
                            to={`/kingdoms/${partnerId}`}
                            onMouseEnter={playHover}
                            onClick={playClick}
                            className="text-xs font-mono px-2 py-1 rounded bg-gold-500/10 text-gold-300 hover:bg-gold-500/20 transition-colors border border-gold-500/30"
                          >
                            {partner ? partner.name : partnerId}
                          </Link>
                        );
                      })
                    ) : (
                      <span className="text-xs text-gray-500 font-mono">Autonomous commerce</span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Synchronized Wars, Era Events, Runes & Chapters */}
            {kingdomDossier && (kingdomDossier.wars.length > 0 || kingdomDossier.eraEvents.length > 0 || kingdomDossier.originatedRunes.length > 0 || kingdomDossier.chapters.length > 0) && (
              <div className="p-6 md:p-8 rounded-2xl bg-void-900 border border-gray-800 space-y-5">
                <h2 className="font-serif font-bold text-xl text-white flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-gold-400" /> Connected World Archives (Wars, History, Runes &amp; Novel)
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-sans">
                  {kingdomDossier.wars.length > 0 && (
                    <div className="p-4 rounded-xl bg-void-950 border border-red-500/25 space-y-2">
                      <span className="text-[10px] font-mono uppercase font-bold text-red-400 block">Recorded Wars &amp; Active Fronts</span>
                      {kingdomDossier.wars.map((w) => (
                        <Link key={w.id} to="/wars" className="block text-gray-200 hover:text-gold-300">
                          • <strong className="text-white">{w.name}</strong> ({w.startDate} – {w.endDate})
                        </Link>
                      ))}
                      {kingdomDossier.frontlines.map((f) => (
                        <span key={f.id} className="block text-[11px] font-mono text-red-300">
                          Active Sector [{f.code}]: {f.region} ({f.intensity})
                        </span>
                      ))}
                    </div>
                  )}
                  {kingdomDossier.eraEvents.length > 0 && (
                    <div className="p-4 rounded-xl bg-void-950 border border-gold-500/25 space-y-2">
                      <span className="text-[10px] font-mono uppercase font-bold text-gold-400 block">Historical Era Milestones</span>
                      {kingdomDossier.eraEvents.map((ev) => (
                        <Link key={ev.id} to="/timeline" className="block text-gray-200 hover:text-gold-300">
                          • [{ev.eraRoman} • {ev.date}] {ev.title}
                        </Link>
                      ))}
                    </div>
                  )}
                  {kingdomDossier.originatedRunes.length > 0 && (
                    <div className="p-4 rounded-xl bg-void-950 border border-purple-500/25 space-y-2">
                      <span className="text-[10px] font-mono uppercase font-bold text-purple-400 block">Originated Elemental Runes</span>
                      {kingdomDossier.originatedRunes.map((r) => (
                        <Link key={r.id} to="/runes" className="inline-flex items-center gap-1.5 mr-2 px-2.5 py-1 rounded bg-purple-500/10 border border-purple-500/35 text-purple-200">
                          {r.glyph} {r.name} ({r.discoveryDate})
                        </Link>
                      ))}
                    </div>
                  )}
                  {kingdomDossier.artifacts?.length > 0 && (
                    <div className="md:col-span-2 p-4 rounded-xl bg-void-950 border border-amber-500/25 space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <span className="text-[10px] font-mono uppercase font-bold text-amber-400 block">
                            National Armory &amp; Grand Reliquary Holdings ({kingdomDossier.artifacts.length})
                          </span>
                          {kingdomArmory && (
                            <span className="text-[11px] text-gray-400 font-sans">
                              {kingdomArmory.name} (Founded {kingdomArmory.foundedDate})
                            </span>
                          )}
                        </div>
                        <Link
                          to={kingdomArmory ? `/reliquary?armory=${kingdomArmory.id}` : '/reliquary'}
                          className="text-[10px] font-mono text-gold-300 hover:underline"
                        >
                          Inspect Royal Armory →
                        </Link>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                        {kingdomDossier.artifacts.slice(0, 6).map((art) => (
                          <Link
                            key={art.id}
                            to={`/reliquary/${art.slug}`}
                            onClick={playClick}
                            className="px-3 py-2 rounded-lg bg-void-900/90 border border-gray-800 hover:border-gold-500/50 transition-colors flex items-center justify-between gap-2 min-w-0"
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              <ArtifactThumbnail artifact={art} size="xs" />
                              <span className="text-[11.5px] text-gray-200 truncate">{art.name}</span>
                            </div>
                            <span className="font-mono text-[10px] text-gold-400 shrink-0">Lv {art.powerLevel}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                  {kingdomDossier.chapters.length > 0 && (
                    <div className="md:col-span-2 p-4 rounded-xl bg-void-950 border border-emerald-500/25 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[10px] font-mono uppercase font-bold text-emerald-400 flex items-center gap-1.5">
                          <BookOpen className="w-3.5 h-3.5" />
                          Webnovel Chapters ({kingdomDossier.chapters.length})
                        </span>
                        {kingdomDossier.chapters.length > 6 && (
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
                                Show All {kingdomDossier.chapters.length} Chapters <ChevronDown className="w-3 h-3" />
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
                        {(showAllChapters ? kingdomDossier.chapters : kingdomDossier.chapters.slice(0, 6)).map((ch) => {
                          const cleanTitle = (ch.title || '').replace(/^Chapter\s+\d+:\s*/i, '');
                          return (
                            <Link
                              key={ch.id}
                              to={`/chapters/${ch.id}`}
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
              </div>
            )}
          </div>

          {/* Right Column: Ruler & Empire Cards */}
          <div className="space-y-8">
            {/* Sovereign Ruler Card */}
            {ruler && (
              <div className="p-6 rounded-2xl bg-void-900 border border-gray-800 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-gold-400 font-bold uppercase tracking-wider">
                    Sovereign Monarch
                  </span>
                  {rulerPowerInfo && (
                    <span 
                      className="text-[10px] font-mono px-2 py-0.5 rounded font-black border"
                      style={{ 
                        backgroundColor: `${rulerPowerInfo.badgeColor}20`,
                        color: rulerPowerInfo.badgeColor,
                        borderColor: `${rulerPowerInfo.badgeColor}40`
                      }}
                    >
                      {rulerPowerInfo.classification}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-4">
                  <CharacterIcon character={ruler} size="md" />
                  <div>
                    <h3 className="font-serif font-extrabold text-lg text-white">
                      {ruler.name}
                    </h3>
                    <p className="text-xs font-mono text-gray-400">{ruler.title}</p>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-void-950 border border-gray-800/80 space-y-2 text-xs font-mono">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">Combat Power:</span>
                    <span className="font-bold text-gold-400">
                      Lv {ruler.powerLevel} / 999 {rulerRankMeta ? `• Rank #${rulerRankMeta.globalRank}` : ''}
                    </span>
                  </div>
                  {rulerPowerInfo && (
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">Classification:</span>
                      <span className="font-bold" style={{ color: rulerPowerInfo.badgeColor }}>{rulerPowerInfo.classification}</span>
                    </div>
                  )}
                  {rulerStatusMeta && (
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">Existence Status:</span>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full border font-bold ${rulerStatusMeta.badgeClass}`}>
                        {rulerStatusMeta.label}
                      </span>
                    </div>
                  )}
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">Armament:</span>
                    <span className="text-gray-200 truncate ml-2">{ruler.weapon}</span>
                  </div>
                  <div className="border-t border-gray-800/60 pt-2">
                    <span className="text-gray-500 text-[10px] uppercase block mb-1">Destructive Potential</span>
                    <span className="text-[11px] text-gray-300 font-sans block leading-tight">
                      {ruler.destructiveTier}
                    </span>
                  </div>
                  {ruler.powerRationale && (
                    <div className="border-t border-gray-800/60 pt-2">
                      <span className="text-gray-500 text-[10px] uppercase block mb-1">Lore Rationale</span>
                      <span className="text-[11px] text-gray-400 font-sans block leading-relaxed">
                        {ruler.powerRationale}
                      </span>
                    </div>
                  )}
                </div>

                <Link
                  to={`/supremes/${ruler.id}`}
                  onMouseEnter={playHover}
                  onClick={playClick}
                  className="w-full py-2.5 rounded-xl bg-void-950 border border-gray-800 hover:border-gold-500 text-gray-300 hover:text-gold-400 font-serif font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-1.5"
                >
                  View Sovereign Dossier <ExternalLink className="w-3.5 h-3.5" />
                </Link>
              </div>
            )}

            {/* Empire Affiliation Card */}
            <div className="p-6 rounded-2xl bg-void-900 border border-gray-800 space-y-4">
              <span className="text-xs font-mono text-gray-400 font-bold uppercase tracking-wider block">
                Imperial Suzerainty
              </span>

              {empire ? (
                <>
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border"
                      style={{ 
                        backgroundColor: `${empire.bannerColor}20`,
                        borderColor: empire.bannerColor,
                        color: empire.bannerColor 
                      }}
                    >
                      <Building2 className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-serif font-bold text-base text-white">
                        {empire.name}
                      </h4>
                      <p className="text-xs font-mono text-gray-400">{empire.title}</p>
                    </div>
                  </div>

                  <p className="text-xs text-gray-300 font-sans leading-relaxed">
                    {empire.description}
                  </p>

                  <div className="p-3 rounded-xl bg-void-950 border border-gray-800 text-xs font-mono space-y-1.5">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Imperial Capital:</span>
                      <span className="text-gray-200">{empire.capitalCity}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Total Member Realms:</span>
                      <span className="text-gold-400 font-bold">{empire.memberKingdomIds.length} Kingdoms</span>
                    </div>
                  </div>

                  <Link
                    to={`/empires/${empire.id}`}
                    onMouseEnter={playHover}
                    onClick={playClick}
                    className="w-full py-2.5 rounded-xl bg-void-950 border border-gray-800 hover:border-gold-500 text-gray-300 hover:text-gold-400 font-serif font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-1.5"
                  >
                    View Empire Realm <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </>
              ) : (
                <div className="p-4 rounded-xl bg-void-950 border border-gray-800 text-center">
                  <Crown className="w-6 h-6 text-emerald-400 mx-auto mb-2" />
                  <h4 className="font-serif font-bold text-sm text-gray-200">Independent Sovereign Realm</h4>
                  <p className="text-xs font-sans text-gray-400 mt-1">
                    This kingdom owes no fealty to any imperial hegemony, governing under autonomous monarchical laws.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
