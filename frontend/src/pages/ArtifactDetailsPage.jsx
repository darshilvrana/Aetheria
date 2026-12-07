import React, { useEffect, useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Sword,
  Shield,
  Sparkles,
  BookOpen,
  Crown,
  Flame,
  Zap,
  AlertTriangle,
  History,
  MapPin,
  Users,
  ChevronRight,
} from 'lucide-react';
import { resolveArtifactDossier } from '../data/worldGraph.js';
import { getContinentName } from '../data/continents.js';
import { apiClient } from '../services/api.js';
import { useAudioContext } from '../context/AudioContext.jsx';
import { SaveToLibraryButton } from '../components/ui/SaveToLibraryButton.jsx';
import { CharacterIcon } from '../components/ui/CharacterVisual.jsx';
import { ArtifactArtwork, ArtifactThumbnail } from '../components/ui/ArtifactVisual.jsx';

export function ArtifactDetailsPage() {
  const { id } = useParams();
  const { playClick } = useAudioContext();
  const [remoteArtifact, setRemoteArtifact] = useState(null);

  const localDossier = useMemo(() => resolveArtifactDossier(id), [id]);

  useEffect(() => {
    const controller = new AbortController();
    apiClient
      .getArtifact(id, controller.signal)
      .then((res) => {
        if (res?.artifact) setRemoteArtifact(res.artifact);
      })
      .catch(() => {});
    return () => controller.abort();
  }, [id]);

  const artifact = remoteArtifact || localDossier?.artifact;

  useEffect(() => {
    if (artifact) {
      document.title = `${artifact.name} | Weapons & Artifacts — Aetheria`;
    } else {
      document.title = 'Artifact Not Found | Weapons & Artifacts';
    }
  }, [artifact]);

  if (!artifact) {
    return (
      <main className="min-h-screen bg-void-950 text-white pt-32 pb-20 px-4 text-center">
        <div className="max-w-md mx-auto p-8 rounded-2xl bg-void-900 border border-gray-800 space-y-4">
          <Sword className="w-12 h-12 text-gold-400 mx-auto" />
          <h1 className="font-serif text-2xl font-bold">Weapon / Artifact Record Not Found</h1>
          <p className="text-xs text-gray-400">No item matching "{id}" exists in the Weapons &amp; Artifacts archive.</p>
          <Link
            to="/reliquary"
            className="inline-block px-6 py-2.5 rounded-full bg-gold-500 text-void-950 font-serif font-bold text-xs uppercase"
          >
            Return to Weapons &amp; Artifacts
          </Link>
        </div>
      </main>
    );
  }

  const tier = localDossier?.tier;
  const armory = localDossier?.armory;
  const originalOwner = localDossier?.originalOwner;
  const currentOwner = localDossier?.currentOwner;
  const kingdoms = localDossier?.kingdoms || [];
  const runes = localDossier?.runes || [];
  const wars = localDossier?.wars || [];
  const timelineEvents = localDossier?.timelineEvents || [];
  const chapters = localDossier?.chapters || [];
  const relatedCharacters = localDossier?.relatedCharacters || [];
  const relatedArtifacts = localDossier?.relatedArtifacts || [];

  return (
    <main className="min-h-screen bg-void-950 text-white pt-24 pb-20 px-4 md:px-10">
      <div className="max-w-6xl mx-auto space-y-8">
        <Link
          to="/reliquary"
          onClick={playClick}
          className="inline-flex items-center gap-2 text-xs font-mono text-gray-400 hover:text-gold-400 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Weapons &amp; Artifacts
        </Link>

        {/* Hero Artifact Header Card */}
        <div className="p-6 md:p-8 rounded-2xl bg-void-900 border border-gold-500/35 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-4">
              <ArtifactArtwork artifact={artifact} />
            </div>

            <div className="lg:col-span-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-mono font-bold border ${tier?.badgeClass || 'bg-gold-500/15 text-gold-300 border-gold-500/40'}`}>
                    Tier {artifact.tierNumber} • {artifact.classification}
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-void-950 border border-gray-800 text-emerald-300">
                    Lv {artifact.powerLevel} ({artifact.powerRange})
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-mono bg-void-950 border border-gray-800 text-gold-300">
                    Status: {artifact.conditionStatus}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <SaveToLibraryButton
                    itemType="artifact"
                    itemId={artifact.id}
                    title={artifact.name}
                    subtitle={`Tier ${artifact.tierNumber} • Lv ${artifact.powerLevel}`}
                    href={`/reliquary/${artifact.slug}`}
                  />
                  {(artifact.categories || []).map((cat) => (
                    <span key={cat} className="px-2.5 py-0.5 rounded bg-void-950 border border-gray-800 text-[10.5px] font-mono text-gray-300">
                      {cat}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-xs font-mono text-gold-400 uppercase tracking-widest block mb-1">
                  {artifact.alternateName}
                </span>
                <h1 className="font-serif text-3xl sm:text-4xl font-black text-white">
                  {artifact.name}
                </h1>
                <span className="text-xs font-mono text-emerald-400 block mt-1">
                  {artifact.typeCategory}
                </span>
              </div>

              <p className="text-sm sm:text-base text-gray-200 font-sans leading-relaxed">
                {artifact.appearance}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-gray-800 text-xs">
                <div className="p-3.5 rounded-xl bg-void-950 border border-gray-800 space-y-1">
                  <span className="text-[10px] font-mono uppercase text-gray-500 block">Material Composition</span>
                  <div className="text-gray-200 font-sans">{artifact.materialComposition}</div>
                </div>
                <div className="p-3.5 rounded-xl bg-void-950 border border-gray-800 space-y-1">
                  <span className="text-[10px] font-mono uppercase text-gray-500 block">Creator &amp; Origin</span>
                  <div className="text-gray-200 font-sans">{artifact.creator} • {artifact.origin}</div>
                </div>
                <div className="p-3.5 rounded-xl bg-void-950 border border-gray-800 space-y-1">
                  <span className="text-[10px] font-mono uppercase text-gray-500 block">Creation Date</span>
                  <div className="text-emerald-300 font-mono font-bold">
                    {artifact.creationDate || 'Era Record'}
                  </div>
                  {artifact.creationDateType && (
                    <div className="text-[10px] font-mono text-gray-400">{artifact.creationDateType}</div>
                  )}
                </div>
                <div className="p-3.5 rounded-xl bg-void-950 border border-gray-800 space-y-1">
                  <span className="text-[10px] font-mono uppercase text-gray-500 block">Historical Era</span>
                  <div className="text-gold-300 font-mono">{artifact.historicalPeriod}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Detail Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 space-y-6">
            {/* Abilities, Combat & Constraints */}
            <div className="p-6 rounded-2xl bg-void-900 border border-gray-800 space-y-5">
              <h2 className="font-serif text-xl font-bold text-white flex items-center gap-2">
                <Zap className="w-5 h-5 text-gold-400" /> Abilities, Affinity &amp; Operational Constraints
              </h2>

              <div className="space-y-2">
                <span className="text-[10.5px] font-mono uppercase text-emerald-400 font-bold block">Special Abilities</span>
                <ul className="space-y-1.5 text-xs sm:text-sm text-gray-200 font-sans">
                  {(artifact.specialAbilities || []).map((ab, i) => (
                    <li key={i} className="p-3 rounded-xl bg-void-950 border border-gray-800">
                      ✦ {ab}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-4 rounded-xl bg-void-950 border border-gray-800 space-y-1.5">
                  <span className="text-[10px] font-mono uppercase text-gold-400 font-bold block">Combat Capabilities</span>
                  <p className="text-gray-300 font-sans leading-relaxed">{artifact.combatCapabilities}</p>
                </div>
                <div className="p-4 rounded-xl bg-void-950 border border-gray-800 space-y-1.5">
                  <span className="text-[10px] font-mono uppercase text-sky-400 font-bold block">Activation &amp; Cost</span>
                  <p className="text-gray-300 font-sans leading-relaxed">
                    <strong>Requires:</strong> {artifact.activationRequirements}
                  </p>
                  <p className="text-gray-400 font-mono text-[11px]">Draw: {artifact.energyConsumption}</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-void-950 border border-rose-500/30 space-y-2 text-xs">
                <span className="text-[10px] font-mono uppercase text-rose-400 font-bold flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5" /> Limitations, Weaknesses &amp; Drawbacks
                </span>
                <p className="text-gray-300 font-sans leading-relaxed">{artifact.limitationsAndWeaknesses}</p>
                {artifact.drawbacksAndCosts && (
                  <p className="text-amber-300/90 font-sans leading-relaxed pt-1 border-t border-rose-500/20">
                    <strong>Cost / Containment Note:</strong> {artifact.drawbacksAndCosts}
                  </p>
                )}
              </div>
            </div>

            {/* Ownership History & Historical Significance */}
            <div className="p-6 rounded-2xl bg-void-900 border border-gray-800 space-y-4">
              <h2 className="font-serif text-xl font-bold text-white flex items-center gap-2">
                <History className="w-5 h-5 text-gold-400" /> Forging Provenance &amp; Ownership Chronicle
              </h2>
              <p className="text-xs sm:text-sm text-gray-300 font-sans leading-relaxed">
                {artifact.historicalSignificance}
              </p>

              {(artifact.creationProcess || artifact.intendedWielder || artifact.restorationOrSealingHistory) && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {artifact.creationProcess && (
                    <div className="p-3.5 rounded-xl bg-void-950 border border-gray-800 space-y-1 sm:col-span-2">
                      <span className="text-[10px] font-mono uppercase text-gold-400 font-bold block">Manufacturing Process</span>
                      <p className="text-gray-300 font-sans leading-relaxed">{artifact.creationProcess}</p>
                    </div>
                  )}
                  {artifact.intendedWielder && (
                    <div className="p-3.5 rounded-xl bg-void-950 border border-gray-800 space-y-1">
                      <span className="text-[10px] font-mono uppercase text-emerald-400 font-bold block">Intended Wielder &amp; Mandate</span>
                      <p className="text-gray-300 font-sans leading-relaxed">{artifact.intendedWielder}</p>
                    </div>
                  )}
                  {artifact.restorationOrSealingHistory && (
                    <div className="p-3.5 rounded-xl bg-void-950 border border-gray-800 space-y-1">
                      <span className="text-[10px] font-mono uppercase text-sky-400 font-bold block">Sealing &amp; Restoration Record</span>
                      <p className="text-gray-300 font-sans leading-relaxed">{artifact.restorationOrSealingHistory}</p>
                    </div>
                  )}
                </div>
              )}

              <div className="space-y-2.5 pt-2">
                {(artifact.ownershipHistory || []).map((entry, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-void-950 border border-gray-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                    <div>
                      <span className="font-mono text-[10.5px] text-gold-400 font-bold block">{entry.period}</span>
                      <span className="font-serif font-bold text-white">{entry.holder}</span>
                    </div>
                    <span className="text-gray-400 font-sans">{entry.note}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Chapter Appearances & Synchronization */}
            <div className="p-6 rounded-2xl bg-void-900 border border-gray-800 space-y-4">
              <h2 className="font-serif text-xl font-bold text-white flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-emerald-400" /> Webnovel Chapter Appearances
              </h2>

              {chapters.length === 0 ? (
                <p className="text-xs font-mono text-gray-400">
                  Archival world-canon relic referenced across geopolitical and historical timelines; awaiting direct chapter manifestation in upcoming Volume One arcs.
                </p>
              ) : (
                <div className="space-y-3">
                  {(artifact.chapterAppearances || []).map((app, i) => {
                    const chObj = chapters.find((c) => c.id === app.chapterId);
                    return (
                      <Link
                        key={i}
                        to={`/chapters/${app.chapterId}`}
                        onClick={playClick}
                        className="block p-4 rounded-xl bg-void-950 border border-emerald-500/30 hover:border-emerald-400 transition-colors space-y-1"
                      >
                        <div className="flex items-center justify-between gap-2 text-xs font-mono">
                          <span className="text-gold-400 font-bold">
                            {chObj ? chObj.title : `Chapter ${app.chapterId}`}
                          </span>
                          <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 text-[10px] font-bold">
                            {app.eventType}
                          </span>
                        </div>
                        <p className="text-xs text-gray-300 font-sans">{app.summary}</p>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Right Sidebar: Owners, Kingdom Links, Runes & Wars */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="p-5 rounded-2xl bg-void-900 border border-gray-800 space-y-4 text-xs">
              <h3 className="font-serif font-bold text-base text-white flex items-center gap-2 border-b border-gray-800 pb-2.5">
                <Users className="w-4 h-4 text-gold-400" /> Owners &amp; Custody
              </h3>
              <div className="space-y-3">
                <div>
                  <span className="text-[10px] font-mono uppercase text-gray-500 block">Original Owner</span>
                  {originalOwner ? (
                    <Link to={`/supremes/${originalOwner.id}`} className="inline-flex items-center gap-2 text-gold-300 font-semibold hover:underline mt-1">
                      <CharacterIcon character={originalOwner} size="xs" className="!w-6 !h-6" />
                      <span>{originalOwner.name} (Lv {originalOwner.powerLevel})</span>
                    </Link>
                  ) : (
                    <span className="text-gray-200">{artifact.originalOwnerName}</span>
                  )}
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase text-gray-500 block">Current Holder</span>
                  {currentOwner ? (
                    <Link to={`/supremes/${currentOwner.id}`} className="inline-flex items-center gap-2 text-emerald-300 font-semibold hover:underline mt-1">
                      <CharacterIcon character={currentOwner} size="xs" className="!w-6 !h-6" />
                      <span>{currentOwner.name} (Lv {currentOwner.powerLevel})</span>
                    </Link>
                  ) : (
                    <span className="text-gray-200">{artifact.currentOwnerName}</span>
                  )}
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase text-gray-500 block">Current Location</span>
                  <span className="text-gray-300 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" /> {artifact.currentLocation}
                  </span>
                </div>
                {armory && (
                  <div className="pt-2 border-t border-gray-800/80 space-y-1">
                    <span className="text-[10px] font-mono uppercase text-amber-400 font-bold block">
                      {armory.category}
                    </span>
                    <Link
                      to={`/reliquary?armory=${armory.id}`}
                      onClick={playClick}
                      className="text-gold-300 font-serif font-bold hover:underline block"
                    >
                      {armory.name} →
                    </Link>
                    <p className="text-[11px] text-gray-400 font-sans leading-snug">
                      Founded {armory.foundedDate} • {armory.forgingCivilization}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Associated Kingdoms & Runes */}
            <div className="p-5 rounded-2xl bg-void-900 border border-gray-800 space-y-4 text-xs">
              <h3 className="font-serif font-bold text-base text-white flex items-center gap-2 border-b border-gray-800 pb-2.5">
                <Crown className="w-4 h-4 text-emerald-400" /> Realm &amp; Rune Links
              </h3>

              <div className="space-y-2">
                <span className="text-[10px] font-mono uppercase text-gray-500 block">Elemental Runes</span>
                <div className="flex flex-wrap gap-1.5">
                  {runes.length === 0 ? (
                    <span className="text-gray-400 font-mono">None (Conventional Metallurgy)</span>
                  ) : (
                    runes.map((r) => (
                      <Link
                        key={r.id}
                        to="/runes"
                        className="px-2.5 py-1 rounded-lg bg-purple-500/15 border border-purple-500/35 text-purple-300 font-mono hover:bg-purple-500/25"
                      >
                        {r.glyph} {r.name}
                      </Link>
                    ))
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-[10px] font-mono uppercase text-gray-500 block">Continents &amp; Kingdoms</span>
                <div className="flex flex-wrap gap-1.5">
                  {(artifact.associatedContinentIds || []).map((cid) => (
                    <Link key={cid} to="/world" className="px-2.5 py-1 rounded bg-void-950 border border-gray-800 text-gray-300 font-mono">
                      {getContinentName(cid)}
                    </Link>
                  ))}
                  {kingdoms.map((k) => (
                    <Link
                      key={k.id}
                      to={`/kingdoms/${k.id}`}
                      className="px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/35 text-emerald-300 hover:bg-emerald-500/20"
                    >
                      {k.name}
                    </Link>
                  ))}
                </div>
              </div>

              {wars.length > 0 && (
                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono uppercase text-gray-500 block">Recorded Conflicts</span>
                  {wars.map((w) => (
                    <Link key={w.id} to={`/wars/${w.id}`} className="block text-rose-300 hover:underline">
                      • {w.name}
                    </Link>
                  ))}
                </div>
              )}

              {relatedCharacters.length > 0 && (
                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono uppercase text-gray-500 block">Related Figures</span>
                  {relatedCharacters.map((c) => (
                    <Link key={c.id} to={`/supremes/${c.id}`} className="flex items-center gap-2 text-gold-300 hover:underline py-0.5">
                      <CharacterIcon character={c} size="xs" className="!w-6 !h-6" />
                      <span className="truncate">{c.name} (Lv {c.powerLevel})</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {relatedArtifacts.length > 0 && (
              <div className="p-5 rounded-2xl bg-void-900 border border-gray-800 space-y-3 text-xs">
                <h3 className="font-serif font-bold text-base text-white">Related Weapons &amp; Artifacts</h3>
                <div className="space-y-2">
                  {relatedArtifacts.map((other) => (
                    <Link
                      key={other.id}
                      to={`/reliquary/${other.slug}`}
                      onClick={playClick}
                      className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-void-950 border border-gray-800 hover:border-gold-500/50 transition-colors"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <ArtifactThumbnail artifact={other} size="xs" />
                        <span className="text-gray-200 truncate">{other.name}</span>
                      </div>
                      <span className="font-mono text-[10px] text-gold-400 shrink-0">Lv {other.powerLevel}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </main>
  );
}
