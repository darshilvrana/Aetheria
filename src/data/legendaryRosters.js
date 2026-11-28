import {
  KINGDOMS_DATA,
  LEADERS_DATA,
  getKingdomById,
  getEmpireById,
} from './worldData.js';
import {
  getPowerClassification,
  getExistenceStatusMeta,
  EXISTENCE_STATUSES,
} from './powerSystem.js';
import { getContinentName } from './continents.js';

/**
 * Documented canonical exceptions where existing worldData.js lore places
 * a kingdom's established transcendent being outside the Saint (250–449)
 * or Demigod (450–699) legendary target brackets.
 */
export const CANONICAL_EXCEPTIONS_BY_LEADER_ID = {
  'hid-1': {
    leaderId: 'hid-1',
    kingdomId: 'k-umb-1',
    establishedTier: 'Emperor-Tier',
    establishedLevel: 135,
    assignedBracketRank: 7,
    reason:
      'Existing worldData.js canon anchors The Primordial Void Leviathan at Level 135 (Emperor-Tier, Sealed). Retained without overwriting; Ranks #1–#6 (Demigod/Saint tiers) remain marked for future lore creation.',
  },
  'hid-2': {
    leaderId: 'hid-2',
    kingdomId: 'k-sol-1',
    establishedTier: 'Emperor-Tier',
    establishedLevel: 168,
    assignedBracketRank: 7,
    reason:
      'Existing worldData.js canon anchors The First Sun Arch-Ascendant at Level 168 (Emperor-Tier, Dormant). Retained without overwriting; Ranks #1–#6 (Demigod/Saint tiers) remain marked for future lore creation.',
  },
  'hid-nad': {
    leaderId: 'hid-nad',
    kingdomId: 'k-nad-1',
    establishedTier: 'Emperor-Tier',
    establishedLevel: 245,
    assignedBracketRank: 7,
    reason:
      'Existing worldData.js canon anchors Zephyros the Cloud-Sovereign Wyrm at Level 245 (Emperor-Tier, Alive). Retained without overwriting; Ranks #1–#6 (Demigod/Saint tiers) remain marked for future lore creation.',
  },
  'hid-ash': {
    leaderId: 'hid-ash',
    kingdomId: 'k-ash-1',
    establishedTier: 'God-Tier',
    establishedLevel: 780,
    assignedBracketRank: 1,
    reason:
      'Existing worldData.js canon anchors Ignis-Khor, The World-Core Forge Titan at Level 780 (God-Tier, Dormant), surpassing the Demigod ceiling as Vulcanus mantle divinity.',
  },
  'hid-3': {
    leaderId: 'hid-3',
    kingdomId: 'k-aeth-1',
    establishedTier: 'Primordial-Tier',
    establishedLevel: 990,
    assignedBracketRank: 1,
    reason:
      'Existing worldData.js canon anchors Ouroboros the World-Eater at Level 990 (Primordial-Tier, Dormant), surpassing Demigod limits as Zenith planetary origin entity.',
  },
};

function getTargetSlotSpec(rank) {
  if (rank <= 3) {
    return {
      targetClassification: 'Demigod-Tier',
      targetLevelRange: '450–699',
      roleDescriptor:
        rank === 1
          ? 'Apex Kingdom Legend / Primary Ancient Demigod'
          : rank === 2
          ? 'Second Historical Demigod Pillar'
          : 'Third Sovereign Demigod Champion',
    };
  }
  return {
    targetClassification: 'Saint-Tier',
    targetLevelRange: '250–449',
    roleDescriptor:
      rank === 4
        ? 'Primary Saint-Tier Guardian'
        : rank === 5
        ? 'High Saint-Tier Archetype'
        : rank === 6
        ? 'Veteran Saint-Tier Champion'
        : 'Junior Saint-Tier Historical Figure',
  };
}

function getSlotPlacementForHiddenEntity(entity, occupiedByRank) {
  let preferredOrder;
  if (entity.powerLevel >= 450) {
    preferredOrder = [1, 2, 3, 4, 5, 6, 7];
  } else if (entity.powerLevel >= 250) {
    preferredOrder = [4, 5, 6, 7, 3, 2, 1];
  } else {
    preferredOrder = [7, 6, 5, 4, 3, 2, 1];
  }
  return preferredOrder.find((r) => !occupiedByRank.has(r)) || 7;
}

const hiddenByKingdom = new Map();
for (const leader of LEADERS_DATA) {
  if (!leader.isHiddenExistence || !leader.kingdomId) continue;
  const list = hiddenByKingdom.get(leader.kingdomId) || [];
  list.push(leader);
  hiddenByKingdom.set(leader.kingdomId, list);
}

const monarchByKingdom = new Map();
for (const leader of LEADERS_DATA) {
  if (leader.isHiddenExistence || !leader.kingdomId) continue;
  monarchByKingdom.set(leader.kingdomId, leader);
}

/**
 * Builds the 52 × 7 (364-slot) Legendary Roster index without fabricating
 * unverified character identities. Unpopulated slots are explicitly marked
 * for canonical lore creation.
 */
export const KINGDOM_LEGENDARY_ROSTERS = KINGDOMS_DATA.map((kingdom) => {
  const monarch = monarchByKingdom.get(kingdom.id) || null;
  const continentName = getContinentName(kingdom.continentId);
  const existingTranscendents = (hiddenByKingdom.get(kingdom.id) || []).sort(
    (a, b) => b.powerLevel - a.powerLevel
  );

  const occupiedByRank = new Map();
  for (const entity of existingTranscendents) {
    const targetRank = getSlotPlacementForHiddenEntity(entity, occupiedByRank);
    occupiedByRank.set(targetRank, entity);
  }

  const slots = [];
  for (let rank = 1; rank <= 7; rank += 1) {
    const spec = getTargetSlotSpec(rank);
    const entity = occupiedByRank.get(rank) || null;

    if (entity) {
      const pInfo = getPowerClassification(entity.powerLevel);
      const exception = CANONICAL_EXCEPTIONS_BY_LEADER_ID[entity.id] || null;
      const isWithinSaintOrDemigod = entity.powerLevel >= 250 && entity.powerLevel <= 699;
      const fallbackExceptionNote = !isWithinSaintOrDemigod
        ? `${entity.name} (${pInfo.classification}, Lv ${entity.powerLevel}, ${
            entity.existenceStatus || 'Dormant'
          }) is canonically anchored to ${kingdom.name}. ${entity.powerRationale || ''}`.trim()
        : null;

      slots.push({
        slotId: `${kingdom.id}-legend-${rank}`,
        kingdomId: kingdom.id,
        continentId: kingdom.continentId,
        rank,
        status: exception || !isWithinSaintOrDemigod ? 'canonical-exception' : 'established',
        isEstablished: true,
        isMissing: false,
        isCanonicalException: !isWithinSaintOrDemigod,
        exceptionNote: exception ? exception.reason : fallbackExceptionNote,
        targetClassification: spec.targetClassification,
        targetLevelRange: spec.targetLevelRange,
        actualClassification: pInfo.classification,
        actualLevel: entity.powerLevel,
        existenceStatus: entity.existenceStatus || 'Dormant',
        existenceStatusDetail: entity.existenceStatusDetail || entity.biography,
        entityId: entity.id,
        entity,
      });
    } else {
      const resourceHint = kingdom.resources?.slice(0, 2).join(' & ') || 'Ancestral Runes';
      slots.push({
        slotId: `${kingdom.id}-legend-${rank}`,
        kingdomId: kingdom.id,
        continentId: kingdom.continentId,
        rank,
        status: 'missing-lore-creation',
        isEstablished: false,
        isMissing: true,
        isCanonicalException: false,
        exceptionNote: null,
        targetClassification: spec.targetClassification,
        targetLevelRange: spec.targetLevelRange,
        loreStatus: 'Missing — Marked for Lore Creation',
        recommendedBrief: `${spec.roleDescriptor} tied to ${kingdom.name} (${continentName}), ${kingdom.governmentType}, or ${resourceHint} heritage. Identity intentionally unfabricated awaiting author canon.`,
        existenceStatus: 'Unknown',
        entityId: null,
        entity: null,
      });
    }
  }

  const establishedCount = slots.filter((s) => s.isEstablished).length;
  const exceptionCount = slots.filter((s) => s.isCanonicalException).length;

  return {
    kingdomId: kingdom.id,
    kingdomName: kingdom.name,
    continentId: kingdom.continentId,
    continentName,
    capital: kingdom.capital,
    governmentType: kingdom.governmentType,
    empireId: kingdom.empireId,
    militaryStrength: kingdom.militaryStrength,
    monarch,
    monarchLevel: monarch ? monarch.powerLevel : null,
    monarchClassification: monarch ? getPowerClassification(monarch.powerLevel).classification : null,
    monarchStatus: monarch ? monarch.existenceStatus || 'Alive' : 'Unknown',
    totalSlots: 7,
    establishedCount,
    missingCount: 7 - establishedCount,
    exceptionCount,
    slots,
  };
});

export const KINGDOM_LEGENDARY_ROSTER_BY_ID = Object.fromEntries(
  KINGDOM_LEGENDARY_ROSTERS.map((r) => [r.kingdomId, r])
);

export function getKingdomLegendaryRoster(kingdomId) {
  return KINGDOM_LEGENDARY_ROSTER_BY_ID[kingdomId] || null;
}

/**
 * Canonical historical & active records spanning all 7 existence statuses
 * extracted strictly from established eras, chapters, and worldData lore.
 */
export const HISTORICAL_EXISTENCE_RECORDS = [
  {
    id: 'hist-war-of-three-thrones',
    title: '138 Fallen Dynasties of the War of Three Thrones',
    existenceStatus: 'Extinct',
    era: 'The Age of High Empires (4,000 BCE – 500 BCE)',
    continentIds: ['solaria', 'kaelros', 'virendra', 'ashenfell', 'nadirah', 'umbralis', 'aethelheim'],
    relatedKingdomIds: [],
    loreSource: 'eras.js / War of Three Thrones',
    summary:
      'Imperial consolidation across the continent reduced 190 ancient sovereign nations down to today’s 52 surviving kingdoms, extinguishing 138 rival dynastic bloodlines permanently.',
    consequences:
      'Power consolidated around seven monumental empires and left surviving sovereign crowns paranoid of succession erasure.',
  },
  {
    id: 'hist-zarek-monarch-slayings',
    title: 'Three Assassinated Foreign Sovereign Monarchs',
    existenceStatus: 'Deceased',
    era: 'The Rune-Punk Revolution (Modern Era)',
    continentIds: ['umbralis'],
    relatedKingdomIds: ['k-umb-3'],
    loreSource: 'worldData.js / Master Zarek Nightstalker',
    summary:
      'Grandmaster Zarek Nightstalker of the Dusk-Veil personally infiltrated three hostile foreign palaces, executing three reigning monarchs in their chambers.',
    consequences:
      'Triggered covert Cold Stalemate treaties and forced every surviving court to invest heavily in void-warded chambers.',
  },
  {
    id: 'hist-first-era-betrayal',
    title: 'Fallen Sovereigns of the First Era Betrayal',
    existenceStatus: 'Deceased',
    era: 'First Era / Primordial Transition',
    continentIds: ['umbralis', 'aethelheim'],
    relatedKingdomIds: ['k-umb-1', 'k-aeth-1'],
    loreSource: 'chapters.js / Chapter 1',
    summary:
      'Ancient inscriptions uncovered by Vespera Nightshade on the 60-foot obsidian Primordial Gateway chronicle the birth of the 49 Supremes and the blood betrayal of First Era legends.',
    consequences:
      'Redacted from orthodox academies by High Supreme Assembly decree; linked directly to the prophecy of the Sovereign Slayer.',
  },
  {
    id: 'hist-primordial-titans-slumber',
    title: 'Great Slumber of the Titan Behemoths & Dragon Lords',
    existenceStatus: 'Dormant',
    era: 'The Primordial Age (10,000 BCE – 4,000 BCE)',
    continentIds: ['kaelros', 'virendra', 'ashenfell', 'solaria', 'aethelheim'],
    relatedKingdomIds: ['k-kael-1', 'k-vir-1', 'k-ash-1', 'k-sol-1', 'k-aeth-1'],
    loreSource: 'eras.js / worldData.js',
    summary:
      'Pre-mortal dragon lords and elemental colossi withdrew into volcanic vents, planetary mantles, glacier trenches, and the upper stratosphere.',
    consequences:
      'Their dormant leylines secretly power Vulkrath boilers, Frosthollow glaciers, Yggdrasis roots, and Zarathune solar quartz.',
  },
  {
    id: 'hist-sealed-abyssal-gateway',
    title: 'Containment of the Abyssal Primordial Gateway',
    existenceStatus: 'Sealed',
    era: 'Ancient to Present 1492 AE',
    continentIds: ['umbralis'],
    relatedKingdomIds: ['k-umb-1', 'k-umb-2'],
    loreSource: 'worldData.js / ldr-umb-2 & hid-1',
    summary:
      'Dreadlord Malakor Shadowweaver maintains eternal gravity wards over the Primordial Gateway beneath Nox-Eternal to restrain The Primordial Void Leviathan (Lv 135) and deeper horrors.',
    consequences:
      'Preventing seal rupture consumes the primary military commitment of Noxmourn bastion legions.',
  },
  {
    id: 'hist-resurrecting-convergence',
    title: 'Awakening of the 7th Sovereign Pillar & Genesis Cycle',
    existenceStatus: 'Resurrecting',
    era: 'The Impending Ascension (Near-Future Convergence)',
    continentIds: ['aethelheim', 'umbralis'],
    relatedKingdomIds: ['k-aeth-1', 'k-aeth-2', 'k-umb-1'],
    loreSource: 'eras.js / chapters.js / hid-3',
    summary:
      'Astral prisms report the Primordial Gateway matrix rewriting itself without human catalysts as ancient First Era forces begin stirring toward full re-manifestation alongside the 7th Sovereign Pillar.',
    consequences:
      'Threatens planetary reality-anchor collapse and risks triggering Ouroboros’s catastrophic world-unmaking cycle.',
  },
  {
    id: 'hist-grand-scholar-vane',
    title: 'Disappearance / Final Fate of Grand Scholar Vane',
    existenceStatus: 'Unknown',
    era: 'The Rune-Punk Revolution (500 BCE – Present)',
    continentIds: ['solaria', 'ashenfell', 'nadirah', 'aethelheim'],
    relatedKingdomIds: [],
    loreSource: 'eras.js / Rune-Core Engine Invention',
    summary:
      'Synthesized ancient spell matrices into mechanical Rune-Core Engines in 500 BCE, birthing dreadnought warfare and global telegraphy; no verified tomb, death date, or modern lineage exists.',
    consequences:
      'Leaves open whether the architect of modern runepunk civilization perished centuries ago or vanished beyond mortal archives.',
  },
  {
    id: 'hist-storm-leviathan-active',
    title: 'Wild Storm Leviathans & Zephyros of the Stratosphere',
    existenceStatus: 'Alive',
    era: 'Active 1492 AE Sky-Realms',
    continentIds: ['nadirah'],
    relatedKingdomIds: ['k-nad-1', 'k-nad-7'],
    loreSource: 'chapters.js / gallery.js / hid-nad',
    summary:
      'Zephyros the Cloud-Sovereign Wyrm (Lv 245) and 1.2 km Primordial Storm Dragons remain actively airborne across high-altitude jetstreams and storm anomalies.',
    consequences:
      'Forces sky-dreadnought fleets to harvest shed wyrm scales and navigate high-altitude tempest corridors under constant peril.',
  },
];

/**
 * Computes competition ranking (#1..#52 for public monarchs; #1..#85+ for transcendents).
 */
export function getGlobalLeaderRankMap() {
  const publicSorted = LEADERS_DATA.filter((l) => !l.isHiddenExistence).sort((a, b) => {
    if (b.powerLevel !== a.powerLevel) return b.powerLevel - a.powerLevel;
    const kA = getKingdomById(a.kingdomId);
    const kB = getKingdomById(b.kingdomId);
    const milDiff = (kB?.militaryStrength || 0) - (kA?.militaryStrength || 0);
    if (milDiff !== 0) return milDiff;
    return a.id.localeCompare(b.id);
  });

  const hiddenSorted = LEADERS_DATA.filter((l) => l.isHiddenExistence).sort((a, b) => {
    if (b.powerLevel !== a.powerLevel) return b.powerLevel - a.powerLevel;
    const sigDiff = (b.significanceScore || 0) - (a.significanceScore || 0);
    if (sigDiff !== 0) return sigDiff;
    return a.id.localeCompare(b.id);
  });

  const map = new Map();
  let lastLevel = null;
  let currentCompRank = 0;

  publicSorted.forEach((leader, idx) => {
    if (leader.powerLevel !== lastLevel) {
      currentCompRank = idx + 1;
      lastLevel = leader.powerLevel;
    }
    map.set(leader.id, {
      id: leader.id,
      scope: 'monarch',
      globalRank: currentCompRank,
      ordinalPosition: idx + 1,
      totalInScope: publicSorted.length,
    });
  });

  let lastHiddenLevel = null;
  let currentHiddenRank = 0;
  hiddenSorted.forEach((leader, idx) => {
    if (leader.powerLevel !== lastHiddenLevel) {
      currentHiddenRank = idx + 1;
      lastHiddenLevel = leader.powerLevel;
    }
    map.set(leader.id, {
      id: leader.id,
      scope: 'transcendent',
      globalRank: currentHiddenRank,
      ordinalPosition: idx + 1,
      totalInScope: hiddenSorted.length,
    });
  });

  return map;
}

/**
 * Returns unified searchable index of all canonical documented figures
 * (52 sovereign monarchs + all transcendent existences > Lv 100).
 */
export function getAllIndexedIndividuals() {
  const rankMap = getGlobalLeaderRankMap();
  return LEADERS_DATA.map((leader) => {
    const kingdom = leader.kingdomId ? getKingdomById(leader.kingdomId) : null;
    const empire = kingdom?.empireId ? getEmpireById(kingdom.empireId) : null;
    const powerInfo = getPowerClassification(leader.powerLevel);
    const rankMeta = rankMap.get(leader.id);
    const roster = leader.kingdomId ? getKingdomLegendaryRoster(leader.kingdomId) : null;
    const rosterSlot = roster?.slots.find((s) => s.entityId === leader.id) || null;
    const nativeContinentId = leader.nativeContinentId || leader.continentId;
    const travelledContinentIds = Array.isArray(leader.travelledContinentIds)
      ? leader.travelledContinentIds
      : [];

    return {
      ...leader,
      existenceStatus: leader.existenceStatus || (leader.isHiddenExistence ? 'Dormant' : 'Alive'),
      existenceStatusMeta: getExistenceStatusMeta(
        leader.existenceStatus || (leader.isHiddenExistence ? 'Dormant' : 'Alive')
      ),
      powerInfo,
      kingdom,
      empire,
      continentName: getContinentName(leader.continentId),
      nativeContinentId,
      nativeContinentName: getContinentName(nativeContinentId),
      travelledContinentIds,
      ancientFaction: leader.ancientFaction || null,
      species: leader.species || (leader.isHiddenExistence ? 'Transcendent Existence' : 'Mortal Sovereign'),
      elementalAffinity: leader.elementalAffinity || 'Runic / Martial Sovereignty',
      secondaryAbilities: leader.secondaryAbilities || [],
      achievements: leader.achievements || [],
      majorBattles: leader.majorBattles || [],
      relationships: leader.relationships || [],
      historicalSignificance: leader.historicalSignificance || leader.biography,
      significanceScore:
        typeof leader.significanceScore === 'number'
          ? leader.significanceScore
          : Math.min(98, Math.round(leader.powerLevel * 0.55 + (leader.isOneOfSevenStrongest ? 18 : 8))),
      eraOrigin: leader.eraOrigin || (leader.isHiddenExistence ? 'primordial' : 'rune'),
      globalRank: rankMeta?.globalRank || 1,
      ordinalPosition: rankMeta?.ordinalPosition || 1,
      totalInScope: rankMeta?.totalInScope || 1,
      rankScope: rankMeta?.scope || (leader.isHiddenExistence ? 'transcendent' : 'monarch'),
      kingdomRosterRank: rosterSlot ? rosterSlot.rank : null,
      isCanonicalException:
        !!CANONICAL_EXCEPTIONS_BY_LEADER_ID[leader.id] ||
        Boolean(
          leader.isHiddenExistence &&
            leader.kingdomId &&
            (leader.powerLevel < 250 || leader.powerLevel > 699)
        ),
    };
  });
}

export function getRosterCoverageSummary() {
  const totalKingdoms = KINGDOM_LEGENDARY_ROSTERS.length;
  const totalSlots = totalKingdoms * 7;
  let establishedCount = 0;
  let missingLoreSlots = 0;
  let saintEstablished = 0;
  let demigodEstablished = 0;
  let canonicalExceptions = 0;

  for (const r of KINGDOM_LEGENDARY_ROSTERS) {
    establishedCount += r.establishedCount;
    missingLoreSlots += r.missingCount;
    for (const s of r.slots) {
      if (s.isEstablished) {
        if (s.actualClassification === 'Saint-Tier') saintEstablished += 1;
        else if (s.actualClassification === 'Demigod-Tier') demigodEstablished += 1;
        if (s.isCanonicalException) canonicalExceptions += 1;
      }
    }
  }

  const statusCounts = Object.fromEntries(EXISTENCE_STATUSES.map((s) => [s.id, 0]));
  const monarchStatusCounts = Object.fromEntries(EXISTENCE_STATUSES.map((s) => [s.id, 0]));
  const transcendentStatusCounts = Object.fromEntries(EXISTENCE_STATUSES.map((s) => [s.id, 0]));
  const continentTranscendentCounts = {};
  const continentMonarchCounts = {};
  const tierCounts = {};

  for (const l of LEADERS_DATA) {
    const st = l.existenceStatus || (l.isHiddenExistence ? 'Dormant' : 'Alive');
    statusCounts[st] = (statusCounts[st] || 0) + 1;
    const cls = getPowerClassification(l.powerLevel).classification;
    tierCounts[cls] = (tierCounts[cls] || 0) + 1;

    if (l.isHiddenExistence) {
      transcendentStatusCounts[st] = (transcendentStatusCounts[st] || 0) + 1;
      continentTranscendentCounts[l.continentId] = (continentTranscendentCounts[l.continentId] || 0) + 1;
    } else {
      monarchStatusCounts[st] = (monarchStatusCounts[st] || 0) + 1;
      continentMonarchCounts[l.continentId] = (continentMonarchCounts[l.continentId] || 0) + 1;
    }
  }

  const monarchs = LEADERS_DATA.filter((l) => !l.isHiddenExistence);
  const transcendents = LEADERS_DATA.filter((l) => l.isHiddenExistence);

  return {
    totalKingdoms,
    totalSlots,
    establishedCount,
    missingLoreSlots,
    saintEstablished,
    demigodEstablished,
    canonicalExceptions,
    totalDocumentedCharacters: LEADERS_DATA.length,
    totalMonarchs: monarchs.length,
    totalTranscendents: transcendents.length,
    statusCounts,
    monarchStatusCounts,
    transcendentStatusCounts,
    continentTranscendentCounts,
    continentMonarchCounts,
    tierCounts,
    historicalRecordsCount: HISTORICAL_EXISTENCE_RECORDS.length,
  };
}

/**
 * Compares any two documented individuals cleanly across Combat Level, Tier,
 * Existence Status, and Political/Military Independence.
 */
export function compareCombatEntities(idA, idB) {
  const all = getAllIndexedIndividuals();
  const entityA = all.find((e) => e.id === idA) || all[0];
  const entityB = all.find((e) => e.id === idB) || all[1];
  if (!entityA || !entityB) return null;

  const levelDelta = entityA.powerLevel - entityB.powerLevel;
  const higher = levelDelta >= 0 ? entityA : entityB;
  const lower = levelDelta >= 0 ? entityB : entityA;
  const absDelta = Math.abs(levelDelta);

  const realmGap =
    entityA.powerInfo.isMortal === entityB.powerInfo.isMortal
      ? entityA.powerInfo.classification === entityB.powerInfo.classification
        ? 'Same Classification Bracket'
        : 'Cross-Tier Separation Within Realm'
      : 'Mortal vs. Beyond-Mortal Transcendent Chasm';

  return {
    entityA,
    entityB,
    absDelta,
    isTie: absDelta === 0,
    stronger: higher,
    weaker: lower,
    realmGap,
    combatNote:
      absDelta === 0
        ? 'Equal rated combat potential; situational factors (terrain, runes, military backing, weakened states) decide engagements.'
        : `${higher.name} (${higher.powerInfo.classification}, Lv ${higher.powerLevel}) holds a +${absDelta} level combat gap over ${lower.name} (${lower.powerInfo.classification}, Lv ${lower.powerLevel}).`,
  };
}
