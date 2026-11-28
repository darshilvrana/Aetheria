import { LEADERS_DATA, getKingdomById } from './worldData.js';
import { resolveRuneIdsFromAffinity } from './runes.js';

/**
 * Canonical derived view of the Sovereign Monarchs (formerly 49 Supremes legacy helper).
 * Strictly synchronized with LEADERS_DATA and POWER_CLASSIFICATION_THRESHOLDS (0–999)
 * so no disconnected or contradictory copy exists.
 */
export const SUPREMES_DATA = LEADERS_DATA.filter((l) => l.isPubliclyKnown).map((leader, index) => {
  const kingdom = getKingdomById(leader.kingdomId);
  const runeIds = resolveRuneIdsFromAffinity(
    `${leader.elementalAffinity || ''} ${leader.weapon || ''} ${(leader.abilities || []).join(' ')}`
  );
  return {
    id: leader.id,
    ordinal: index + 1,
    name: leader.name,
    title: leader.title,
    continentId: leader.continentId,
    kingdomId: leader.kingdomId,
    nation: kingdom?.name || leader.governmentAffiliation,
    runeAffinity: runeIds[0] || 'lux-celestia',
    runeIds,
    weapon: leader.weapon,
    role: leader.governmentAffiliation,
    powerRating: leader.powerLevel,
    powerLevel: leader.powerLevel,
    existenceStatus: leader.existenceStatus || 'Alive',
    avatarGradient: leader.avatarGradient,
  };
});
