import { ARTIFACT_TIERS, ARTIFACT_TIER_BY_ID, ARTIFACT_CATEGORIES, ARTIFACT_STATUSES } from './artifactsSchema.js';
import { TIER_1_MORTAL_ARTIFACTS } from './artifacts/tier1Mortal.js';
import { TIER_2_ENHANCED_MORTAL_ARTIFACTS } from './artifacts/tier2EnhancedMortal.js';
import { TIER_3_SOVEREIGN_ARTIFACTS } from './artifacts/tier3Sovereign.js';
import { TIER_4_EMPEROR_ARTIFACTS } from './artifacts/tier4Emperor.js';
import { TIER_5_SAINT_ARTIFACTS } from './artifacts/tier5Saint.js';
import { TIER_6_DEMIGOD_ARTIFACTS } from './artifacts/tier6Demigod.js';
import { TIER_7_GOD_ARTIFACTS } from './artifacts/tier7God.js';
import { TIER_8_PRIMORDIAL_ARTIFACTS } from './artifacts/tier8Primordial.js';

export const ARTIFACTS_DATA = [
  ...TIER_1_MORTAL_ARTIFACTS,
  ...TIER_2_ENHANCED_MORTAL_ARTIFACTS,
  ...TIER_3_SOVEREIGN_ARTIFACTS,
  ...TIER_4_EMPEROR_ARTIFACTS,
  ...TIER_5_SAINT_ARTIFACTS,
  ...TIER_6_DEMIGOD_ARTIFACTS,
  ...TIER_7_GOD_ARTIFACTS,
  ...TIER_8_PRIMORDIAL_ARTIFACTS,
];

export const ARTIFACTS_BY_ID = new Map(ARTIFACTS_DATA.map((a) => [a.id, a]));
export const ARTIFACTS_BY_SLUG = new Map(ARTIFACTS_DATA.map((a) => [a.slug, a]));

export function getArtifactByIdOrSlug(idOrSlug) {
  const key = String(idOrSlug || '');
  return ARTIFACTS_BY_ID.get(key) || ARTIFACTS_BY_SLUG.get(key.toLowerCase()) || null;
}

export function getArtifactsByOwnerId(ownerId) {
  return ARTIFACTS_DATA.filter(
    (a) => a.currentOwnerId === ownerId || a.originalOwnerId === ownerId || (a.relatedCharacterIds || []).includes(ownerId)
  ).sort((a, b) => b.powerLevel - a.powerLevel);
}

export function getArtifactsByKingdomId(kingdomId) {
  return ARTIFACTS_DATA.filter((a) => (a.associatedKingdomIds || []).includes(kingdomId)).sort(
    (a, b) => b.powerLevel - a.powerLevel
  );
}

export function getArtifactsByContinentId(continentId) {
  return ARTIFACTS_DATA.filter((a) => (a.associatedContinentIds || []).includes(continentId)).sort(
    (a, b) => b.powerLevel - a.powerLevel
  );
}

export function getArtifactsByChapterId(chapterId) {
  const cid = Number(chapterId);
  return ARTIFACTS_DATA.filter((a) => (a.chapterIds || []).includes(cid)).sort(
    (a, b) => b.powerLevel - a.powerLevel
  );
}

export function getArtifactsByRuneId(runeId) {
  return ARTIFACTS_DATA.filter((a) => (a.runeIds || []).includes(runeId)).sort(
    (a, b) => b.powerLevel - a.powerLevel
  );
}

export function getArtifactsByTierId(tierId) {
  return ARTIFACTS_DATA.filter((a) => a.tierId === tierId).sort((a, b) => b.powerLevel - a.powerLevel);
}

export function getArtifactsSummaryStats() {
  const byTier = {};
  for (const t of ARTIFACT_TIERS) {
    byTier[t.id] = 0;
  }
  for (const a of ARTIFACTS_DATA) {
    byTier[a.tierId] = (byTier[a.tierId] || 0) + 1;
  }
  return {
    total: ARTIFACTS_DATA.length,
    byTier,
  };
}

export { ARTIFACT_TIERS, ARTIFACT_TIER_BY_ID, ARTIFACT_CATEGORIES, ARTIFACT_STATUSES };
