import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { 
  KINGDOMS_DATA, 
  LEADERS_DATA, 
  EMPIRES_DATA, 
  getStrongestKnownLeaders, 
  getHiddenExistences 
} from '../data/worldData.js';
import { CANONICAL_PLAYER_RANKS } from '../data/playerProgression.js';
import { 
  getPowerClassification, 
  validateAllBoundaryLevels, 
  CANONICAL_BOUNDARY_LEVELS,
  POWER_CLASSIFICATION_THRESHOLDS,
  EXISTENCE_STATUS_BY_ID,
  isMortalPowerLevel
} from '../data/powerSystem.js';
import {
  KINGDOM_LEGENDARY_ROSTERS,
  CANONICAL_EXCEPTIONS_BY_LEADER_ID,
  getRosterCoverageSummary,
  getGlobalLeaderRankMap,
} from '../data/legendaryRosters.js';
import { ERAS_DATA, CONTINENT_CHRONICLES } from '../data/eras.js';
import { CONTINENTS_DATA } from '../data/continents.js';
import { RUNES_DATA, RUNE_BY_ID } from '../data/runes.js';
import { WARS_DATA, ACTIVE_FRONTLINES_DATA, HISTORICAL_BATTLES_DATA, FUTURE_BATTLES_DATA } from '../data/wars.js';
import { CHAPTERS_DATA } from '../data/chapters.js';
import { CHARACTER_MEDIA_BY_ID } from '../data/characterMedia.js';
import { RELIQUARY_MEDIA_BY_ID } from '../data/reliquaryMedia.js';
import { ALL_52_KINGDOMS, CONTINENTS_MAP_DATA } from '../data/worldMapData.js';
import { resolveCharacterRunes } from '../data/worldGraph.js';
import { ARTIFACTS_DATA, ARTIFACT_TIERS, ARTIFACT_CATEGORIES } from '../data/artifacts.js';
import { ARMORIES_DATA, ARMORIES_BY_ID } from '../data/armories.js';
import { enrichKingdomRecord, enrichLeaderRecord } from '../data/canonEnrichment.js';

export function runWorldDataValidation() {
  const errors = [];

  // 1. Kingdom Count Check
  if (KINGDOMS_DATA.length !== 52) {
    errors.push(`Expected exactly 52 kingdoms, found ${KINGDOMS_DATA.length}`);
  }

  // 2. Continents distribution check
  const continents = ['solaria', 'kaelros', 'virendra', 'ashenfell', 'nadirah', 'umbralis', 'aethelheim'];
  const continentCounts = {};
  for (const c of continents) continentCounts[c] = 0;

  for (const k of KINGDOMS_DATA) {
    if (!continents.includes(k.continentId)) {
      errors.push(`Kingdom ${k.id} has invalid continent ${k.continentId}`);
    } else {
      continentCounts[k.continentId]++;
    }
  }

  for (const [c, count] of Object.entries(continentCounts)) {
    if (count === 0) {
      errors.push(`Continent ${c} has 0 kingdoms!`);
    }
  }

  // 3. Leader reference validation
  const leaderIds = new Set(LEADERS_DATA.map(l => l.id));
  const kingdomIds = new Set(KINGDOMS_DATA.map(k => k.id));

  for (const k of KINGDOMS_DATA) {
    if (!k.rulerLeaderId) {
      errors.push(`Kingdom ${k.id} (${k.name}) missing rulerLeaderId`);
    } else if (!leaderIds.has(k.rulerLeaderId)) {
      errors.push(`Kingdom ${k.id} references non-existent leader ${k.rulerLeaderId}`);
    }
  }

  // 4. Kingdom primary leader minimum level check (>= 65)
  for (const k of KINGDOMS_DATA) {
    const leader = LEADERS_DATA.find(l => l.id === k.rulerLeaderId);
    if (leader) {
      if (leader.powerLevel < 65) {
        errors.push(`Leader ${leader.id} of kingdom ${k.id} has powerLevel ${leader.powerLevel} which is below min 65`);
      }
    }
  }

  // 5. Seven strongest publicly known leaders check
  const strongest = getStrongestKnownLeaders();
  if (strongest.length !== 7) {
    errors.push(`Expected exactly 7 strongest publicly known leaders, found ${strongest.length}`);
  }
  for (const s of strongest) {
    if (s.powerLevel < 90) {
      errors.push(`Strongest leader ${s.name} has powerLevel ${s.powerLevel} which is below 90`);
    }
  }

  // Check that Mortal Apex level 100 exists among public leaders and none exceed 100
  const mortalApex = LEADERS_DATA.find((l) => !l.isHiddenExistence && l.powerLevel === 100);
  if (!mortalApex) {
    errors.push('Expected a Level 100 Mortal Apex public leader');
  }

  const overleveledMortals = LEADERS_DATA.filter((l) => !l.isHiddenExistence && l.powerLevel > 100);
  if (overleveledMortals.length > 0) {
    errors.push(`Found ${overleveledMortals.length} mortal leaders exceeding strict Level 100 ceiling`);
  }

  // 6. Transcendent / Hidden existences check (Levels 101–999 across all 7 continents)
  const hidden = getHiddenExistences();
  if (hidden.length < 84) {
    errors.push(`Expected at least 84 unique transcendent existences (> Lv 100), found ${hidden.length}`);
  }
  
  const hiddenContinents = new Set();
  const hiddenCountByContinent = Object.fromEntries(continents.map((c) => [c, 0]));
  let apex999Count = 0;

  for (const h of hidden) {
    hiddenContinents.add(h.continentId);
    if (hiddenCountByContinent[h.continentId] !== undefined) {
      hiddenCountByContinent[h.continentId] += 1;
    }
    if (h.powerLevel < 101 || h.powerLevel > 999) {
      errors.push(`Transcendent existence ${h.name} has powerLevel ${h.powerLevel} outside non-mortal range 101-999`);
    }
    if (h.powerLevel === 999) {
      apex999Count += 1;
    }
    if (isMortalPowerLevel(h.powerLevel)) {
      errors.push(`Transcendent existence ${h.name} (Lv ${h.powerLevel}) must not classify as mortal`);
    }
    if (h.isPubliclyKnown) {
      errors.push(`Transcendent existence ${h.name} must not have isPubliclyKnown=true`);
    }
    if (!h.revealCondition) {
      errors.push(`Transcendent existence ${h.name} must have a reveal condition`);
    }
    const expectedDestructiveClass = getPowerClassification(h.powerLevel).classification;
    if (!h.destructiveTier || !h.destructiveTier.includes(expectedDestructiveClass.split('-')[0])) {
      errors.push(`Transcendent existence ${h.name} Lv ${h.powerLevel} (${expectedDestructiveClass}) has mismatched destructiveTier: ${h.destructiveTier}`);
    }
  }

  if (apex999Count > 1) {
    errors.push(`Expected at most 1 Level 999 Absolute Apex entity, found ${apex999Count}`);
  }

  // Verify every single continent has at least 12 unique transcendent beings
  for (const c of continents) {
    if (!hiddenContinents.has(c) || hiddenCountByContinent[c] < 12) {
      errors.push(`Continent ${c} must have at least 12 unique transcendent beings (> Lv 100), found ${hiddenCountByContinent[c]}`);
    }
  }

  // 7. Canonical Power-Level Boundary & Exhaustive 0–999 Coverage Validation
  if (POWER_CLASSIFICATION_THRESHOLDS.length !== 13) {
    errors.push(`Expected 13 canonical power classifications, found ${POWER_CLASSIFICATION_THRESHOLDS.length}`);
  }

  const boundaryValidation = validateAllBoundaryLevels();
  if (!boundaryValidation.valid) {
    errors.push(...boundaryValidation.errors);
  }

  // Verify explicit boundary level mortal cutoff:
  if (!isMortalPowerLevel(100)) {
    errors.push('Level 100 must be recognized as mortal (Mortal Apex ceiling)');
  }
  if (isMortalPowerLevel(101)) {
    errors.push('Level 101 must be recognized as non-mortal (Emperor-Tier)');
  }

  // 8. Empire member validation
  for (const emp of EMPIRES_DATA) {
    for (const memId of emp.memberKingdomIds) {
      if (!kingdomIds.has(memId)) {
        errors.push(`Empire ${emp.id} references non-existent kingdom ${memId}`);
      }
    }
    if (!leaderIds.has(emp.emperorLeaderId)) {
      errors.push(`Empire ${emp.id} references non-existent emperorLeaderId ${emp.emperorLeaderId}`);
    }
  }

  // 9. Player Ranks Check (exact 16 ranks sequence)
  const EXPECTED_RANKS = [
    'Recruit', 'Lieutenant', 'Captain', 'General', 'Marshal', 
    'Commander-in-Chief', 'Warlord', 'Governor', 'Duke', 'Archon', 
    'Consul', 'King', 'Emperor', 'Saint', 'DemiGod', 'God'
  ];

  if (CANONICAL_PLAYER_RANKS.length !== 16) {
    errors.push(`Expected exactly 16 player ranks, found ${CANONICAL_PLAYER_RANKS.length}`);
  }

  for (let i = 0; i < EXPECTED_RANKS.length; i++) {
    const rank = CANONICAL_PLAYER_RANKS[i];
    if (!rank || rank.name !== EXPECTED_RANKS[i] || rank.index !== i) {
      errors.push(`Rank index ${i} mismatch: expected ${EXPECTED_RANKS[i]}, found ${rank ? rank.name : 'undefined'}`);
    }
  }

  // 10. Monarch Reassignment, Existence Statuses & 52x7 Legendary Roster Consistency
  const seenIds = new Set();
  const seenNames = new Set();
  for (const leader of LEADERS_DATA) {
    if (seenIds.has(leader.id)) {
      errors.push(`Duplicate leader id detected: ${leader.id}`);
    }
    seenIds.add(leader.id);

    const normName = leader.name.trim().toLowerCase();
    if (seenNames.has(normName)) {
      errors.push(`Duplicate character name detected: ${leader.name}`);
    }
    seenNames.add(normName);

    if (!leader.existenceStatus || !EXISTENCE_STATUS_BY_ID[leader.existenceStatus]) {
      errors.push(`Leader ${leader.id} missing valid canonical existenceStatus: ${leader.existenceStatus}`);
    }
    if (!leader.powerRationale || typeof leader.powerRationale !== 'string') {
      errors.push(`Leader ${leader.id} missing lore powerRationale`);
    }
  }

  // Validate 52-Kingdom 7-Member Legendary Roster Structure
  if (KINGDOM_LEGENDARY_ROSTERS.length !== 52) {
    errors.push(`Expected 52 kingdom legendary rosters, found ${KINGDOM_LEGENDARY_ROSTERS.length}`);
  }
  const rosterKingdomIds = new Set();
  for (const roster of KINGDOM_LEGENDARY_ROSTERS) {
    rosterKingdomIds.add(roster.kingdomId);
    if (roster.slots.length !== 7) {
      errors.push(`Kingdom ${roster.kingdomId} roster has ${roster.slots.length} slots (expected 7)`);
    }
    for (let idx = 0; idx < roster.slots.length; idx++) {
      const slot = roster.slots[idx];
      if (slot.rank !== idx + 1) {
        errors.push(`Kingdom ${roster.kingdomId} slot rank mismatch at index ${idx}: got ${slot.rank}`);
      }
      if (slot.isEstablished) {
        const expectedClass = getPowerClassification(slot.actualLevel).classification;
        if (slot.actualClassification !== expectedClass) {
          errors.push(`Slot ${slot.slotId} classification mismatch: ${slot.actualClassification} vs ${expectedClass}`);
        }
        const isSaintOrDemigod = slot.actualLevel >= 250 && slot.actualLevel <= 699;
        if (!isSaintOrDemigod && !slot.exceptionNote && !CANONICAL_EXCEPTIONS_BY_LEADER_ID[slot.entityId]) {
          errors.push(`Established legend ${slot.entityId} (Lv ${slot.actualLevel}) outside 250-699 without documented canonical exception`);
        }
      }
    }
  }
  if (rosterKingdomIds.size !== 52) {
    errors.push(`Expected 52 distinct kingdom IDs in rosters, got ${rosterKingdomIds.size}`);
  }

  const coverage = getRosterCoverageSummary();
  const rankMap = getGlobalLeaderRankMap();

  for (const statusKey of Object.keys(EXISTENCE_STATUS_BY_ID)) {
    if ((coverage.statusCounts[statusKey] || 0) < 1) {
      errors.push(`Existence status '${statusKey}' has 0 documented beings`);
    }
  }

  // 11. Historical Eras & 7-Continent Chronology Validation
  if (ERAS_DATA.length !== 4) {
    errors.push(`Expected exactly 4 canonical historical eras, found ${ERAS_DATA.length}`);
  }
  const expectedEraIds = ['primordial', 'empire', 'rune', 'ascension'];
  ERAS_DATA.forEach((era, idx) => {
    if (era.id !== expectedEraIds[idx]) {
      errors.push(`Era index ${idx} expected id '${expectedEraIds[idx]}', got '${era.id}'`);
    }
    if (!era.timelineEvents || era.timelineEvents.length < 3) {
      errors.push(`Era '${era.id}' must contain detailed chronological timelineEvents`);
    } else {
      for (let i = 1; i < era.timelineEvents.length; i++) {
        if (era.timelineEvents[i].sortOrder <= era.timelineEvents[i - 1].sortOrder) {
          errors.push(`Era '${era.id}' events out of chronological order at index ${i}`);
        }
      }
    }
  });

  if (ERAS_DATA[2] && !ERAS_DATA[2].years.includes('1492 AE')) {
    errors.push(`Era III (Rune-Punk Revolution) must anchor its current terminus at 1492 AE`);
  }
  if (ERAS_DATA[3] && !ERAS_DATA[3].isFuture) {
    errors.push(`Era IV (Impending Ascension) must be explicitly marked isFuture: true`);
  }
  if (CONTINENT_CHRONICLES.length !== 7) {
    errors.push(`Expected 7 continent historical chronicles, found ${CONTINENT_CHRONICLES.length}`);
  }
  const chronicleKingdoms = new Set(CONTINENT_CHRONICLES.flatMap((c) => c.keyKingdomIds));
  if (chronicleKingdoms.size !== 52) {
    errors.push(`Expected CONTINENT_CHRONICLES to cover all 52 kingdom IDs, found ${chronicleKingdoms.size}`);
  }

  // 12. Diplomatic Symmetry, Map Sync & Zero-Drift Validation
  const continentIdsSet = new Set(CONTINENTS_DATA.map((c) => c.id));
  const empireIdsSet = new Set(EMPIRES_DATA.map((e) => e.id));
  const eraIdsSet = new Set(ERAS_DATA.map((e) => e.id));
  const warIdsSet = new Set();

  for (const k of KINGDOMS_DATA) {
    const alliances = k.diplomaticRelationships?.alliances || [];
    const rivals = k.diplomaticRelationships?.rivals || [];
    const trade = k.diplomaticRelationships?.tradePartners || [];
    for (const refId of [...alliances, ...rivals, ...trade]) {
      if (!kingdomIds.has(refId)) {
        errors.push(`Kingdom ${k.id} holds broken diplomatic reference to ${refId}`);
      }
    }
    const overlap = alliances.filter((id) => rivals.includes(id));
    if (overlap.length > 0) {
      errors.push(`Kingdom ${k.id} is simultaneously Allied and Rival with: ${overlap.join(', ')}`);
    }
    const ruler = LEADERS_DATA.find((l) => l.id === k.rulerLeaderId);
    if (ruler && ruler.kingdomId !== k.id) {
      errors.push(`Ruler ${ruler.id} of ${k.id} points back to mismatched kingdomId ${ruler.kingdomId}`);
    }
    if (ruler && ['Deceased', 'Extinct'].includes(ruler.existenceStatus)) {
      errors.push(`Current living monarch ${ruler.id} of ${k.id} has invalid active existenceStatus '${ruler.existenceStatus}'`);
    }
  }

  // Zero-drift check between worldData.js and worldMapData.js
  if (ALL_52_KINGDOMS.length !== 52) {
    errors.push(`worldMapData ALL_52_KINGDOMS expected 52 entries, got ${ALL_52_KINGDOMS.length}`);
  }
  for (const mk of ALL_52_KINGDOMS) {
    const ck = KINGDOMS_DATA.find((k) => k.id === mk.id);
    if (!ck) {
      errors.push(`worldMapData kingdom ${mk.id} missing in canonical worldData`);
    } else if (
      ck.name !== mk.name ||
      ck.capital !== mk.capital ||
      ck.militaryStrength !== mk.militaryStrength ||
      ck.population !== mk.population ||
      ck.sigil !== mk.sigil ||
      ck.continentId !== mk.continentId
    ) {
      errors.push(`Data drift detected between worldData & worldMapData on ${mk.id}`);
    }
  }
  if (CONTINENTS_MAP_DATA.length !== 7) {
    errors.push(`worldMapData CONTINENTS_MAP_DATA expected 7 continents, got ${CONTINENTS_MAP_DATA.length}`);
  }

  // 13. Authority Ranks Category Separation (0–5 Military, 6–12 Political, 13–15 Non-Mortal Designation)
  for (const rank of CANONICAL_PLAYER_RANKS) {
    if (rank.index <= 5 && rank.grantsPoliticalSovereignty) {
      errors.push(`Military Rank '${rank.name}' must NOT automatically grant political sovereignty`);
    }
    if (rank.index >= 6 && rank.index <= 12 && !rank.grantsPoliticalSovereignty) {
      errors.push(`Political Office '${rank.name}' missing grantsPoliticalSovereignty=true`);
    }
    if (rank.index >= 13 && !rank.isSupernaturalDesignation) {
      errors.push(`Transcendent Rank '${rank.name}' must be flagged isSupernaturalDesignation=true`);
    }
  }

  // 14. Elemental Runes Matrix & Character Affinity Coherence
  if (RUNES_DATA.length !== 6) {
    errors.push(`Expected 6 Eternal Elemental Matrix Sanctums, found ${RUNES_DATA.length}`);
  }
  for (const r of RUNES_DATA) {
    if (!RUNE_BY_ID[r.synergyRuneId]) errors.push(`Rune ${r.id} has invalid synergyRuneId ${r.synergyRuneId}`);
    if (!RUNE_BY_ID[r.counterRuneId]) errors.push(`Rune ${r.id} has invalid counterRuneId ${r.counterRuneId}`);
    if (!continentIdsSet.has(r.originContinentId)) errors.push(`Rune ${r.id} has invalid originContinentId ${r.originContinentId}`);
    if (r.originKingdomId && !kingdomIds.has(r.originKingdomId)) errors.push(`Rune ${r.id} has invalid originKingdomId ${r.originKingdomId}`);
    if (r.sourceEntityId && !leaderIds.has(r.sourceEntityId)) errors.push(`Rune ${r.id} references missing sourceEntityId ${r.sourceEntityId}`);
  }
  for (const leader of LEADERS_DATA) {
    const resolved = resolveCharacterRunes(leader);
    if (!resolved.runeIds.length) {
      errors.push(`Character ${leader.id} (${leader.name}) failed elemental rune affinity resolution`);
    }
  }

  // 15. Wars, Battles, Frontlines, Timeline Lifespans & Webnovel Chapter Links
  const eraOrdWar = { primordial: 1, empire: 2, rune: 3, ascension: 4 };
  const allEventIdsSet = new Set(ERAS_DATA.flatMap((e) => (e.timelineEvents || []).map((ev) => ev.id)));
  const chapterIdsSet = new Set(CHAPTERS_DATA.map((c) => c.id));
  const artifactByIdMap = new Map(ARTIFACTS_DATA.map((a) => [a.id, a]));

  for (const war of WARS_DATA) {
    if (warIdsSet.has(war.id)) errors.push(`Duplicate war ID: ${war.id}`);
    warIdsSet.add(war.id);
    if (!eraIdsSet.has(war.eraId)) errors.push(`War ${war.id} references invalid eraId ${war.eraId}`);
    if (!war.startDate || !war.endDate || !war.duration) errors.push(`War ${war.id} missing start/end/duration`);
    if (!war.participatingKingdomIds?.length) errors.push(`War ${war.id} missing participatingKingdomIds`);
    for (const cid of war.continentIds || []) {
      if (!continentIdsSet.has(cid)) errors.push(`War ${war.id} references unknown continent ${cid}`);
    }
    for (const kId of war.participatingKingdomIds || []) {
      if (!kingdomIds.has(kId)) errors.push(`War ${war.id} references unknown kingdom ${kId}`);
    }
    for (const eId of war.participatingEmpireIds || []) {
      if (!empireIdsSet.has(eId)) errors.push(`War ${war.id} references unknown empire ${eId}`);
    }
    for (const cId of war.commanderIds || []) {
      if (!leaderIds.has(cId)) errors.push(`War ${war.id} references unknown commander ${cId}`);
      else if (war.sortOrder < 1430) {
        const cmd = LEADERS_DATA.find((l) => l.id === cId);
        if (cmd && !cmd.isHiddenExistence && cmd.powerLevel <= 100) {
          errors.push(`Chronology violation: 1492 AE mortal commander ${cmd.id} assigned to pre-1430 war ${war.id}`);
        }
      }
    }
    for (const rId of war.runeIds || []) {
      if (!RUNE_BY_ID[rId]) errors.push(`War ${war.id} references unknown rune ${rId}`);
    }
    for (const aId of war.artifactIds || []) {
      const art = artifactByIdMap.get(aId);
      if (!art) errors.push(`War ${war.id} references unknown artifact ${aId}`);
      else if ((eraOrdWar[art.creationEraId] || 3) > (eraOrdWar[war.eraId] || 3)) {
        errors.push(`Chronology violation: War ${war.id} (${war.eraId}) uses later-era artifact ${aId} (${art.creationEraId})`);
      }
    }
    for (const evId of war.relatedEventIds || []) {
      if (!allEventIdsSet.has(evId)) errors.push(`War ${war.id} references unknown timeline event ${evId}`);
    }
    for (const chId of war.chapterIds || []) {
      if (!chapterIdsSet.has(chId)) errors.push(`War ${war.id} references unknown chapter ${chId}`);
    }
  }
  for (const bat of [...HISTORICAL_BATTLES_DATA, ...FUTURE_BATTLES_DATA]) {
    if (!warIdsSet.has(bat.warId)) errors.push(`Battle ${bat.id} references unknown warId ${bat.warId}`);
    if (!continentIdsSet.has(bat.continentId)) errors.push(`Battle ${bat.id} has invalid continent ${bat.continentId}`);
    for (const kid of bat.kingdomIds || []) if (!kingdomIds.has(kid)) errors.push(`Battle ${bat.id} invalid kingdom ${kid}`);
    for (const cid of bat.commanderIds || []) if (!leaderIds.has(cid)) errors.push(`Battle ${bat.id} invalid commander ${cid}`);
  }
  for (const front of ACTIVE_FRONTLINES_DATA) {
    if (!warIdsSet.has(front.warId)) errors.push(`Frontline ${front.id} references unknown warId ${front.warId}`);
    for (const kId of front.belligerentKingdomIds || []) {
      if (!kingdomIds.has(kId)) errors.push(`Frontline ${front.id} references unknown kingdom ${kId}`);
    }
    for (const cId of front.commanderIds || []) {
      if (!leaderIds.has(cId)) errors.push(`Frontline ${front.id} references unknown commander ${cId}`);
    }
  }

  // Check impossible historical placements: modern 1492 AE mortals cannot participate directly in Era I/II
  for (const era of ERAS_DATA) {
    if (era.id === 'primordial' || era.id === 'empire') {
      for (const ev of era.timelineEvents || []) {
        for (const cId of ev.characterIds || []) {
          const ch = LEADERS_DATA.find((l) => l.id === cId);
          if (ch && !ch.isHiddenExistence && ch.powerLevel <= 100) {
            errors.push(`Impossible historical date: 1492 AE mortal ${ch.id} listed in ${era.id} event ${ev.id}`);
          }
        }
      }
    }
  }

  const __dirname = path.dirname(fileURLToPath(import.meta.url));
  const seedPath = path.resolve(__dirname, '../../../database/seeds/volume_one_seed.json');
  const seedData = fs.existsSync(seedPath) ? JSON.parse(fs.readFileSync(seedPath, 'utf8')) : null;
  const chaptersToValidate = seedData?.chapters?.length ? seedData.chapters : CHAPTERS_DATA;

  if (CHAPTERS_DATA.length !== chaptersToValidate.length) {
    errors.push(
      `Frontend CHAPTERS_DATA metadata count (${CHAPTERS_DATA.length}) disagrees with seed chapters (${chaptersToValidate.length})`
    );
  }

  for (const ch of chaptersToValidate) {
    if (!eraIdsSet.has(ch.eraId)) errors.push(`Chapter ${ch.id} references invalid eraId ${ch.eraId}`);
    const computedWords = (ch.content || []).join(' ').trim().split(/\s+/).filter(Boolean).length;
    if (computedWords < 3000) {
      errors.push(`Chapter ${ch.id} (${ch.title}) has only ${computedWords} words (strict minimum is 3000)`);
    }
    if (ch.wordCount !== computedWords) {
      errors.push(`Chapter ${ch.id} wordCount field (${ch.wordCount}) disagrees with actual text (${computedWords})`);
    }
    for (const cid of ch.continentIds || []) if (!continentIdsSet.has(cid)) errors.push(`Chapter ${ch.id} invalid continentId ${cid}`);
    for (const kid of ch.kingdomIds || []) if (!kingdomIds.has(kid)) errors.push(`Chapter ${ch.id} invalid kingdomId ${kid}`);
    for (const lid of ch.characterIds || []) if (!leaderIds.has(lid)) errors.push(`Chapter ${ch.id} invalid characterId ${lid}`);
    for (const rid of ch.runeIds || []) if (!RUNE_BY_ID[rid]) errors.push(`Chapter ${ch.id} invalid runeId ${rid}`);
    for (const wid of ch.warIds || []) if (!warIdsSet.has(wid)) errors.push(`Chapter ${ch.id} invalid warId ${wid}`);
    const proseBlob = (ch.content || []).join('\n');
    if (/\b(?:ldr|tr|hid|emp|k)-(?:sol|kael|vir|ash|nad|umb|aeth|\d+)[a-z0-9-]*\b/.test(proseBlob)) {
      errors.push(`Chapter ${ch.id} contains raw internal entity ID inside narrative prose`);
    }
  }

  // Grand Reliquary 500+ Artifact Integrity & Chapter Cross-Reference Validation
  if (ARTIFACTS_DATA.length < 500) {
    errors.push(`Grand Reliquary requires >= 500 artifacts, found ${ARTIFACTS_DATA.length}`);
  }
  const seenArtIds = new Set();
  const seenArtNames = new Set();
  const tierCounts = Object.fromEntries(ARTIFACT_TIERS.map((t) => [t.id, 0]));
  const presentCategories = new Set();
  const artifactChapterLinksCount = ARTIFACTS_DATA.reduce((acc, a) => acc + (a.chapterIds?.length || 0), 0);

  for (const art of ARTIFACTS_DATA) {
    if (seenArtIds.has(art.id)) errors.push(`Duplicate artifact id: ${art.id}`);
    seenArtIds.add(art.id);
    if (seenArtNames.has(art.name.toLowerCase())) errors.push(`Duplicate artifact name: ${art.name}`);
    seenArtNames.add(art.name.toLowerCase());
    if (tierCounts[art.tierId] === undefined) errors.push(`Artifact ${art.id} unknown tierId ${art.tierId}`);
    else tierCounts[art.tierId]++;
    for (const cat of art.categories || []) presentCategories.add(cat);
    for (const rid of art.runeIds || []) {
      if (!RUNE_BY_ID[rid]) errors.push(`Artifact ${art.id} references unknown runeId ${rid}`);
    }
    for (const kid of art.associatedKingdomIds || []) {
      if (!kingdomIds.has(kid)) errors.push(`Artifact ${art.id} references unknown kingdomId ${kid}`);
    }
    if (!art.armoryId || !ARMORIES_BY_ID[art.armoryId]) {
      errors.push(`Artifact ${art.id} missing valid armoryId (${art.armoryId})`);
    }
    if (!art.creationDate || !art.creationProcess || !art.intendedWielder || !art.drawbacksAndCosts || !art.restorationOrSealingHistory) {
      errors.push(`Artifact ${art.id} missing expanded provenance/history fields`);
    }
    const eraOrd = { primordial: 1, empire: 2, rune: 3, ascension: 4 };
    const artOrd = eraOrd[art.creationEraId] || 3;
    for (const wid of art.importantBattleIds || []) {
      const warObj = WARS_DATA.find((w) => w.id === wid);
      if (!warObj) errors.push(`Artifact ${art.id} references unknown battle ${wid}`);
      else if ((eraOrd[warObj.eraId] || 3) < artOrd) {
        errors.push(`Chronology contradiction: Artifact ${art.id} (${art.creationEraId}) cites older war ${wid} (${warObj.eraId})`);
      }
    }
    for (const cid of art.chapterIds || []) {
      const targetCh = CHAPTERS_DATA.find((c) => c.id === cid);
      if (!targetCh) errors.push(`Artifact ${art.id} references missing chapter ${cid}`);
      else if (!(targetCh.artifactIds || []).includes(art.id)) {
        errors.push(`Bidirectional link broken: Chapter ${cid} missing artifactId ${art.id}`);
      }
    }
  }

  for (const armory of ARMORIES_DATA) {
    if (!continentIdsSet.has(armory.continentId) || !kingdomIds.has(armory.kingdomId)) {
      errors.push(`Armory ${armory.id} has invalid continentId or kingdomId`);
    }
    if (!armory.foundedDate || !armory.purpose || !armory.constructionMethod || !armory.historicalSignificance) {
      errors.push(`Armory ${armory.id} missing core provenance fields`);
    }
    for (const sid of armory.signatureArtifactIds || []) {
      if (!seenArtIds.has(sid)) errors.push(`Armory ${armory.id} references unknown signature artifact ${sid}`);
    }
  }

  for (const tier of ARTIFACT_TIERS) {
    if ((tierCounts[tier.id] || 0) < tier.minRequiredCount) {
      errors.push(`Artifact tier ${tier.name} has ${tierCounts[tier.id] || 0}, minimum required is ${tier.minRequiredCount}`);
    }
  }
  for (const cat of ARTIFACT_CATEGORIES) {
    if (!presentCategories.has(cat)) errors.push(`Grand Reliquary missing artifact category ${cat}`);
  }

  // Enriched Kingdom & Character schema completeness + tr-aeth-1 status check
  const protagonist = LEADERS_DATA.find((l) => l.id === 'tr-aeth-1');
  if (!protagonist || protagonist.existenceStatus !== 'Sealed') {
    errors.push(`Protagonist tr-aeth-1 must have canonical existenceStatus 'Sealed', got ${protagonist?.existenceStatus}`);
  }
  for (const c of CONTINENTS_DATA) {
    if (!c.historicalOrigin || !c.ancientCivilizations?.length || !c.extinctSpecies?.length || !c.landmarksAndRuins?.length) {
      errors.push(`Continent ${c.id} missing expanded world lore fields`);
    }
  }
  for (const k of KINGDOMS_DATA) {
    const ek = enrichKingdomRecord(k, LEADERS_DATA.find((l) => l.id === k.rulerLeaderId));
    if (
      !ek?.royalDynastyOrInstitution ||
      !ek?.governmentStructure ||
      !ek?.historicalOrigin ||
      !ek?.foundationDate ||
      !ek?.founder ||
      !ek?.royalArmoryId ||
      !ek?.historicalRulers?.length ||
      !ek?.majorSettlements?.length
    ) {
      errors.push(`Kingdom ${k.id} missing enriched canon fields`);
    }
  }
  const proseLeakPattern = /\b(?:ldr|tr|hid|k)-(?:sol|kael|vir|ash|nad|umb|aeth|\d+)[a-z0-9-]*\b|WarMapSection/;
  for (const l of LEADERS_DATA) {
    const el = enrichLeaderRecord(l, KINGDOMS_DATA.find((k) => k.id === l.kingdomId));
    if (
      !el?.species ||
      !el?.classification ||
      !el?.characterDevelopment ||
      !el?.birthDate ||
      !el?.ageText ||
      !el?.birthplace ||
      !el?.ancestry ||
      !el?.physicalAppearance ||
      !el?.weaknesses?.length ||
      !el?.combatAbilities?.length
    ) {
      errors.push(`Leader ${l.id} missing enriched canon fields`);
    }
    const textCheck = [
      l.biography,
      l.powerRationale,
      l.existenceStatusDetail,
      ...(l.relationships || []),
      ...(l.achievements || []),
    ].join(' ');
    if (proseLeakPattern.test(textCheck)) {
      errors.push(`Leader ${l.id} (${l.name}) contains raw internal ID or component leak in prose`);
    }
  }

  // Validate character image manifest, categories, unique filenames & disk files
  const repoRoot = path.resolve(__dirname, '../../..');
  const charManifestPath = path.join(repoRoot, 'images', 'characters', 'character_manifest.json');
  const charStatusPath = path.join(repoRoot, 'images', 'characters', 'generation_status.json');
  let charMediaSummary = { manifestTotal: 0, iconsGenerated: 0, fullBodyGenerated: 0, completePairs: 0 };

  if (!fs.existsSync(charManifestPath) || !fs.existsSync(charStatusPath)) {
    errors.push('Missing images/characters/character_manifest.json or generation_status.json');
  } else {
    const manifest = JSON.parse(fs.readFileSync(charManifestPath, 'utf8'));
    const statusJson = JSON.parse(fs.readFileSync(charStatusPath, 'utf8'));
    const manifestMap = new Map();
    const usedIconPaths = new Set();
    const usedBodyPaths = new Set();

    for (const item of manifest.characters || []) {
      if (manifestMap.has(item.characterId)) {
        errors.push(`Duplicate character manifest ID: ${item.characterId}`);
      }
      manifestMap.set(item.characterId, item);

      if (usedIconPaths.has(item.images?.icon)) errors.push(`Duplicate icon path: ${item.images?.icon}`);
      if (usedBodyPaths.has(item.images?.fullBody)) errors.push(`Duplicate full-body path: ${item.images?.fullBody}`);
      usedIconPaths.add(item.images?.icon);
      usedBodyPaths.add(item.images?.fullBody);

      if (!item.images?.icon?.includes(`/icons/${item.category}/`)) {
        errors.push(`Invalid icon folder for ${item.characterId}: ${item.images?.icon}`);
      }
      if (!item.images?.fullBody?.includes(`/full-body/${item.category}/`)) {
        errors.push(`Invalid full-body folder for ${item.characterId}: ${item.images?.fullBody}`);
      }
      if (item.status?.iconGenerated && !fs.existsSync(path.join(repoRoot, item.images.icon))) {
        errors.push(`Manifest marks iconGenerated=true but file missing: ${item.images.icon}`);
      }
      if (item.status?.fullBodyGenerated && !fs.existsSync(path.join(repoRoot, item.images.fullBody))) {
        errors.push(`Manifest marks fullBodyGenerated=true but file missing: ${item.images.fullBody}`);
      }
    }

    for (const l of LEADERS_DATA) {
      if (!manifestMap.has(l.id)) {
        errors.push(`Canonical character ${l.id} (${l.name}) missing from character_manifest.json`);
      }
    }

    for (const [cid, mediaEntry] of Object.entries(CHARACTER_MEDIA_BY_ID)) {
      if (!leaderIds.has(cid)) errors.push(`characterMedia.js references unknown leader ID ${cid}`);
      if (mediaEntry.icon) {
        const diskPath = path.join(repoRoot, mediaEntry.icon.replace(/^\/+/, ''));
        if (!fs.existsSync(diskPath)) errors.push(`characterMedia icon missing on disk: ${mediaEntry.icon}`);
      }
      if (mediaEntry.portrait) {
        const diskPath = path.join(repoRoot, mediaEntry.portrait.replace(/^\/+/, ''));
        if (!fs.existsSync(diskPath)) errors.push(`characterMedia portrait missing on disk: ${mediaEntry.portrait}`);
      }
    }

    charMediaSummary = {
      manifestTotal: (manifest.characters || []).length,
      iconsGenerated: statusJson.iconsGenerated || 0,
      fullBodyGenerated: statusJson.fullBodyImagesGenerated || 0,
      completePairs: statusJson.charactersWithBothImages || 0,
    };
  }

  // Validate Reliquary manifest, folder categorization, unique filenames & disk files
  const relManifestPath = path.join(repoRoot, 'images', 'reliquary', 'reliquary_manifest.json');
  const relStatusPath = path.join(repoRoot, 'images', 'reliquary', 'generation_status.json');
  let relMediaSummary = { manifestTotal: 0, primaryGenerated: 0, thumbGenerated: 0, pendingCount: 0 };

  if (!fs.existsSync(relManifestPath) || !fs.existsSync(relStatusPath)) {
    errors.push('Missing images/reliquary/reliquary_manifest.json or generation_status.json');
  } else {
    const relManifest = JSON.parse(fs.readFileSync(relManifestPath, 'utf8'));
    const relStatus = JSON.parse(fs.readFileSync(relStatusPath, 'utf8'));
    const relMap = new Map();
    const usedRelPaths = new Set();
    const artifactIdSet = new Set(ARTIFACTS_DATA.map((a) => a.id));

    for (const item of relManifest.artifacts || []) {
      if (relMap.has(item.id)) {
        errors.push(`Duplicate Reliquary manifest ID: ${item.id}`);
      }
      relMap.set(item.id, item);

      if (usedRelPaths.has(item.images?.primary)) {
        errors.push(`Duplicate Reliquary primary image path: ${item.images?.primary}`);
      }
      usedRelPaths.add(item.images?.primary);

      if (!item.images?.primary?.startsWith(`images/reliquary/${item.folder}/`)) {
        errors.push(`Invalid Reliquary folder path for ${item.id}: ${item.images?.primary}`);
      }
      if (item.status?.primaryGenerated && !fs.existsSync(path.join(repoRoot, item.images.primary))) {
        errors.push(`Reliquary manifest marks primaryGenerated=true but file missing: ${item.images.primary}`);
      }
      if (item.status?.thumbGenerated && !fs.existsSync(path.join(repoRoot, item.images.thumbnail))) {
        errors.push(`Reliquary manifest marks thumbGenerated=true but file missing: ${item.images.thumbnail}`);
      }
    }

    for (const art of ARTIFACTS_DATA) {
      if (!relMap.has(art.id)) {
        errors.push(`Canonical artifact ${art.id} (${art.name}) missing from reliquary_manifest.json`);
      }
    }

    for (const [aid, relEntry] of Object.entries(RELIQUARY_MEDIA_BY_ID)) {
      if (!artifactIdSet.has(aid)) {
        errors.push(`reliquaryMedia.js references unknown artifact ID ${aid}`);
      }
      if (relEntry.primaryUrl) {
        const diskPath = path.join(repoRoot, relEntry.primaryUrl.replace(/^\/+/, ''));
        if (!fs.existsSync(diskPath)) errors.push(`reliquaryMedia primaryUrl missing on disk: ${relEntry.primaryUrl}`);
      }
      if (relEntry.thumbUrl) {
        const diskPath = path.join(repoRoot, relEntry.thumbUrl.replace(/^\/+/, ''));
        if (!fs.existsSync(diskPath)) errors.push(`reliquaryMedia thumbUrl missing on disk: ${relEntry.thumbUrl}`);
      }
    }

    relMediaSummary = {
      manifestTotal: (relManifest.artifacts || []).length,
      primaryGenerated: relStatus.primaryImagesGenerated || 0,
      thumbGenerated: relStatus.thumbnailsGenerated || 0,
      pendingCount: relStatus.pendingPrimaryCount || 0,
    };
  }

  return {
    valid: errors.length === 0,
    errors,
    summary: {
      kingdomsCount: KINGDOMS_DATA.length,
      continentsCount: continents.length,
      empiresCount: EMPIRES_DATA.length,
      leadersCount: LEADERS_DATA.length,
      strongestLeadersCount: strongest.length,
      hiddenLeadersCount: hidden.length,
      hiddenContinentsCovered: hiddenContinents.size,
      validatedBoundariesCount: CANONICAL_BOUNDARY_LEVELS.length,
      playerRanksCount: CANONICAL_PLAYER_RANKS.length,
      legendaryRosterSlots: coverage.totalSlots,
      establishedLegends: coverage.establishedCount,
      missingLegendsMarked: coverage.missingLoreSlots,
      documentedExceptions: coverage.canonicalExceptions,
      rankedEntriesCount: rankMap.size,
      historicalErasCount: ERAS_DATA.length,
      timelineEventsCount: ERAS_DATA.reduce((acc, e) => acc + (e.timelineEvents?.length || 0), 0),
      warsCount: WARS_DATA.length,
      activeFrontlinesCount: ACTIVE_FRONTLINES_DATA.length,
      runesCount: RUNES_DATA.length,
      artifactsCount: ARTIFACTS_DATA.length,
      armoriesCount: ARMORIES_DATA.length,
      artifactTierCounts: tierCounts,
      artifactChapterLinksCount,
      chaptersCount: CHAPTERS_DATA.length,
      mapKingdomsSynced: ALL_52_KINGDOMS.length,
      characterImageManifest: charMediaSummary,
      reliquaryImageManifest: relMediaSummary,
    }
  };
}

const result = runWorldDataValidation();
console.log('--- CANONICAL WORLD & POWER-LEVEL VALIDATION ---');
console.log('VALIDATION RESULT:', result.valid);
if (!result.valid) {
  console.error('ERRORS FOUND:', result.errors);
} else {
  console.log('ALL BOUNDARY LEVELS & WORLD ENTITIES VALIDATED SUCCESSFULLY:');
  console.log(JSON.stringify(result.summary, null, 2));
}
