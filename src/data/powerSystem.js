/**
 * AETHERIA: CANONICAL COMBAT POWER CLASSIFICATION SYSTEM (LEVELS 0–999)
 * 
 * Strict, mutually exclusive, contiguous hierarchy covering integers 0–999:
 * - Levels 0–100: Complete Mortal Realm (Level 100 = absolute Mortal Apex ceiling).
 * - No ordinary mortal can exceed Level 100.
 * - Kingdom leaders require a minimum combat level of 65.
 * - The 7 strongest known mortal leaders reside strictly within Levels 90–100.
 * - Levels 101–998: Non-Mortal Transcendent existences (Emperor-Tier through Primordial-Tier).
 * - Level 999: Absolute Apex (theoretical ultimate ceiling of the power system).
 * - Note: "Emperor-Tier" is a combat power classification, completely distinct from the
 *   political sovereign title "Emperor".
 * - Note: Combat Power Level (0–999) is completely independent from Player Command Rank
 *   Progression (Recruit #0 to God #15 earned via XP).
 */

export const POWER_TIER_GROUPS = {
  mortal: {
    id: 'mortal',
    label: 'Mortal Realm',
    levelRange: '0–100',
    accentColor: '#10B981',
    badgeClass: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
  },
  emperor: {
    id: 'emperor',
    label: 'Emperor-Tier',
    levelRange: '101–249',
    accentColor: '#A855F7',
    badgeClass: 'bg-purple-500/15 text-purple-300 border-purple-500/30',
  },
  saint: {
    id: 'saint',
    label: 'Saint-Tier',
    levelRange: '250–449',
    accentColor: '#38BDF8',
    badgeClass: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
  },
  demigod: {
    id: 'demigod',
    label: 'Demigod-Tier',
    levelRange: '450–699',
    accentColor: '#F97316',
    badgeClass: 'bg-orange-500/15 text-orange-300 border-orange-500/30',
  },
  god: {
    id: 'god',
    label: 'God-Tier',
    levelRange: '700–899',
    accentColor: '#F43F5E',
    badgeClass: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
  },
  primordial: {
    id: 'primordial',
    label: 'Primordial-Tier',
    levelRange: '900–998',
    accentColor: '#EC4899',
    badgeClass: 'bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-500/30',
  },
  'absolute-apex': {
    id: 'absolute-apex',
    label: 'Absolute Apex',
    levelRange: '999',
    accentColor: '#FDE047',
    badgeClass: 'bg-amber-400/20 text-amber-200 border-amber-300/50',
  },
};

export const POWER_CLASSIFICATION_THRESHOLDS = [
  {
    classification: 'Ordinary Human',
    shortName: 'Ordinary Human',
    tierGroup: 'mortal',
    realmCategory: 'Mortal Realm',
    minLevel: 0,
    maxLevel: 1,
    isMortal: true,
    worldbuildingMeaning:
      'Everyday citizens, scholars, farmers, and non-combatants without runic enhancement or martial conditioning.',
    description:
      'Baseline human physiology (Lv 0–1). Vulnerable to conventional steel, elemental hazards, and minor skirmishes.',
    destructivePotential: 'Individual / Non-Combatant Baseline',
    badgeColor: '#94A3B8',
    badgeGradient: 'from-slate-600 to-slate-800',
  },
  {
    classification: 'Trained Mortal',
    shortName: 'Trained Mortal',
    tierGroup: 'mortal',
    realmCategory: 'Mortal Realm',
    minLevel: 2,
    maxLevel: 20,
    isMortal: true,
    worldbuildingMeaning:
      'Disciplined garrison infantry, militia captains, and apprentice rune-casters trained in organized warfare.',
    description:
      'Conditioned combat mortals (Lv 2–20) capable of tactical squad engagements and basic arcane channeling.',
    destructivePotential: 'Tactical Squad & Skirmish Scale',
    badgeColor: '#60A5FA',
    badgeGradient: 'from-blue-600 to-slate-800',
  },
  {
    classification: 'Elite Mortal',
    shortName: 'Elite Mortal',
    tierGroup: 'mortal',
    realmCategory: 'Mortal Realm',
    minLevel: 21,
    maxLevel: 40,
    isMortal: true,
    worldbuildingMeaning:
      'Veteran battlefield officers, royal vanguard duelists, and specialized rune-knights who anchor regional fronts.',
    description:
      'High-discipline mortals (Lv 21–40) whose sustained output can break fortified companies and light artillery.',
    destructivePotential: 'Company & Regional Garrison Scale',
    badgeColor: '#2DD4BF',
    badgeGradient: 'from-teal-500 to-cyan-800',
  },
  {
    classification: 'Master Mortal',
    shortName: 'Master Mortal',
    tierGroup: 'mortal',
    realmCategory: 'Mortal Realm',
    minLevel: 41,
    maxLevel: 64,
    isMortal: true,
    worldbuildingMeaning:
      'Grandmasters of martial schools, senior arch-mages, and high strategists at the upper edge below sovereign rule.',
    description:
      'Peak non-sovereign masters (Lv 41–64) capable of shattering heavy fortifications and commanding war-engines.',
    destructivePotential: 'Fortress & Battalion-Breaching Scale',
    badgeColor: '#10B981',
    badgeGradient: 'from-emerald-500 to-teal-900',
  },
  {
    classification: 'Sovereign-Class Mortal',
    shortName: 'Sovereign-Class',
    tierGroup: 'mortal',
    realmCategory: 'Mortal Realm',
    minLevel: 65,
    maxLevel: 89,
    isMortal: true,
    worldbuildingMeaning:
      'Minimum combat standard for sovereign kingdom leaders. Rulers capable of overpowering standing armies and cleaving fortified terrain.',
    description:
      'Sovereign kingdom commanders (Lv 65–89) holding decisive territorial lethality against mortal legions.',
    destructivePotential: 'Standing Army & Terrain-Reshaping Scale',
    badgeColor: '#F59E0B',
    badgeGradient: 'from-amber-500 to-amber-800',
  },
  {
    classification: 'Legendary Mortal',
    shortName: 'Legendary Mortal',
    tierGroup: 'mortal',
    realmCategory: 'Mortal Realm',
    minLevel: 90,
    maxLevel: 99,
    isMortal: true,
    worldbuildingMeaning:
      'Mythic champions and imperial sovereigns—home to six of the seven strongest known mortal leaders across all seven continents.',
    description:
      'National-scale mortal legends (Lv 90–99) whose sustained combat can decide the fate of entire realms.',
    destructivePotential: 'National-Scale Strategic Threat',
    badgeColor: '#FBBF24',
    badgeGradient: 'from-yellow-500 to-orange-700',
  },
  {
    classification: 'Mortal Apex',
    shortName: 'Mortal Apex',
    tierGroup: 'mortal',
    realmCategory: 'Mortal Realm',
    minLevel: 100,
    maxLevel: 100,
    isMortal: true,
    worldbuildingMeaning:
      'Strict biological ceiling of the mortal realm. No ordinary mortal may exceed Level 100; represents the absolute pinnacle among mortal rulers.',
    description:
      'The absolute Level 100 Mortal Apex—capable of laying waste to an entire sovereign country under sustained full power.',
    destructivePotential: 'Sovereign Country-Destroying Potential (Sustained)',
    badgeColor: '#EF4444',
    badgeGradient: 'from-red-500 via-amber-500 to-red-900',
  },
  {
    classification: 'Emperor-Tier',
    shortName: 'Emperor-Tier',
    tierGroup: 'emperor',
    realmCategory: 'Non-Mortal Transcendent',
    minLevel: 101,
    maxLevel: 249,
    isMortal: false,
    worldbuildingMeaning:
      'First beyond-mortal transcendent classification—strictly distinct from the political title "Emperor". Sustained deployment poses continent-threatening devastation.',
    description:
      'Transcendent non-mortal beings (Lv 101–249) operating beyond human limits with continent-threatening combat potential.',
    destructivePotential: 'Continent-Threatening Devastation Potential',
    badgeColor: '#A855F7',
    badgeGradient: 'from-purple-600 to-indigo-900',
  },
  {
    classification: 'Saint-Tier',
    shortName: 'Saint-Tier',
    tierGroup: 'saint',
    realmCategory: 'Non-Mortal Transcendent',
    minLevel: 250,
    maxLevel: 449,
    isMortal: false,
    worldbuildingMeaning:
      'Higher transcendent existences whose leyline resonance overwhelmingly dwarfs Emperor-Tier entities across entire continental theaters.',
    description:
      'Saint-Tier existences (Lv 250–449) wielding overwhelming continental-scale elemental and atmospheric dominion.',
    destructivePotential: 'Overwhelming Continental-Scale Dominance',
    badgeColor: '#38BDF8',
    badgeGradient: 'from-sky-500 to-blue-900',
  },
  {
    classification: 'Demigod-Tier',
    shortName: 'Demigod-Tier',
    tierGroup: 'demigod',
    realmCategory: 'Non-Mortal Transcendent',
    minLevel: 450,
    maxLevel: 699,
    isMortal: false,
    worldbuildingMeaning:
      'Semi-divine titans tied directly to planetary tectonic plates, deep oceans, and biosphere leylines.',
    description:
      'Demigod-Tier forces (Lv 450–699) capable of triggering planetary-scale tectonic, oceanic, or ecological devastation.',
    destructivePotential: 'Planetary-Scale Devastation Threat',
    badgeColor: '#F97316',
    badgeGradient: 'from-orange-500 to-red-800',
  },
  {
    classification: 'God-Tier',
    shortName: 'God-Tier',
    tierGroup: 'god',
    realmCategory: 'Non-Mortal Transcendent',
    minLevel: 700,
    maxLevel: 899,
    isMortal: false,
    worldbuildingMeaning:
      'Sovereign planetary divinities whose presence warps dimensional boundaries and governs entire world systems.',
    description:
      'God-Tier entities (Lv 700–899) posing a direct world-threatening crisis across biosphere and spatial fabric.',
    destructivePotential: 'World-Threatening Biosphere & Reality Warping',
    badgeColor: '#F43F5E',
    badgeGradient: 'from-rose-500 to-fuchsia-900',
  },
  {
    classification: 'Primordial-Tier',
    shortName: 'Primordial-Tier',
    tierGroup: 'primordial',
    realmCategory: 'Non-Mortal Transcendent',
    minLevel: 900,
    maxLevel: 998,
    isMortal: false,
    worldbuildingMeaning:
      'Pre-genesis origin entities existing beyond conventional planetary scales, governing universal dissolution and rebirth.',
    description:
      'Primordial-Tier horrors (Lv 900–998) whose latent authority transcends conventional planetary constraints.',
    destructivePotential: 'Beyond Conventional Planetary Limits',
    badgeColor: '#EC4899',
    badgeGradient: 'from-fuchsia-500 via-purple-700 to-amber-600',
  },
  {
    classification: 'Absolute Apex',
    shortName: 'Absolute Apex',
    tierGroup: 'absolute-apex',
    realmCategory: 'Absolute Theoretical Ceiling',
    minLevel: 999,
    maxLevel: 999,
    isMortal: false,
    worldbuildingMeaning:
      'Theoretical ultimate ceiling of the entire 0–999 Aetheria power hierarchy. Unattained in recorded world history.',
    description:
      'Level 999 Absolute Apex—the theoretical zenith of the power scale whose true limits remain unknown.',
    destructivePotential: 'Unknown / Absolute Theoretical Power',
    badgeColor: '#FDE047',
    badgeGradient: 'from-amber-200 via-yellow-400 to-amber-700',
  },
];

/**
 * Classifies any power level (0–999) into its exact canonical power-scaling tier.
 * @param {number} level
 * @returns {object} Canonical classification definition
 */
export function getPowerClassification(level) {
  const num = Number(level);
  const clamped = Number.isFinite(num) ? Math.max(0, Math.min(999, Math.floor(num))) : 0;
  const found = POWER_CLASSIFICATION_THRESHOLDS.find(
    (tier) => clamped >= tier.minLevel && clamped <= tier.maxLevel
  );
  return found || POWER_CLASSIFICATION_THRESHOLDS[0];
}

/**
 * Checks whether a combat power level belongs strictly to the mortal realm (0–100).
 * @param {number} level
 * @returns {boolean}
 */
export function isMortalPowerLevel(level) {
  const num = Number(level);
  if (!Number.isFinite(num)) return true;
  return num >= 0 && num <= 100;
}

/**
 * Returns the visual category group metadata for a combat power level.
 * @param {number} level
 * @returns {object}
 */
export function getPowerTierGroup(level) {
  const tier = getPowerClassification(level);
  return POWER_TIER_GROUPS[tier.tierGroup] || POWER_TIER_GROUPS.mortal;
}

/**
 * Canonical Existence Statuses across Aetheria (Monarchs, Legendary Beings & Historical Records).
 */
export const EXISTENCE_STATUSES = [
  {
    id: 'Alive',
    label: 'Alive',
    shortLabel: 'Alive',
    color: '#10B981',
    badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35',
    summary: 'Living and actively exercising combat, political, or atmospheric presence in the present 1492 AE era.',
    loreRule: 'Active sovereign rulers and waking legends shape current continental wars directly.'
  },
  {
    id: 'Dormant',
    label: 'Dormant',
    shortLabel: 'Dormant',
    color: '#38BDF8',
    badgeClass: 'bg-sky-500/15 text-sky-300 border-sky-500/35',
    summary: 'Slumbering across centuries inside planetary cores, magma cauldrons, glacier trenches, or crystal sarcophagi.',
    loreRule: 'Dormant existences leak ambient leylines that sustain entire continents even while inactive.'
  },
  {
    id: 'Sealed',
    label: 'Sealed',
    shortLabel: 'Sealed',
    color: '#A855F7',
    badgeClass: 'bg-purple-500/15 text-purple-300 border-purple-500/35',
    summary: 'Deliberately bound behind ancestral gates, containment runes, or reality anchors to avert cataclysm.',
    loreRule: 'Breaking ancient seals risks releasing pre-human disasters held at bay by garrisoned orders.'
  },
  {
    id: 'Resurrecting',
    label: 'Resurrecting',
    shortLabel: 'Resurrecting',
    color: '#F59E0B',
    badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-500/35',
    summary: 'Undergoing slow astral, bloodline, or leyline reconstitution following historical destruction.',
    loreRule: 'Resurrection carries grave geopolitical consequences, draining continental leylines and fracturing war treaties.'
  },
  {
    id: 'Deceased',
    label: 'Deceased',
    shortLabel: 'Deceased',
    color: '#EF4444',
    badgeClass: 'bg-red-500/15 text-red-300 border-red-500/35',
    summary: 'Slain in ancient continental wars, First Era betrayals, or sovereign assassinations.',
    loreRule: 'Fallen monarchs and legends persist in historical chronicles, inherited weapons, and succession claims.'
  },
  {
    id: 'Extinct',
    label: 'Extinct',
    shortLabel: 'Extinct',
    color: '#F43F5E',
    badgeClass: 'bg-rose-500/15 text-rose-300 border-rose-500/35',
    summary: 'Entire sovereign dynasty, ancient bloodline, or primordial species lost permanently from the world.',
    loreRule: 'The War of Three Thrones extinguished 138 sovereign lines from the 190 ancient nations down to 52.'
  },
  {
    id: 'Unknown',
    label: 'Unknown',
    shortLabel: 'Unknown',
    color: '#94A3B8',
    badgeClass: 'bg-slate-500/15 text-slate-300 border-slate-500/35',
    summary: 'Whereabouts, survival, or transcendental condition unverified in surviving imperial archives.',
    loreRule: 'Includes historical figures whose fates vanished during the Rune-Punk Revolution or classified eras.'
  },
];

export const EXISTENCE_STATUS_BY_ID = Object.fromEntries(
  EXISTENCE_STATUSES.map((s) => [s.id, s])
);

export function getExistenceStatusMeta(status) {
  return EXISTENCE_STATUS_BY_ID[status] || EXISTENCE_STATUS_BY_ID.Unknown;
}

/**
 * Exhaustive lower/upper boundary test matrix across all 13 classifications (24 boundaries).
 */
export const CANONICAL_BOUNDARY_LEVELS = [
  { level: 0, expected: 'Ordinary Human', expectedMortal: true },
  { level: 1, expected: 'Ordinary Human', expectedMortal: true },
  { level: 2, expected: 'Trained Mortal', expectedMortal: true },
  { level: 20, expected: 'Trained Mortal', expectedMortal: true },
  { level: 21, expected: 'Elite Mortal', expectedMortal: true },
  { level: 40, expected: 'Elite Mortal', expectedMortal: true },
  { level: 41, expected: 'Master Mortal', expectedMortal: true },
  { level: 64, expected: 'Master Mortal', expectedMortal: true },
  { level: 65, expected: 'Sovereign-Class Mortal', expectedMortal: true },
  { level: 89, expected: 'Sovereign-Class Mortal', expectedMortal: true },
  { level: 90, expected: 'Legendary Mortal', expectedMortal: true },
  { level: 99, expected: 'Legendary Mortal', expectedMortal: true },
  { level: 100, expected: 'Mortal Apex', expectedMortal: true },
  { level: 101, expected: 'Emperor-Tier', expectedMortal: false },
  { level: 249, expected: 'Emperor-Tier', expectedMortal: false },
  { level: 250, expected: 'Saint-Tier', expectedMortal: false },
  { level: 449, expected: 'Saint-Tier', expectedMortal: false },
  { level: 450, expected: 'Demigod-Tier', expectedMortal: false },
  { level: 699, expected: 'Demigod-Tier', expectedMortal: false },
  { level: 700, expected: 'God-Tier', expectedMortal: false },
  { level: 899, expected: 'God-Tier', expectedMortal: false },
  { level: 900, expected: 'Primordial-Tier', expectedMortal: false },
  { level: 998, expected: 'Primordial-Tier', expectedMortal: false },
  { level: 999, expected: 'Absolute Apex', expectedMortal: false },
];

export function validateAllBoundaryLevels() {
  const failures = [];
  for (const b of CANONICAL_BOUNDARY_LEVELS) {
    const info = getPowerClassification(b.level);
    if (info.classification !== b.expected) {
      failures.push(`Level ${b.level} classified as "${info.classification}", expected "${b.expected}"`);
    }
    if (info.isMortal !== b.expectedMortal) {
      failures.push(`Level ${b.level} isMortal=${info.isMortal}, expected ${b.expectedMortal}`);
    }
  }

  // Ensure exhaustive contiguous coverage of all integers 0..999 with zero overlaps or gaps
  for (let i = 0; i <= 999; i += 1) {
    const matches = POWER_CLASSIFICATION_THRESHOLDS.filter(
      (tier) => i >= tier.minLevel && i <= tier.maxLevel
    );
    if (matches.length !== 1) {
      failures.push(`Level ${i} matched ${matches.length} tiers (expected exactly 1)`);
      break;
    }
  }

  return {
    valid: failures.length === 0,
    errors: failures,
    testedBoundaries: CANONICAL_BOUNDARY_LEVELS.length,
  };
}
