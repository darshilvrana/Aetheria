import { SOLARIA_TRANSCENDENTS } from './transcendents/solaria.js';
import { KAELROS_TRANSCENDENTS } from './transcendents/kaelros.js';
import { VIRENDRA_TRANSCENDENTS } from './transcendents/virendra.js';
import { ASHENFELL_TRANSCENDENTS } from './transcendents/ashenfell.js';
import { NADIRAH_TRANSCENDENTS } from './transcendents/nadirah.js';
import { UMBRALIS_TRANSCENDENTS } from './transcendents/umbralis.js';
import { AETHELHEIM_TRANSCENDENTS } from './transcendents/aethelheim.js';

/**
 * 78 additional unique continental transcendent beings (> Level 100)
 * complementing the 7 foundational hidden beings in worldData.js
 * for a total of 85 unique transcendent beings (>= 12 per continent).
 */
export const CONTINENTAL_TRANSCENDENTS_SUPPLEMENT = [
  ...SOLARIA_TRANSCENDENTS,
  ...KAELROS_TRANSCENDENTS,
  ...VIRENDRA_TRANSCENDENTS,
  ...ASHENFELL_TRANSCENDENTS,
  ...NADIRAH_TRANSCENDENTS,
  ...UMBRALIS_TRANSCENDENTS,
  ...AETHELHEIM_TRANSCENDENTS,
];

export const CONTINENTAL_TRANSCENDENTS_BY_ID = new Map(
  CONTINENTAL_TRANSCENDENTS_SUPPLEMENT.map((t) => [t.id, t])
);
