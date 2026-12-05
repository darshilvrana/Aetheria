/**
 * AETHERIA: UNIFIED CANONICAL WORLD GRAPH & RELATIONSHIP RESOLVER
 *
 * Single derived query layer linking:
 * Continents <-> 52 Kingdoms <-> 7 Empires <-> 137 Characters (52 Monarchs + 85 Transcendents)
 * <-> 6 Elemental Sanctums (Runes) <-> 4 Historical Eras <-> Wars & Frontlines <-> Webnovel Chapters <-> Gallery
 *
 * ZERO data duplication: every lookup resolves live from canonical sources.
 */
import { KINGDOMS_DATA, LEADERS_DATA, EMPIRES_DATA, getKingdomById, getLeaderById, getEmpireById } from './worldData.js';
import { CONTINENTS_DATA, getContinentName } from './continents.js';
import { RUNES_DATA, getRuneById, resolveRuneIdsFromAffinity } from './runes.js';
import {
  WARS_DATA,
  ACTIVE_FRONTLINES_DATA,
  HISTORICAL_BATTLES_DATA,
  getWarById,
  getWarsByContinent,
  getWarsByKingdom,
  getWarsByEmpire,
  getWarsByCharacter,
  getWarsByRune,
  getFrontlinesByKingdom,
  getFrontlinesByCharacter,
  getFrontlinesByWar,
  getBattlesByWar,
  getFutureBattlesByWar,
} from './wars.js';
import { ERAS_DATA, CONTINENT_CHRONICLES } from './eras.js';
import { CHAPTERS_DATA } from './chapters.js';
import { GALLERY_DATA } from './gallery.js';
import { getPowerClassification, getExistenceStatusMeta } from './powerSystem.js';
import { getKingdomLegendaryRoster, getGlobalLeaderRankMap, HISTORICAL_EXISTENCE_RECORDS } from './legendaryRosters.js';
import { CANONICAL_PLAYER_RANKS } from './playerProgression.js';
import { enrichKingdomRecord, enrichLeaderRecord } from './canonEnrichment.js';
import {
  ARMORIES_DATA,
  ARMORIES_BY_ID,
  getArmoryById,
  getArmoryForKingdom,
  getArmoryForArtifact,
} from './armories.js';
import {
  ARTIFACTS_DATA,
  ARTIFACT_TIER_BY_ID,
  getArtifactByIdOrSlug,
  getArtifactsByOwnerId,
  getArtifactsByKingdomId,
  getArtifactsByChapterId,
  getArtifactsByRuneId,
} from './artifacts.js';

const CONTINENT_FALLBACK_RUNE = {
  solaria: 'lux-celestia',
  kaelros: 'cryo-frostfang',
  virendra: 'terra-monolith',
  ashenfell: 'ignis-prime',
  nadirah: 'zephyr-tempest',
  umbralis: 'umbra-abyss',
  aethelheim: 'lux-celestia',
};

/**
 * Resolves a character's canonical elemental rune IDs and display affinity without contradicting
 * their established weapon, abilities, or continent lore.
 */
export function resolveCharacterRunes(leader) {
  if (!leader) return { runeIds: [], runes: [], affinityLabel: 'None' };

  const rawSource = leader.elementalAffinity
    ? leader.elementalAffinity
    : `${leader.weapon || ''} ${(leader.abilities || []).join(' ')} ${leader.title || ''}`;

  let runeIds = resolveRuneIdsFromAffinity(rawSource);
  if (runeIds.length === 0) {
    runeIds = [CONTINENT_FALLBACK_RUNE[leader.continentId] || 'lux-celestia'];
  }

  const runes = runeIds.map((id) => getRuneById(id)).filter(Boolean);
  const affinityLabel = leader.elementalAffinity || runes.map((r) => r.name).join(' / ');

  return { runeIds, runes, affinityLabel };
}

/**
 * Maps any leader's government/title position cleanly onto the 16 canonical Authority Designations
 * while preserving the strict separation from Combat Power Level (0–999).
 */
export function resolveAuthorityDesignation(leader) {
  if (!leader) return CANONICAL_PLAYER_RANKS[0];
  if (leader.isHiddenExistence) {
    if (leader.powerLevel >= 700) return CANONICAL_PLAYER_RANKS[15]; // God
    if (leader.powerLevel >= 450) return CANONICAL_PLAYER_RANKS[14]; // DemiGod
    if (leader.powerLevel >= 250) return CANONICAL_PLAYER_RANKS[13]; // Saint
    return CANONICAL_PLAYER_RANKS[12]; // Emperor-tier ancient entity
  }
  const isEmperor = EMPIRES_DATA.some((e) => e.emperorLeaderId === leader.id);
  if (isEmperor) return CANONICAL_PLAYER_RANKS[12]; // Emperor (Political Hegemon)
  const titleLower = `${leader.title || ''} ${leader.name || ''}`.toLowerCase();
  if (titleLower.includes('consul') || titleLower.includes('premier') || titleLower.includes('chancellor')) {
    return CANONICAL_PLAYER_RANKS[10]; // Consul
  }
  if (titleLower.includes('archon') || titleLower.includes('oracle') || titleLower.includes('patriarch')) {
    return CANONICAL_PLAYER_RANKS[9]; // Archon
  }
  if (titleLower.includes('duke') || titleLower.includes('duchess') || titleLower.includes('margrave') || titleLower.includes('baron')) {
    return CANONICAL_PLAYER_RANKS[8]; // Duke
  }
  if (titleLower.includes('governor') || titleLower.includes('director')) {
    return CANONICAL_PLAYER_RANKS[7]; // Governor
  }
  if (titleLower.includes('warlord') || titleLower.includes('chieftain')) {
    return CANONICAL_PLAYER_RANKS[6]; // Warlord
  }
  return CANONICAL_PLAYER_RANKS[11]; // King / Crowned Sovereign
}

export function getAllTimelineEvents() {
  return ERAS_DATA.flatMap((era) =>
    (era.timelineEvents || []).map((ev) => ({
      ...ev,
      eraId: era.id,
      eraRoman: era.roman,
      eraName: era.name,
      isFuture: !!era.isFuture,
    }))
  ).sort((a, b) => a.sortOrder - b.sortOrder);
}

/**
 * Resolves full interconnected Character Dossier by canonical ID.
 */
export function resolveCharacterDossier(leaderId) {
  const rawLeader = getLeaderById(leaderId);
  if (!rawLeader) return null;

  const kingdom = rawLeader.kingdomId ? getKingdomById(rawLeader.kingdomId) : null;
  const empire = kingdom?.empireId
    ? getEmpireById(kingdom.empireId)
    : EMPIRES_DATA.find((e) => e.emperorLeaderId === rawLeader.id) || null;
  const continent = CONTINENTS_DATA.find((c) => c.id === rawLeader.continentId) || null;
  const powerInfo = getPowerClassification(rawLeader.powerLevel);
  const statusId = rawLeader.existenceStatus || (rawLeader.isHiddenExistence ? 'Dormant' : 'Alive');
  const statusMeta = getExistenceStatusMeta(statusId);
  const rankMeta = getGlobalLeaderRankMap().get(rawLeader.id) || null;
  const roster = rawLeader.kingdomId ? getKingdomLegendaryRoster(rawLeader.kingdomId) : null;
  const rosterSlot = roster?.slots.find((s) => s.entityId === rawLeader.id) || null;
  const { runeIds, runes, affinityLabel } = resolveCharacterRunes(rawLeader);
  const authorityDesignation = resolveAuthorityDesignation(rawLeader);
  const wars = getWarsByCharacter(rawLeader.id);
  const frontlines = getFrontlinesByCharacter(rawLeader.id);
  const chapters = CHAPTERS_DATA.filter((ch) => (ch.characterIds || []).includes(rawLeader.id));
  const eraEvents = getAllTimelineEvents().filter(
    (ev) =>
      (ev.characterIds || []).includes(rawLeader.id) ||
      (ev.figures || []).some((f) => f.toLowerCase().includes(rawLeader.name.toLowerCase()))
  );
  const artifacts = getArtifactsByOwnerId(rawLeader.id);
  const leader = enrichLeaderRecord(
    {
      ...rawLeader,
      weaponArtifactIds: artifacts.map((a) => a.id),
      relatedEventIds: eraEvents.map((e) => e.id),
    },
    kingdom,
    runeIds,
    (kid) => getKingdomById(kid)?.name || kid
  );

  return {
    leader,
    kingdom,
    empire,
    continent,
    powerInfo,
    statusId,
    statusMeta,
    rankMeta,
    rosterSlot,
    runeIds,
    runes,
    affinityLabel,
    authorityDesignation,
    wars,
    frontlines,
    chapters,
    eraEvents,
    artifacts,
  };
}

/**
 * Resolves full interconnected Kingdom Dossier by canonical ID.
 */
export function resolveKingdomDossier(kingdomId) {
  const rawKingdom = getKingdomById(kingdomId);
  if (!rawKingdom) return null;

  const ruler = rawKingdom.rulerLeaderId ? getLeaderById(rawKingdom.rulerLeaderId) : null;
  const empire = rawKingdom.empireId ? getEmpireById(rawKingdom.empireId) : null;
  const continent = CONTINENTS_DATA.find((c) => c.id === rawKingdom.continentId) || null;
  const roster = getKingdomLegendaryRoster(rawKingdom.id);
  const wars = getWarsByKingdom(rawKingdom.id);
  const frontlines = getFrontlinesByKingdom(rawKingdom.id);
  const chapters = CHAPTERS_DATA.filter((ch) => (ch.kingdomIds || []).includes(rawKingdom.id));
  const eraEvents = getAllTimelineEvents().filter((ev) => (ev.kingdomIds || []).includes(rawKingdom.id));
  const originatedRunes = RUNES_DATA.filter((r) => r.originKingdomId === rawKingdom.id);
  const galleryItems = GALLERY_DATA.filter((g) => g.kingdomId === rawKingdom.id);
  const artifacts = getArtifactsByKingdomId(rawKingdom.id);
  const armory = getArmoryForKingdom(rawKingdom.id);
  const kingdom = enrichKingdomRecord(
    {
      ...rawKingdom,
      artifactIds: artifacts.map((a) => a.id),
      majorHistoricalEventIds: eraEvents.map((e) => e.id),
      majorWarIds: wars.map((w) => w.id),
      legendaryFigureIds: roster?.slots?.filter((s) => s.entityId).map((s) => s.entityId) || [],
    },
    ruler
  );

  return {
    kingdom,
    ruler,
    empire,
    continent,
    armory,
    roster,
    wars,
    frontlines,
    chapters,
    eraEvents,
    originatedRunes,
    galleryItems,
    artifacts,
  };
}

/**
 * Resolves full interconnected Empire Dossier by canonical ID.
 */
export function resolveEmpireDossier(empireId) {
  const empire = getEmpireById(empireId);
  if (!empire) return null;

  const emperor = empire.emperorLeaderId ? getLeaderById(empire.emperorLeaderId) : null;
  const continent = CONTINENTS_DATA.find((c) => c.id === empire.continentId) || null;
  const memberKingdoms = empire.memberKingdomIds.map((id) => getKingdomById(id)).filter(Boolean);
  const wars = getWarsByEmpire(empire.id);
  const frontlines = ACTIVE_FRONTLINES_DATA.filter((f) => (f.belligerentEmpireIds || []).includes(empire.id));
  const eraEvents = getAllTimelineEvents().filter((ev) => (ev.empireIds || []).includes(empire.id));
  const continentTranscendents = LEADERS_DATA.filter(
    (l) => l.isHiddenExistence && l.continentId === empire.continentId
  ).sort((a, b) => b.powerLevel - a.powerLevel);

  return {
    empire,
    emperor,
    continent,
    memberKingdoms,
    wars,
    frontlines,
    eraEvents,
    continentTranscendents,
  };
}

/**
 * Resolves full interconnected Rune Sanctum Dossier by canonical ID.
 */
export function resolveRuneDossier(runeId) {
  const rune = getRuneById(runeId);
  if (!rune) return null;

  const synergyRune = rune.synergyRuneId ? getRuneById(rune.synergyRuneId) : null;
  const counterRune = rune.counterRuneId ? getRuneById(rune.counterRuneId) : null;
  const originContinent = CONTINENTS_DATA.find((c) => c.id === rune.originContinentId) || null;
  const originKingdom = rune.originKingdomId ? getKingdomById(rune.originKingdomId) : null;
  const discoveryEra = ERAS_DATA.find((e) => e.id === rune.discoveryEraId) || null;
  const sourceEntity = rune.sourceEntityId ? getLeaderById(rune.sourceEntityId) : null;
  const relatedWars = getWarsByRune(rune.id);
  const relatedChapters = CHAPTERS_DATA.filter((ch) => (ch.runeIds || []).includes(rune.id));
  const relatedGallery = GALLERY_DATA.filter((g) => (g.runeIds || []).includes(rune.id));
  const relatedArtifacts = getArtifactsByRuneId(rune.id);

  // Compatible characters sorted by highest combat level (split cleanly between monarchs & transcendents)
  const compatibleCharacters = LEADERS_DATA.filter((l) => {
    const resolved = resolveCharacterRunes(l);
    return resolved.runeIds.includes(rune.id);
  }).sort((a, b) => b.powerLevel - a.powerLevel);

  const compatibleMonarchs = compatibleCharacters.filter((c) => !c.isHiddenExistence);
  const compatibleTranscendents = compatibleCharacters.filter((c) => c.isHiddenExistence);

  return {
    rune,
    synergyRune,
    counterRune,
    originContinent,
    originKingdom,
    discoveryEra,
    sourceEntity,
    relatedWars,
    relatedChapters,
    relatedGallery,
    relatedArtifacts,
    compatibleMonarchs,
    compatibleTranscendents,
  };
}

/**
 * Resolves full interconnected Continent Dossier by canonical ID.
 */
export function resolveContinentDossier(continentId) {
  const continent = CONTINENTS_DATA.find((c) => c.id === continentId);
  if (!continent) return null;

  const empire = EMPIRES_DATA.find((e) => e.continentId === continentId) || null;
  const kingdoms = KINGDOMS_DATA.filter((k) => k.continentId === continentId);
  const monarchs = LEADERS_DATA.filter((l) => !l.isHiddenExistence && l.continentId === continentId).sort(
    (a, b) => b.powerLevel - a.powerLevel
  );
  const transcendents = LEADERS_DATA.filter((l) => l.isHiddenExistence && l.continentId === continentId).sort(
    (a, b) => b.powerLevel - a.powerLevel
  );
  const chronicle = CONTINENT_CHRONICLES.find((c) => c.continentId === continentId) || null;
  const wars = getWarsByContinent(continentId);
  const frontlines = ACTIVE_FRONTLINES_DATA.filter((f) => f.continentId === continentId);
  const runes = RUNES_DATA.filter(
    (r) => r.originContinentId === continentId || (r.associatedContinentIds || []).includes(continentId)
  );
  const chapters = CHAPTERS_DATA.filter((ch) => (ch.continentIds || []).includes(continentId));
  const galleryItems = GALLERY_DATA.filter((g) => g.continentId === continentId);
  const armories = ARMORIES_DATA.filter((a) => a.continentId === continentId);

  return {
    continent,
    empire,
    kingdoms,
    monarchs,
    transcendents,
    chronicle,
    wars,
    frontlines,
    runes,
    chapters,
    galleryItems,
    armories,
  };
}

/**
 * Resolves a Chapter alongside verified live entity links for ReaderSection & ChapterReaderPage.
 */
export function resolveChapterDossier(chapterIdOrSlug, chapterOverride = null) {
  const numeric = Number(chapterIdOrSlug);
  const chapter =
    chapterOverride ||
    CHAPTERS_DATA.find((c) => c.id === numeric || c.slug === String(chapterIdOrSlug).toLowerCase()) ||
    null;
  if (!chapter) return null;

  const era = ERAS_DATA.find((e) => e.id === chapter.eraId) || null;
  const continents = (chapter.continentIds || [])
    .map((id) => CONTINENTS_DATA.find((c) => c.id === id))
    .filter(Boolean);
  const kingdoms = (chapter.kingdomIds || []).map((id) => getKingdomById(id)).filter(Boolean);
  const characters = (chapter.characterIds || []).map((id) => getLeaderById(id)).filter(Boolean);
  const runes = (chapter.runeIds || []).map((id) => getRuneById(id)).filter(Boolean);
  const wars = (chapter.warIds || []).map((id) => WARS_DATA.find((w) => w.id === id)).filter(Boolean);
  const frontlines = (chapter.frontlineIds || [])
    .map((id) => ACTIVE_FRONTLINES_DATA.find((f) => f.id === id))
    .filter(Boolean);
  const artifactsMap = new Map();
  for (const aid of chapter.artifactIds || []) {
    const item = getArtifactByIdOrSlug(aid);
    if (item) artifactsMap.set(item.id, item);
  }
  for (const item of getArtifactsByChapterId(chapter.id)) {
    artifactsMap.set(item.id, item);
  }
  const artifacts = [...artifactsMap.values()];

  // Dynamically built clickable inline lore index strictly from canonical data (never stale/wrong IDs)
  const loreTerms = [
    ...characters.map((ch) => {
      const k = getKingdomById(ch.kingdomId);
      const p = getPowerClassification(ch.powerLevel);
      const shortSearch = ch.name
        .replace(/^(High King|High-King|Margrave|Shadow Sovereign|Ranger General|Prince|Arch-Marshal|Emperor|Arch-Druidess|Grand Admiral|High Scholar|Zenith)\s+/i, '')
        .split(',')[0]
        .trim();
      return {
        key: shortSearch || ch.name,
        extraKey:
          ch.id === 'tr-aeth-1'
            ? 'Unwritten Absolute'
            : ch.id === 'hid-3'
            ? 'Ouroboros'
            : ch.id === 'ldr-umb-1'
            ? 'Vespera Nightshade'
            : ch.id === 'ldr-vir-5'
            ? 'Commander Sylvia'
            : null,
        name: ch.name,
        type: 'leader',
        title: `${ch.title} (${k?.name || getContinentName(ch.continentId)})`,
        href: `/supremes/${ch.id}`,
        summary: ch.biography,
        levelBadge: `Lv ${ch.powerLevel} (${p.classification}) • ${ch.existenceStatus || 'Alive'}`,
      };
    }),
    ...kingdoms.map((k) => ({
      key: k.name.replace(/^.*?\bof\s+/i, '').split(',')[0],
      name: k.name,
      type: 'kingdom',
      title: `Capital: ${k.capital} • ${getContinentName(k.continentId)}`,
      href: `/kingdoms/${k.id}`,
      summary: k.description,
      levelBadge: `Mil: ${k.militaryStrength}/100 • ${k.currentStatus}`,
    })),
    ...continents.map((c) => ({
      key: c.name,
      name: c.name,
      type: 'continent',
      title: c.title,
      href: '/world',
      summary: c.description,
      levelBadge: `${c.kingdomsCount} Kingdoms • ${c.transcendentsCount || 12} Transcendents`,
    })),
    {
      key: 'Cryo-Glacius',
      name: 'Cryo-Glacius Sanctum',
      type: 'rune',
      title: 'Cryo-Glacius Elemental Sanctum',
      href: '/runes',
      summary: getRuneById('cryo-frostfang')?.description || '',
      levelBadge: getRuneById('cryo-frostfang')?.rank || 'Elemental Sanctum',
    },
    {
      key: 'Umbra-Void',
      name: 'Umbra-Void Sanctum',
      type: 'rune',
      title: 'Umbra-Void Elemental Sanctum',
      href: '/runes',
      summary: getRuneById('umbra-abyss')?.description || '',
      levelBadge: getRuneById('umbra-abyss')?.rank || 'Elemental Sanctum',
    },
    {
      key: 'Zephyr-Aero',
      name: 'Zephyr-Aero Sanctum',
      type: 'rune',
      title: 'Zephyr-Aero Elemental Sanctum',
      href: '/runes',
      summary: getRuneById('zephyr-tempest')?.description || '',
      levelBadge: getRuneById('zephyr-tempest')?.rank || 'Elemental Sanctum',
    },
    {
      key: 'Lux-Sol',
      name: 'Lux-Sol Sanctum',
      type: 'rune',
      title: 'Lux-Sol Elemental Sanctum',
      href: '/runes',
      summary: getRuneById('lux-celestia')?.description || '',
      levelBadge: getRuneById('lux-celestia')?.rank || 'Elemental Sanctum',
    },
    {
      key: 'Terra-Geo',
      name: 'Terra-Geo Sanctum',
      type: 'rune',
      title: 'Terra-Geo Elemental Sanctum',
      href: '/runes',
      summary: getRuneById('terra-monolith')?.description || '',
      levelBadge: getRuneById('terra-monolith')?.rank || 'Elemental Sanctum',
    },
    {
      key: 'Ignis-Vulkan',
      name: 'Ignis-Vulkan Sanctum',
      type: 'rune',
      title: 'Ignis-Vulkan Elemental Sanctum',
      href: '/runes',
      summary: getRuneById('ignis-prime')?.description || '',
      levelBadge: getRuneById('ignis-prime')?.rank || 'Elemental Sanctum',
    },
    ...wars.map((w) => ({
      key: w.name.replace(/^The\s+/i, ''),
      name: w.name,
      type: 'war',
      title: `${w.startDate} – ${w.endDate} • ${w.conflictType}`,
      href: '/wars',
      summary: `${w.outcome}. ${w.majorConsequences}`,
      levelBadge: w.status,
    })),
    ...artifacts.map((art) => ({
      key: art.name,
      extraKey: art.alternateName && art.alternateName.length < 48 ? art.alternateName : null,
      name: art.name,
      type: 'artifact',
      title: `${art.classification} • ${art.typeCategory}`,
      href: `/reliquary/${art.slug}`,
      summary: `${art.appearance} Origin: ${art.origin}.`,
      levelBadge: `Lv ${art.powerLevel} • ${art.conditionStatus}`,
    })),
  ];

  // Expand secondary alias keys safely
  const loreIndex = [];
  const seenKeys = new Set();
  for (const item of loreTerms) {
    if (item.key && !seenKeys.has(item.key.toLowerCase())) {
      seenKeys.add(item.key.toLowerCase());
      loreIndex.push(item);
    }
    if (item.extraKey && !seenKeys.has(item.extraKey.toLowerCase())) {
      seenKeys.add(item.extraKey.toLowerCase());
      loreIndex.push({ ...item, key: item.extraKey });
    }
  }

  return {
    chapter,
    era,
    continents,
    kingdoms,
    characters,
    runes,
    wars,
    frontlines,
    artifacts,
    loreIndex,
    relatedRecords: HISTORICAL_EXISTENCE_RECORDS.filter((h) =>
      h.continentIds.some((cid) => (chapter.continentIds || []).includes(cid))
    ),
  };
}

/**
 * Resolves a single Grand Reliquary artifact dossier with full lore relationships.
 */
export function resolveArtifactDossier(artifactIdOrSlug) {
  const artifact = getArtifactByIdOrSlug(artifactIdOrSlug);
  if (!artifact) return null;

  const tier = ARTIFACT_TIER_BY_ID[artifact.tierId] || null;
  const originalOwner = artifact.originalOwnerId ? getLeaderById(artifact.originalOwnerId) : null;
  const currentOwner = artifact.currentOwnerId ? getLeaderById(artifact.currentOwnerId) : null;
  const continents = (artifact.associatedContinentIds || [])
    .map((cid) => CONTINENTS_DATA.find((c) => c.id === cid))
    .filter(Boolean);
  const kingdoms = (artifact.associatedKingdomIds || [])
    .map((kid) => getKingdomById(kid))
    .filter(Boolean);
  const runes = (artifact.runeIds || []).map((rid) => getRuneById(rid)).filter(Boolean);
  const era = ERAS_DATA.find((e) => e.id === artifact.creationEraId) || null;
  const wars = (artifact.importantBattleIds || [])
    .map((wid) => WARS_DATA.find((w) => w.id === wid))
    .filter(Boolean);
  const timelineEvents = getAllTimelineEvents().filter((ev) =>
    (artifact.relatedEventIds || []).includes(ev.id)
  );
  const chapters = (artifact.chapterIds || [])
    .map((cid) => CHAPTERS_DATA.find((c) => c.id === cid))
    .filter(Boolean);
  const relatedCharacters = (artifact.relatedCharacterIds || [])
    .map((id) => getLeaderById(id))
    .filter(Boolean);
  const armory = getArmoryForArtifact(artifact) || getArmoryById(artifact.armoryId);
  const relatedArtifacts = ARTIFACTS_DATA.filter(
    (other) =>
      other.id !== artifact.id &&
      (other.tierId === artifact.tierId ||
        (other.associatedKingdomIds || []).some((k) => (artifact.associatedKingdomIds || []).includes(k)))
  ).slice(0, 6);

  return {
    artifact,
    tier,
    armory,
    originalOwner,
    currentOwner,
    continents,
    kingdoms,
    runes,
    era,
    wars,
    timelineEvents,
    chapters,
    relatedCharacters,
    relatedArtifacts,
  };
}

/**
 * Resolves a complete War Archive Dossier linking all factions, battles, frontlines,
 * commanders, weapons, runes, timeline events, and verified novel chapters.
 */
export function resolveWarDossier(warId) {
  const war = getWarById(warId);
  if (!war) return null;

  const era = ERAS_DATA.find((e) => e.id === war.eraId) || null;
  const continents = (war.continentIds || [])
    .map((cid) => CONTINENTS_DATA.find((c) => c.id === cid))
    .filter(Boolean);
  const kingdoms = (war.participatingKingdomIds || [])
    .map((kid) => getKingdomById(kid))
    .filter(Boolean);
  const empires = (war.participatingEmpireIds || [])
    .map((eid) => getEmpireById(eid))
    .filter(Boolean);
  const commanders = (war.commanderIds || [])
    .map((id) => getLeaderById(id))
    .filter(Boolean);
  const runes = (war.runeIds || [])
    .map((rid) => getRuneById(rid))
    .filter(Boolean);
  const artifacts = (war.artifactIds || [])
    .map((aid) => getArtifactByIdOrSlug(aid))
    .filter(Boolean);
  const frontlines = getFrontlinesByWar(war.id);
  const battles = [...getBattlesByWar(war.id), ...getFutureBattlesByWar(war.id)];
  const timelineEvents = getAllTimelineEvents().filter((ev) =>
    (war.relatedEventIds || []).includes(ev.id)
  );
  const chapters = (war.chapterIds || [])
    .map((cid) => CHAPTERS_DATA.find((ch) => ch.id === cid))
    .filter(Boolean);

  return {
    war,
    era,
    continents,
    kingdoms,
    empires,
    commanders,
    runes,
    artifacts,
    frontlines,
    battles,
    timelineEvents,
    chapters,
  };
}
