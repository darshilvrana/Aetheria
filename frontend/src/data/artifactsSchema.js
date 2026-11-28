/**
 * AETHERIA — GRAND RELIQUARY SCHEMA & CANONICAL CLASSIFICATION RULES
 * Aligned strictly with `powerSystem.js` (0–999 combat scaling & Lv 1000 Unwritten Boundary).
 */

export const ARTIFACT_TIERS = [
  {
    id: 'mortal',
    tierNumber: 1,
    name: 'Mortal Artifacts',
    shortName: 'Mortal',
    powerRange: 'Lv 0–100 (Baseline Conventional)',
    minLevel: 0,
    maxLevel: 100,
    minRequiredCount: 100,
    badgeClass: 'bg-slate-500/15 text-slate-300 border-slate-500/35',
    accentColor: '#94A3B8',
    description:
      'Forged steel blades, pikes, composite bows, blackpowder muskets, regimental armor, field kits, siege engines, and non-runic royal heirlooms usable by any mortal.',
  },
  {
    id: 'enhanced-mortal',
    tierNumber: 2,
    name: 'Enhanced Mortal Artifacts',
    shortName: 'Enhanced Mortal',
    powerRange: 'Lv 10–100 (Runic & Alchemical)',
    minLevel: 10,
    maxLevel: 100,
    minRequiredCount: 90,
    badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35',
    accentColor: '#10B981',
    description:
      'Military runepunk rifles, elemental-etched bayonets, optical capacitors, alchemy vials, and steam-assisted ward gear amplifying Trained through Master Mortals.',
  },
  {
    id: 'sovereign',
    tierNumber: 3,
    name: 'Sovereign Artifacts',
    shortName: 'Sovereign',
    powerRange: 'Lv 65–100 (National & Royal Apex)',
    minLevel: 65,
    maxLevel: 100,
    minRequiredCount: 80,
    badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-500/35',
    accentColor: '#F59E0B',
    description:
      'Masterwork armaments, royal scepters, dreadnought batteries, and champion weapons wielded by the 52 Sovereign Kingdom rulers and top mortal contenders.',
  },
  {
    id: 'emperor',
    tierNumber: 4,
    name: 'Emperor-Tier Artifacts',
    shortName: 'Emperor-Tier',
    powerRange: 'Lv 101–249 (Early Transcendent)',
    minLevel: 101,
    maxLevel: 249,
    minRequiredCount: 70,
    badgeClass: 'bg-purple-500/15 text-purple-300 border-purple-500/35',
    accentColor: '#A855F7',
    description:
      'Imperial treasures, ancient dynasty heirlooms, and non-mortal resonance weapons capable of turning continental campaigns and breaching fortified cities.',
  },
  {
    id: 'saint',
    tierNumber: 5,
    name: 'Saint-Tier Artifacts',
    shortName: 'Saint-Tier',
    powerRange: 'Lv 250–449 (Sacred Authority)',
    minLevel: 250,
    maxLevel: 449,
    minRequiredCount: 60,
    badgeClass: 'bg-sky-500/15 text-sky-300 border-sky-500/35',
    accentColor: '#38BDF8',
    description:
      'Sacred cathedral relics, sealed pillar keys, divine-touched war-arms, and spiritual authorities guarding continental seals.',
  },
  {
    id: 'demigod',
    tierNumber: 6,
    name: 'Demigod-Tier Artifacts',
    shortName: 'Demigod-Tier',
    powerRange: 'Lv 450–699 (Sub-Continental)',
    minLevel: 450,
    maxLevel: 699,
    minRequiredCount: 45,
    badgeClass: 'bg-orange-500/15 text-orange-300 border-orange-500/35',
    accentColor: '#F97316',
    description:
      'Transcendental instruments born from ancient world-roots, volcanic titans, dimensional prisms, and First Era immortals.',
  },
  {
    id: 'god',
    tierNumber: 7,
    name: 'God-Tier Artifacts',
    shortName: 'God-Tier',
    powerRange: 'Lv 700–899 (Planetary Law)',
    minLevel: 700,
    maxLevel: 899,
    minRequiredCount: 35,
    badgeClass: 'bg-rose-500/15 text-rose-300 border-rose-500/35',
    accentColor: '#F43F5E',
    description:
      'Celestial looms, mantle anvils, temporal pendulums, and cosmic sovereign instruments capable of reshaping climate, crust, or physical law.',
  },
  {
    id: 'primordial-absolute',
    tierNumber: 8,
    name: 'Primordial / Absolute Artifacts',
    shortName: 'Primordial / Absolute',
    powerRange: 'Lv 900–999 (Pre-Genesis & Unwritten)',
    minLevel: 900,
    maxLevel: 1000,
    minRequiredCount: 20,
    badgeClass: 'bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-500/35',
    accentColor: '#EC4899',
    description:
      'Existence-bound relics predating mortal empires—including Genesis rings, Zero-Horizon locks, and Reality-Writing axioms tied to Aetheria’s creation and unmaking.',
  },
];

export const ARTIFACT_TIER_BY_ID = Object.fromEntries(ARTIFACT_TIERS.map((t) => [t.id, t]));

export const ARTIFACT_CATEGORIES = [
  'Swords and Blades',
  'Spears and Polearms',
  'Bows and Ranged Weapons',
  'Daggers and Assassination Weapons',
  'Shields and Defensive Relics',
  'Armour and Protective Equipment',
  'Magical Staffs and Wands',
  'Rune Weapons',
  'Elemental Weapons',
  'Royal Regalia',
  'Sacred Relics',
  'Soul and Spiritual Artifacts',
  'Dimensional Artifacts',
  'Sealed Weapons',
  'Creation and Destruction Relics',
  'Primordial Artifacts',
];

export const ARTIFACT_STATUSES = [
  'Active',
  'Sealed',
  'Dormant',
  'Damaged',
  'Lost',
  'Destroyed',
  'Awakened',
  'Mythic',
];
