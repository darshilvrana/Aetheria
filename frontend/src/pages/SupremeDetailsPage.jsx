import React, { useEffect, useMemo, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  getLeaderById,
  getKingdomById,
} from '../data/worldData.js';
import { CONTINENTS_DATA, getContinentName } from '../data/continents.js';
import {
  getPowerClassification,
  POWER_CLASSIFICATION_THRESHOLDS,
  POWER_TIER_GROUPS,
  getExistenceStatusMeta,
} from '../data/powerSystem.js';
import {
  getGlobalLeaderRankMap,
  CANONICAL_EXCEPTIONS_BY_LEADER_ID,
  getKingdomLegendaryRoster,
  getAllIndexedIndividuals,
} from '../data/legendaryRosters.js';
import { resolveCharacterDossier } from '../data/worldGraph.js';
import { getCharacterMedia } from '../data/characterMedia.js';
import { useAudioContext } from '../context/AudioContext.jsx';
import { SaveToLibraryButton } from '../components/ui/SaveToLibraryButton.jsx';
import {
  CharacterIcon,
  CharacterPortrait,
  getDossierClassificationStamp,
} from '../components/ui/CharacterVisual.jsx';
import { ArtifactThumbnail } from '../components/ui/ArtifactVisual.jsx';
import { AetheriaSelect } from '../components/ui/AetheriaSelect.jsx';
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
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  Users,
  Eye,
  Brain,
  Trophy,
  Landmark,
  FileText,
} from 'lucide-react';

const DOSSIER_SECTIONS = [
  { id: 'identity', title: '01. Identity & Personal Information', icon: FileText },
  { id: 'appearance', title: '02. Physical Appearance', icon: Eye },
  { id: 'personality', title: '03. Personality & Psychology', icon: Brain },
  { id: 'powers', title: '04. Powers & Abilities', icon: Zap },
  { id: 'weapons', title: '05. Weapons & Artifacts', icon: Swords },
  { id: 'military', title: '06. Military & Political History', icon: Landmark },
  { id: 'relationships', title: '07. Relationships & Affiliations', icon: Users },
  { id: 'achievements', title: '08. Historical Achievements', icon: Trophy },
  { id: 'battles', title: '09. Battles & Wars', icon: Flame },
  { id: 'chapters', title: '10. Novel Chapter References', icon: BookOpen },
];

export function SupremeDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { playHover, playClick, playThunder } = useAudioContext();
  const [showAllChapters, setShowAllChapters] = useState(false);

  const [openSections, setOpenSections] = useState({
    identity: true,
    appearance: true,
    personality: true,
    powers: true,
    weapons: true,
    military: false,
    relationships: true,
    achievements: false,
    battles: true,
    chapters: true,
  });

  const allIndexed = useMemo(() => getAllIndexedIndividuals(), []);
  const curIdx = useMemo(() => allIndexed.findIndex((x) => x.id === id), [allIndexed, id]);
  const prevLeader = curIdx > 0 ? allIndexed[curIdx - 1] : null;
  const nextLeader = curIdx >= 0 && curIdx < allIndexed.length - 1 ? allIndexed[curIdx + 1] : null;

  const rawLeader = getLeaderById(id);
  const dossierGraph = rawLeader ? resolveCharacterDossier(rawLeader.id) : null;
  const leader = dossierGraph?.leader || rawLeader;

  const [isDecrypted, setIsDecrypted] = useState(() => (leader ? !leader.isHiddenExistence : true));

  useEffect(() => {
    if (leader) {
      setIsDecrypted(!leader.isHiddenExistence);
      document.title = `${leader.name} | Classified Character Dossier — Aetheria`;
    } else {
      document.title = 'Character Dossier Not Found | Aetheria';
    }
  }, [leader?.id, leader?.isHiddenExistence, leader?.name]);

  const relatedCharacters = useMemo(() => {
    if (!leader) return [];
    const sameKingdomOrCont = allIndexed.filter(
      (other) =>
        other.id !== leader.id &&
        ((leader.kingdomId && other.kingdomId === leader.kingdomId) ||
          other.continentId === leader.continentId)
    );
    sameKingdomOrCont.sort((a, b) => b.powerLevel - a.powerLevel);
    return sameKingdomOrCont.slice(0, 6);
  }, [allIndexed, leader]);

  if (!leader) {
    return (
      <main className="min-h-screen bg-void-950 text-white pt-32 pb-20 px-4 text-center">
        <div className="max-w-md mx-auto p-8 rounded-2xl bg-void-900 border border-gray-800 space-y-4">
          <Crown className="w-12 h-12 text-gold-400 mx-auto" />
          <h1 className="font-serif text-2xl font-bold">Character Dossier Not Found</h1>
          <p className="text-xs text-gray-400">
            No individual matching ID "{id}" exists inside the sovereign intelligence registry.
          </p>
          <Link
            to="/supremes"
            className="inline-block px-6 py-2.5 rounded-full bg-gold-500 text-void-950 font-serif font-bold text-xs uppercase"
          >
            Return to Supremes Directory
          </Link>
        </div>
      </main>
    );
  }

  const masked = Boolean(leader.isHiddenExistence && !isDecrypted);
  const kingdom = leader.kingdomId ? getKingdomById(leader.kingdomId) : null;
  const empire = dossierGraph?.empire || null;
  const continent = CONTINENTS_DATA.find((c) => c.id === leader.continentId);
  const powerInfo = getPowerClassification(leader.powerLevel);
  const stamp = getDossierClassificationStamp(leader.powerLevel);
  const statusId = leader.existenceStatus || (leader.isHiddenExistence ? 'Dormant' : 'Alive');
  const statusMeta = getExistenceStatusMeta(statusId);
  const rankMeta = getGlobalLeaderRankMap().get(leader.id);
  const canonicalException = CANONICAL_EXCEPTIONS_BY_LEADER_ID[leader.id] || null;
  const kingdomRoster = leader.kingdomId ? getKingdomLegendaryRoster(leader.kingdomId) : null;
  const legendSlot = kingdomRoster?.slots.find((s) => s.entityId === leader.id) || null;
  const mediaInfo = getCharacterMedia(leader.id);

  const handleToggleDecrypt = () => {
    if (!isDecrypted) playThunder();
    playClick();
    setIsDecrypted((prev) => !prev);
  };

  const toggleSection = (secId) => {
    playClick();
    setOpenSections((prev) => ({ ...prev, [secId]: !prev[secId] }));
  };

  const setAllSectionsExpanded = (expanded) => {
    playClick();
    setOpenSections(Object.fromEntries(DOSSIER_SECTIONS.map((s) => [s.id, expanded])));
  };

  return (
    <main className="min-h-screen bg-void-950 text-white pt-24 pb-24 px-4 md:px-10">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Top Classified Intelligence Navigation & Profile Switcher */}
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 pb-5 border-b border-gray-800/90">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-gray-400">
            <Link
              to="/supremes"
              onMouseEnter={playHover}
              onClick={playClick}
              className="inline-flex items-center gap-1.5 hover:text-gold-400 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> World Supremes Directory
            </Link>
            <span>/</span>
            <span className="capitalize text-emerald-400">
              {continent?.name || getContinentName(leader.continentId)}
            </span>
            <span>/</span>
            <span className="text-gold-400 font-bold">
              {masked ? 'CLASSIFIED RECORD' : leader.name}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Searchable Profile Switcher */}
            <div className="w-56 sm:w-64">
              <AetheriaSelect
                ariaLabel="Switch Character Dossier"
                icon={Users}
                variant="compact"
                searchable
                searchPlaceholder="Jump to any character..."
                value={leader.id}
                onChange={(nextId) => {
                  if (nextId && nextId !== leader.id) {
                    playClick();
                    navigate(`/supremes/${nextId}`);
                  }
                }}
                options={allIndexed.map((c) => ({
                  value: c.id,
                  label: c.name,
                  meta: c.powerInfo?.classification,
                  badge: `Lv ${c.powerLevel}`,
                }))}
              />
            </div>

            {prevLeader && (
              <Link
                to={`/supremes/${prevLeader.id}`}
                onClick={playClick}
                title={`Previous: ${prevLeader.name}`}
                className="p-2 rounded-xl bg-void-900 border border-gray-800 hover:border-gold-400 text-gray-300 hover:text-gold-300 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </Link>
            )}
            {nextLeader && (
              <Link
                to={`/supremes/${nextLeader.id}`}
                onClick={playClick}
                title={`Next: ${nextLeader.name}`}
                className="p-2 rounded-xl bg-void-900 border border-gray-800 hover:border-gold-400 text-gray-300 hover:text-gold-300 transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </Link>
            )}

            <SaveToLibraryButton
              itemType="character"
              itemId={leader.id}
              title={masked ? 'Sealed Transcendent' : leader.name}
              subtitle={`${powerInfo.classification} • ${continent?.name || ''}`}
              href={`/supremes/${leader.id}`}
            />
          </div>
        </div>

        {/* Restricted Classification Alert Banner */}
        {leader.isHiddenExistence && (
          <div
            className={`p-5 rounded-2xl border transition-all ${
              isDecrypted
                ? 'bg-purple-950/35 border-purple-500/50 shadow-[0_0_25px_rgba(147,51,234,0.2)]'
                : 'bg-void-900 border-rose-500/45 shadow-[0_0_20px_rgba(244,63,94,0.12)]'
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <AlertTriangle
                  className={`w-5 h-5 shrink-0 mt-0.5 ${isDecrypted ? 'text-purple-400' : 'text-rose-400'}`}
                />
                <div>
                  <h4 className="font-serif font-bold text-sm sm:text-base text-white">
                    {isDecrypted ? 'CLASSIFIED DOSSIER DECRYPTED' : 'RESTRICTED BEYOND-MORTAL EXISTENCE'}
                  </h4>
                  <p className="text-xs text-gray-300 font-sans mt-0.5">
                    {isDecrypted
                      ? 'Authorized clearance active — displaying canonical artwork, cosmology, and intelligence records.'
                      : leader.revealCondition || 'Security clearance required to view this transcendental record.'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onMouseEnter={playHover}
                onClick={handleToggleDecrypt}
                className={`px-4 py-2 rounded-xl font-mono font-bold text-xs uppercase tracking-wider transition-all inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer ${
                  isDecrypted
                    ? 'bg-purple-600/30 border border-purple-500 text-purple-200 hover:bg-purple-600 hover:text-white'
                    : 'bg-rose-500/20 border border-rose-500 text-rose-200 hover:bg-rose-500 hover:text-white'
                }`}
              >
                {isDecrypted ? (
                  <>
                    <Lock className="w-3.5 h-3.5" /> Re-Seal Intel
                  </>
                ) : (
                  <>
                    <Unlock className="w-3.5 h-3.5" /> Decrypt Dossier
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* MOBILE TOP COMPACT IDENTITY BAR (Icon + Name + Classification visible cleanly above portrait on <lg) */}
        <div className="lg:hidden p-4 rounded-2xl bg-void-900 border border-gold-500/35 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <CharacterIcon character={leader} size="sm" isMasked={masked} eager />
            <div className="min-w-0">
              <div className="text-[10px] font-mono text-emerald-400 uppercase truncate">
                DOSSIER // {leader.id.toUpperCase()}
              </div>
              <h2 className="font-serif text-lg font-extrabold text-white truncate">
                {masked ? '████████████' : leader.name}
              </h2>
            </div>
          </div>
          <span className={`px-2 py-0.5 rounded border text-[9.5px] font-mono font-bold shrink-0 ${stamp.badgeClass}`}>
            {stamp.label}
          </span>
        </div>

        {/* HERO CLASSIFIED MILITARY DOSSIER (LEFT: 2:3 ARTWORK | RIGHT: STRUCTURED METADATA) */}
        <motion.section
          key={leader.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="rounded-3xl p-[1px] bg-gradient-to-br from-gold-500/40 via-emerald-500/20 to-rose-500/25 shadow-2xl"
        >
          <div className="rounded-3xl bg-void-900/95 p-5 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* LEFT COLUMN: 2:3 FULL-BODY ARTWORK */}
            <div className="lg:col-span-4 xl:col-span-4 flex flex-col items-center gap-3">
              <CharacterPortrait
                character={leader}
                isMasked={masked}
                onDecrypt={leader.isHiddenExistence && !isDecrypted ? handleToggleDecrypt : null}
              />

              {/* Visual Manifest Reference Strip */}
              <div className="w-full max-w-[320px] px-3.5 py-2.5 rounded-xl bg-void-950/90 border border-gray-800/90 flex items-center justify-between text-[10.5px] font-mono text-gray-400">
                <span>Archive Code: {leader.id.toUpperCase()}</span>
                <span className={mediaInfo?.fullBodyGenerated ? 'text-emerald-400 font-bold' : 'text-amber-300'}>
                  {mediaInfo?.fullBodyGenerated ? '2:3 Artwork Verified' : 'Artwork Queued'}
                </span>
              </div>
            </div>

            {/* RIGHT COLUMN: STRUCTURED INTELLIGENCE FILE */}
            <div className="lg:col-span-8 xl:col-span-8 space-y-5 min-w-0">
              {/* Top Classification Strip & Compact Icon */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-gray-800/90">
                <div className="flex items-start gap-4 min-w-0">
                  <div className="hidden lg:block">
                    <CharacterIcon character={leader} size="md" isMasked={masked} eager />
                  </div>
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-[10.5px] font-mono">
                      <span className={`px-2.5 py-0.5 rounded border font-bold tracking-widest ${stamp.badgeClass}`}>
                        {stamp.label}
                      </span>
                      <span className={`px-2.5 py-0.5 rounded-full border font-bold ${statusMeta.badgeClass}`}>
                        {statusMeta.label}
                      </span>
                      {leader.isOneOfSevenStrongest && (
                        <span className="px-2.5 py-0.5 rounded-full bg-gold-500/20 text-gold-300 border border-gold-500/40 font-bold inline-flex items-center gap-1">
                          <Crown className="w-3 h-3" /> Top 7 Apex
                        </span>
                      )}
                    </div>

                    <h1 className="font-serif text-2xl sm:text-4xl font-black text-white leading-tight break-words">
                      {masked ? '████████████' : leader.name}
                    </h1>

                    <p className="text-sm font-mono text-gold-400 leading-snug">
                      {masked ? 'Classified Sovereign Designation' : leader.title}
                    </p>

                    {!masked && leader.aliases?.length > 0 && (
                      <p className="text-[11px] font-mono text-gray-400">
                        Known Aliases: <span className="text-gray-200">{leader.aliases.join(' • ')}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Power Level Box */}
                <div className="px-5 py-3.5 rounded-2xl bg-void-950 border border-gold-500/35 text-center shrink-0">
                  <span className="text-[9.5px] font-mono text-gray-500 uppercase tracking-widest block">
                    Power Rating
                  </span>
                  <div className="font-serif font-black text-3xl text-gold-400 leading-none mt-1">
                    Lv {masked ? '???' : leader.powerLevel}
                    <span className="text-xs font-mono text-gray-500 ml-1">/ 999</span>
                  </div>
                  <div
                    className="mt-2 text-[10.5px] font-mono font-bold px-2.5 py-0.5 rounded-full border inline-block"
                    style={{
                      backgroundColor: `${powerInfo.badgeColor}20`,
                      borderColor: `${powerInfo.badgeColor}40`,
                      color: powerInfo.badgeColor,
                    }}
                  >
                    {powerInfo.classification}
                  </div>
                </div>
              </div>

              {/* Structured Intelligence Spec Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 text-xs">
                <div className="p-3.5 rounded-xl bg-void-950/90 border border-gray-800 space-y-1">
                  <span className="text-[10px] font-mono uppercase text-gray-500 block">
                    Kingdom &amp; Continent
                  </span>
                  <div className="font-semibold text-emerald-300">
                    {kingdom ? (
                      <Link to={`/kingdoms/${kingdom.id}`} className="hover:underline">
                        {kingdom.name}
                      </Link>
                    ) : (
                      <span className="text-gray-200">{leader.governmentAffiliation || 'Unaligned'}</span>
                    )}
                  </div>
                  <div className="text-[11px] font-mono text-gray-400">
                    {continent?.name || getContinentName(leader.continentId)}
                    {empire && (
                      <>
                        {' '}
                        •{' '}
                        <Link to={`/empires/${empire.id}`} className="text-gold-300 hover:underline">
                          {empire.name}
                        </Link>
                      </>
                    )}
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-void-950/90 border border-gray-800 space-y-1">
                  <span className="text-[10px] font-mono uppercase text-gray-500 block">
                    Age &amp; Birth Date
                  </span>
                  <div className="font-mono font-bold text-emerald-300">
                    {masked ? 'Classified' : leader.ageText}
                  </div>
                  <div className="text-[11px] font-mono text-gray-400">
                    {masked ? 'Chronology Redacted' : `${leader.birthDate} (${leader.birthDateType || 'Canon'})`}
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-void-950/90 border border-gray-800 space-y-1">
                  <span className="text-[10px] font-mono uppercase text-gray-500 block">
                    Military / Political Rank
                  </span>
                  <div className="font-mono font-bold text-gold-300">
                    {rankMeta
                      ? rankMeta.scope === 'monarch'
                        ? `Monarch Rank #${rankMeta.globalRank} / ${rankMeta.totalInScope}`
                        : `Transcendent #${rankMeta.globalRank} / ${rankMeta.totalInScope}`
                      : leader.governmentAffiliation}
                  </div>
                  <div className="text-[11px] font-mono text-gray-400 truncate">
                    {dossierGraph?.authorityDesignation
                      ? `${dossierGraph.authorityDesignation.name} • ${dossierGraph.authorityDesignation.authorityClass}`
                      : leader.governmentAffiliation}
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-void-950/90 border border-gray-800 space-y-1">
                  <span className="text-[10px] font-mono uppercase text-gray-500 block">
                    Species &amp; Existence
                  </span>
                  <div className="font-semibold text-purple-300">
                    {masked ? 'Restricted Classification' : leader.species}
                  </div>
                  <div className="text-[11px] font-mono text-gray-400">
                    Status: {statusMeta.label}
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-void-950/90 border border-gray-800 space-y-1">
                  <span className="text-[10px] font-mono uppercase text-gray-500 block">
                    Elemental Affinity
                  </span>
                  <div className="font-semibold text-sky-300">
                    {masked ? 'Sealed Affinity' : leader.elementalAffinity || 'Runic Sovereignty'}
                  </div>
                  {!masked && dossierGraph?.runes?.length > 0 && (
                    <div className="flex flex-wrap gap-1 pt-0.5">
                      {dossierGraph.runes.map((r) => (
                        <Link
                          key={r.id}
                          to="/runes"
                          className="text-[10px] font-mono text-purple-300 hover:text-gold-300"
                        >
                          {r.glyph} {r.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                <div className="p-3.5 rounded-xl bg-void-950/90 border border-gray-800 space-y-1">
                  <span className="text-[10px] font-mono uppercase text-gray-500 block">
                    Signature Weapon
                  </span>
                  <div className="font-semibold text-amber-300">
                    {masked ? 'Sealed Armament' : leader.weapon || 'Innate Manifestation'}
                  </div>
                  {!masked && leader.currentMortalLevel && (
                    <div className="text-[11px] font-mono text-emerald-400">
                      Current Arc Vessel: Lv {leader.currentMortalLevel}
                    </div>
                  )}
                </div>
              </div>

              {/* Primary Abilities Strip */}
              {!masked && leader.abilities?.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[10px] font-mono uppercase text-gray-500 mr-1">
                    Primary Arts:
                  </span>
                  {leader.abilities.slice(0, 4).map((ab, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-lg bg-gold-500/10 border border-gold-500/30 text-[11px] font-mono text-gold-200"
                    >
                      {ab}
                    </span>
                  ))}
                </div>
              )}

              {/* Short Biography Executive Summary */}
              <div className="p-4 rounded-2xl bg-void-950/85 border-l-4 border-gold-500 text-xs sm:text-sm text-gray-300 font-sans leading-relaxed">
                {masked
                  ? 'Detailed biographical intelligence pertains to a non-public existence above mortal records. Decrypt dossier above to inspect full historical chronicle.'
                  : leader.biography}
              </div>
            </div>
          </div>
        </motion.section>

        {/* EXPANDABLE 10-CATEGORY CLASSIFIED DOSSIER SECTIONS */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-[10.5px] font-mono uppercase tracking-[0.2em] text-emerald-400 font-bold block">
                Structured Intelligence Ledger
              </span>
              <h2 className="font-serif text-2xl font-extrabold text-white">
                Complete Character Dossier Files
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setAllSectionsExpanded(true)}
                className="px-3 py-1.5 rounded-lg bg-void-900 border border-gray-800 hover:border-gold-500/50 text-[11px] font-mono text-gray-300 cursor-pointer"
              >
                Expand All
              </button>
              <button
                type="button"
                onClick={() => setAllSectionsExpanded(false)}
                className="px-3 py-1.5 rounded-lg bg-void-900 border border-gray-800 hover:border-gold-500/50 text-[11px] font-mono text-gray-300 cursor-pointer"
              >
                Collapse All
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {/* 01. IDENTITY & PERSONAL INFORMATION */}
            <DossierAccordion
              id="identity"
              meta={DOSSIER_SECTIONS[0]}
              open={openSections.identity}
              onToggle={() => toggleSection('identity')}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
                <InfoTile label="Canonical Name" value={masked ? '████████' : leader.name} />
                <InfoTile label="Official Title" value={masked ? 'Classified' : leader.title} />
                <InfoTile label="Birth Date" value={masked ? 'Redacted' : leader.birthDate} />
                <InfoTile label="Age & Lifespan" value={masked ? 'Redacted' : leader.ageText} />
                <InfoTile label="Birthplace" value={masked ? 'Redacted' : leader.birthplace} />
                <InfoTile label="Lineage / Ancestry" value={masked ? 'Redacted' : leader.ancestry} />
                <InfoTile label="Current Location" value={masked ? 'Classified' : (leader.currentLocation || kingdom?.name || getContinentName(leader.continentId))} />
                <InfoTile label="Origin Era" value={leader.eraOrigin ? String(leader.eraOrigin).toUpperCase() : 'Era III (1492 AE)'} />
                {leader.travelledContinentIds?.length > 0 && !masked && (
                  <InfoTile
                    label="Traversed Continents"
                    value={leader.travelledContinentIds.map((c) => getContinentName(c)).join(', ')}
                  />
                )}
              </div>
              {leader.revealCondition && (
                <div className="mt-3 p-3 rounded-xl bg-void-950 border border-purple-500/30 text-xs text-purple-200">
                  <span className="font-mono text-[10px] uppercase text-purple-400 font-bold block mb-0.5">
                    Intelligence Reveal Condition
                  </span>
                  {leader.revealCondition}
                </div>
              )}
            </DossierAccordion>

            {/* 02. PHYSICAL APPEARANCE */}
            <DossierAccordion
              id="appearance"
              meta={DOSSIER_SECTIONS[1]}
              open={openSections.appearance}
              onToggle={() => toggleSection('appearance')}
            >
              <div className="flex flex-col sm:flex-row items-start gap-4 text-xs">
                <CharacterIcon character={leader} size="lg" isMasked={masked} />
                <div className="space-y-2 flex-1">
                  <p className="text-sm text-gray-200 leading-relaxed font-sans">
                    {masked
                      ? 'Visual and physical biometric profile sealed pending clearance.'
                      : leader.physicalAppearance}
                  </p>
                  <div className="flex flex-wrap gap-2 text-[10.5px] font-mono text-gray-400 pt-1">
                    <span className="px-2.5 py-1 rounded bg-void-950 border border-gray-800">
                      Icon Asset: {mediaInfo?.iconGenerated ? 'Verified (1:1)' : 'Pending Generation'}
                    </span>
                    <span className="px-2.5 py-1 rounded bg-void-950 border border-gray-800">
                      Full-Body Asset: {mediaInfo?.fullBodyGenerated ? 'Verified (2:3)' : 'Pending Generation'}
                    </span>
                  </div>
                </div>
              </div>
            </DossierAccordion>

            {/* 03. PERSONALITY & PSYCHOLOGY */}
            <DossierAccordion
              id="personality"
              meta={DOSSIER_SECTIONS[2]}
              open={openSections.personality}
              onToggle={() => toggleSection('personality')}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 rounded-xl bg-void-950 border border-gray-800 space-y-1">
                  <span className="font-mono text-[10px] uppercase text-gold-400 font-bold block">
                    Temperament &amp; Mindset
                  </span>
                  <p className="text-gray-300 leading-relaxed">
                    {masked
                      ? 'Psychological dossier encrypted.'
                      : leader.personality || leader.existenceStatusDetail || statusMeta.summary}
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-void-950 border border-gray-800 space-y-1">
                  <span className="font-mono text-[10px] uppercase text-emerald-400 font-bold block">
                    Character Arc &amp; Existence State
                  </span>
                  <p className="text-gray-300 leading-relaxed">
                    {masked
                      ? statusMeta.summary
                      : leader.characterDevelopment || leader.existenceStatusDetail || statusMeta.summary}
                  </p>
                </div>
              </div>
            </DossierAccordion>

            {/* 04. POWERS & ABILITIES */}
            <DossierAccordion
              id="powers"
              meta={DOSSIER_SECTIONS[3]}
              open={openSections.powers}
              onToggle={() => toggleSection('powers')}
            >
              <div className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {(leader.abilities || []).map((ab, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-void-950 border border-gray-800 flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-lg bg-gold-500/15 border border-gold-500/35 flex items-center justify-center font-mono text-[11px] font-bold text-gold-400 shrink-0">
                        0{idx + 1}
                      </span>
                      <span className="font-serif font-bold text-sm text-gray-100">
                        {masked ? '████████████' : ab}
                      </span>
                    </div>
                  ))}
                </div>

                {!masked && (leader.supernaturalAbilities?.length > 0 || leader.passiveAbilities?.length > 0 || leader.skillsAndTalents?.length > 0) && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {leader.supernaturalAbilities?.length > 0 && (
                      <ListCard title="Supernatural Arts" color="text-purple-400" items={leader.supernaturalAbilities} />
                    )}
                    {leader.passiveAbilities?.length > 0 && (
                      <ListCard title="Passive Auras" color="text-sky-400" items={leader.passiveAbilities} />
                    )}
                    {leader.skillsAndTalents?.length > 0 && (
                      <ListCard title="Special Skills & Talents" color="text-emerald-400" items={leader.skillsAndTalents} />
                    )}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <ListCard
                    title="Tactical Strengths"
                    color="text-emerald-400"
                    bullet="✦"
                    items={
                      masked
                        ? ['Classified combat superiority metrics.']
                        : leader.strengths?.length > 0
                        ? leader.strengths
                        : leader.secondaryAbilities?.length > 0
                        ? leader.secondaryAbilities
                        : [powerInfo.worldbuildingMeaning]
                    }
                  />
                  <ListCard
                    title="Vulnerabilities & Weaknesses"
                    color="text-rose-400"
                    bullet="✕"
                    items={
                      masked
                        ? ['Classified counter-measures.']
                        : leader.weaknesses?.length > 0
                        ? leader.weaknesses
                        : [leader.existenceStatusDetail || 'No trivial mortal weakness recorded.']
                    }
                  />
                </div>

                {!masked && (
                  <div className="p-3.5 rounded-xl bg-void-950 border border-gold-500/25 space-y-1">
                    <span className="font-mono text-[10px] uppercase text-gold-400 font-bold block">
                      Power Scale Justification ({leader.destructiveTier})
                    </span>
                    <p className="text-gray-300 leading-relaxed">
                      {canonicalException ? canonicalException.reason : (leader.powerRationale || powerInfo.worldbuildingMeaning)}
                    </p>
                  </div>
                )}
              </div>
            </DossierAccordion>

            {/* 05. WEAPONS & ARTIFACTS */}
            <DossierAccordion
              id="weapons"
              meta={DOSSIER_SECTIONS[4]}
              open={openSections.weapons}
              onToggle={() => toggleSection('weapons')}
            >
              <div className="space-y-3 text-xs">
                <div className="p-3.5 rounded-xl bg-void-950 border border-gray-800">
                  <span className="font-mono text-[10px] uppercase text-gold-400 font-bold block mb-1">
                    Signature Armament
                  </span>
                  <span className="font-serif font-bold text-base text-white">
                    {masked ? 'Sealed Signature Armament' : (leader.weapon || 'Innate Manifestation')}
                  </span>
                </div>

                {!masked && dossierGraph?.artifacts?.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {dossierGraph.artifacts.map((art) => (
                      <Link
                        key={art.id}
                        to={`/reliquary/${art.slug}`}
                        onClick={playClick}
                        className="p-3 rounded-xl bg-void-950 border border-amber-500/30 hover:border-gold-400 transition-colors flex items-center justify-between gap-2.5"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <ArtifactThumbnail artifact={art} size="sm" />
                          <div className="min-w-0">
                            <div className="font-serif font-bold text-white truncate">{art.name}</div>
                            <div className="text-[10.5px] font-mono text-emerald-400 truncate">
                              {art.classification} • {art.conditionStatus}
                            </div>
                          </div>
                        </div>
                        <span className="font-mono text-[10px] font-bold text-gold-300 shrink-0">
                          Lv {art.powerLevel}
                        </span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </DossierAccordion>

            {/* 06. MILITARY & POLITICAL HISTORY */}
            <DossierAccordion
              id="military"
              meta={DOSSIER_SECTIONS[5]}
              open={openSections.military}
              onToggle={() => toggleSection('military')}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
                <InfoTile label="Political Authority" value={leader.governmentAffiliation || leader.ancientFaction || 'Independent'} />
                <InfoTile label="Sovereign Realm" value={kingdom ? kingdom.name : 'Trans-Continental / Sovereignless'} />
                <InfoTile label="Imperial Hegemony" value={empire ? `${empire.name} (${empire.diplomaticStatus})` : 'Non-Vassal / Independent'} />
                {legendSlot && (
                  <InfoTile
                    label="Kingdom Roster Position"
                    value={`Slot #${legendSlot.rank} (${legendSlot.targetClassification})`}
                  />
                )}
                {dossierGraph?.authorityDesignation && (
                  <InfoTile
                    label="Command Authority Tier"
                    value={`${dossierGraph.authorityDesignation.name} (${dossierGraph.authorityDesignation.authorityClass})`}
                  />
                )}
              </div>
            </DossierAccordion>

            {/* 07. RELATIONSHIPS & AFFILIATIONS */}
            <DossierAccordion
              id="relationships"
              meta={DOSSIER_SECTIONS[6]}
              open={openSections.relationships}
              onToggle={() => toggleSection('relationships')}
            >
              <div className="space-y-4 text-xs">
                {!masked && leader.relationships?.length > 0 && (
                  <ListCard
                    title="Canonical Bloodlines, Alliances & Rivalries"
                    color="text-emerald-400"
                    items={leader.relationships}
                  />
                )}

                {relatedCharacters.length > 0 && (
                  <div className="space-y-2">
                    <span className="font-mono text-[10px] uppercase text-gold-400 font-bold block">
                      Related Regional &amp; Continental Figures
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                      {relatedCharacters.map((other) => (
                        <Link
                          key={other.id}
                          to={`/supremes/${other.id}`}
                          onClick={playClick}
                          className="group p-3 rounded-xl bg-void-950 border border-gray-800 hover:border-gold-400/60 transition-all flex items-center gap-3"
                        >
                          <CharacterIcon
                            character={other}
                            size="sm"
                            isMasked={Boolean(other.isHiddenExistence)}
                          />
                          <div className="min-w-0 flex-1">
                            <div className="font-serif font-bold text-white group-hover:text-gold-300 truncate">
                              {other.isHiddenExistence ? 'Classified Legend' : other.name}
                            </div>
                            <div className="text-[10.5px] font-mono text-gray-400 truncate">
                              Lv {other.powerLevel} • {getContinentName(other.continentId)}
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </DossierAccordion>

            {/* 08. HISTORICAL ACHIEVEMENTS */}
            <DossierAccordion
              id="achievements"
              meta={DOSSIER_SECTIONS[7]}
              open={openSections.achievements}
              onToggle={() => toggleSection('achievements')}
            >
              <div className="space-y-3 text-xs">
                {!masked && leader.achievements?.length > 0 && (
                  <ListCard title="Recorded Milestones & Feats" color="text-gold-400" items={leader.achievements} />
                )}
                {!masked && leader.historicalSignificance && (
                  <div className="p-3.5 rounded-xl bg-void-950 border border-gray-800">
                    <span className="font-mono text-[10px] uppercase text-emerald-400 font-bold block mb-1">
                      Historical Significance
                    </span>
                    <p className="text-gray-300 leading-relaxed">{leader.historicalSignificance}</p>
                  </div>
                )}
              </div>
            </DossierAccordion>

            {/* 09. BATTLES & WARS */}
            <DossierAccordion
              id="battles"
              meta={DOSSIER_SECTIONS[8]}
              open={openSections.battles}
              onToggle={() => toggleSection('battles')}
            >
              <div className="space-y-3 text-xs">
                {!masked && leader.majorBattles?.length > 0 && (
                  <ListCard title="Documented Campaigns & Battles" color="text-rose-400" items={leader.majorBattles} />
                )}

                {!masked && (dossierGraph?.wars?.length > 0 || dossierGraph?.eraEvents?.length > 0) && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {dossierGraph.wars.length > 0 && (
                      <div className="p-3.5 rounded-xl bg-void-950 border border-red-500/25 space-y-1.5">
                        <span className="font-mono text-[10px] uppercase font-bold text-red-400 block">
                          Linked Continental Wars ({dossierGraph.wars.length})
                        </span>
                        {dossierGraph.wars.map((w) => (
                          <Link
                            key={w.id}
                            to={`/wars/${w.id}`}
                            onClick={playClick}
                            className="block text-gray-200 hover:text-gold-300 underline decoration-dotted"
                          >
                            • {w.name} ({w.startDate})
                          </Link>
                        ))}
                      </div>
                    )}
                    {dossierGraph.eraEvents.length > 0 && (
                      <div className="p-3.5 rounded-xl bg-void-950 border border-gold-500/25 space-y-1.5">
                        <span className="font-mono text-[10px] uppercase font-bold text-gold-400 block">
                          Historical Timeline Events ({dossierGraph.eraEvents.length})
                        </span>
                        {dossierGraph.eraEvents.map((ev) => (
                          <Link
                            key={ev.id}
                            to="/timeline"
                            onClick={playClick}
                            className="block text-gray-200 hover:text-gold-300 underline decoration-dotted"
                          >
                            • [{ev.eraRoman}] {ev.title}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </DossierAccordion>

            {/* 10. NOVEL CHAPTER REFERENCES */}
            <DossierAccordion
              id="chapters"
              meta={DOSSIER_SECTIONS[9]}
              open={openSections.chapters}
              onToggle={() => toggleSection('chapters')}
            >
              <div className="space-y-4 text-xs">
                {!masked && dossierGraph?.chapters?.length > 0 ? (
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[10.5px] uppercase font-bold text-emerald-400">
                        Appearances &amp; Citations ({dossierGraph.chapters.length} Chapters)
                      </span>
                      {dossierGraph.chapters.length > 9 && (
                        <button
                          type="button"
                          onClick={() => {
                            playClick();
                            setShowAllChapters((prev) => !prev);
                          }}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-void-950 border border-emerald-500/35 text-[10.5px] font-mono text-emerald-300 cursor-pointer"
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
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                      {(showAllChapters ? dossierGraph.chapters : dossierGraph.chapters.slice(0, 9)).map((ch) => {
                        const cleanTitle = (ch.title || '').replace(/^Chapter\s+\d+:\s*/i, '');
                        return (
                          <Link
                            key={ch.id}
                            to={`/chapters/${ch.id}`}
                            onClick={playClick}
                            className="px-3 py-2 rounded-lg bg-void-950 border border-gray-800 hover:border-emerald-500/50 text-emerald-300 hover:text-emerald-200 transition-colors flex items-center gap-2 min-w-0"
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
                ) : (
                  <p className="text-gray-400 font-mono">
                    {masked
                      ? 'Novel chapter links sealed until dossier decryption.'
                      : 'Referenced within historical world records; no direct POV chapter appearance logged yet.'}
                  </p>
                )}

                {leader.secretLore && isDecrypted && (
                  <div className="p-4 rounded-xl bg-purple-950/30 border border-purple-500/40 text-purple-200">
                    <span className="font-mono font-bold text-purple-400 block mb-1 uppercase tracking-wider text-[10px]">
                      ✦ Secret Ancient Lore (Canonical)
                    </span>
                    {leader.secretLore}
                  </div>
                )}
              </div>
            </DossierAccordion>
          </div>
        </section>

        {/* Bottom Power Hierarchy Reference Bar */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-4">
          <div className="lg:col-span-5 p-6 rounded-2xl bg-void-900 border border-gray-800 space-y-3 text-xs text-gray-400">
            <h3 className="font-serif font-bold text-base text-white flex items-center gap-2">
              <Shield className="w-4 h-4 text-gold-400" /> Destructive Potential &amp; Rules
            </h3>
            <p className="text-gold-400 font-serif font-bold text-sm">{leader.destructiveTier}</p>
            <p className="text-gray-300 leading-relaxed">{powerInfo.destructivePotential}</p>
            <p className="leading-relaxed border-t border-gray-800 pt-2">
              All power ratings follow Aetheria’s canonical 0–999 scale (strict Lv 100 ceiling for ordinary mortals; independent of XP command ranks).
            </p>
          </div>

          <div className="lg:col-span-7 p-6 rounded-2xl bg-void-900 border border-gray-800 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-serif font-bold text-base text-white flex items-center gap-2">
                <Award className="w-4 h-4 text-emerald-400" /> Canonical 0–999 Hierarchy Reference
              </h3>
              <span className="text-[10px] font-mono text-gray-400">
                {POWER_CLASSIFICATION_THRESHOLDS.length} Tiers
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs font-mono">
              {POWER_CLASSIFICATION_THRESHOLDS.map((tier) => {
                const isCurrent = tier.classification === powerInfo.classification;
                const group = POWER_TIER_GROUPS[tier.tierGroup] || POWER_TIER_GROUPS.mortal;
                return (
                  <div
                    key={tier.classification}
                    className={`p-2 rounded-lg flex items-center justify-between border ${
                      isCurrent
                        ? 'bg-gold-500/15 border-gold-500 text-gold-300 font-bold'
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
                        {tier.minLevel === tier.maxLevel ? `Lv ${tier.minLevel}` : `${tier.minLevel}–${tier.maxLevel}`}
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
        </section>
      </div>
    </main>
  );
}

function DossierAccordion({ id, meta, open, onToggle, children }) {
  const Icon = meta.icon;
  return (
    <div className="rounded-2xl bg-void-900/90 border border-gray-800/95 overflow-hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={`dossier-panel-${id}`}
        onClick={onToggle}
        className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left hover:bg-void-950/60 transition-colors cursor-pointer"
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-void-950 border border-gold-500/30 flex items-center justify-center shrink-0">
            <Icon className="w-4 h-4 text-gold-400" />
          </div>
          <span className="font-serif font-bold text-sm sm:text-base text-white truncate">
            {meta.title}
          </span>
        </div>
        {open ? (
          <ChevronUp className="w-4 h-4 text-gold-400 shrink-0" />
        ) : (
          <ChevronDown className="w-4 h-4 text-gray-500 shrink-0" />
        )}
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`dossier-panel-${id}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 pt-2 border-t border-gray-800/80">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function InfoTile({ label, value }) {
  return (
    <div className="p-3 rounded-xl bg-void-950 border border-gray-800/90">
      <span className="font-mono text-[10px] uppercase text-gray-500 block">{label}</span>
      <span className="font-semibold text-gray-200 block mt-0.5">{value || '—'}</span>
    </div>
  );
}

function ListCard({ title, color, bullet = '•', items = [] }) {
  return (
    <div className="p-3.5 rounded-xl bg-void-950 border border-gray-800/90 space-y-1.5">
      <span className={`font-mono text-[10px] uppercase font-bold block ${color}`}>{title}</span>
      <ul className="space-y-1 text-gray-300 font-sans leading-relaxed">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-1.5">
            <span className={`${color} shrink-0`}>{bullet}</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
