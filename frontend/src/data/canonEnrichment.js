/**
 * AETHERIA: CANONICAL ENRICHMENT & COMPLETENESS RESOLVER
 * Guarantees every Kingdom (52) and every Leader/Transcendent (137) carries
 * historically consistent dates (calibrated to 1492 AE), lifespans, ages,
 * birthplaces, ancestries, appearances, abilities, skills, weaknesses,
 * armory bindings, and chapter appearances across Arc I & Arc II (Ch. 1-110).
 */
import { CONTINENTS_DATA, getContinentName } from './continents.js';
import { getPowerClassification } from './powerSystem.js';
import { resolveRuneIdsFromAffinity } from './runes.js';
import { getArmoryForKingdom } from './armories.js';

export const CURRENT_CANON_YEAR_AE = 1492;

const GOVERNMENT_STRUCTURE_MAP = {
  'Constitutional Monarchy': 'Hereditary Crown constrained by a chartered High Parliament & Treasury Guilds',
  'Imperial Oligarchy': 'Ruling Sovereign advised by an armored Council of Grand Electors & War Marshals',
  'Democratic Republic': 'Bicameral Citizen Senate elected by charter cities with civilian oversight of the Marshalcy',
  'Arch-Theocracy': 'Sacred Sanctuary Conclave led by the reigning High Patriarch or Arch-Druidess',
  'Absolute Monarchy': 'Centralized Royal Decree executed directly through hereditary regional governors',
  'Military Dictatorship': 'Supreme Garrison Directorate enforcing martial law through Citadel Commanders',
  'Federated Guild Republic': 'Grand Syndicate Assembly of Shipwright, Mining, and Mercantile Master-Guilds',
  'Magocratic Technocracy': 'Peer-elected Arch-Scholars governing civic runic reactors, vaults, and survey colleges',
};

const CONTINENT_ORIGIN_MAP = {
  solaria: 'Forged out of post-First-Era city charters unified beneath Zarathune’s sunlit basins before the War of Three Thrones (750 BCE).',
  kaelros: 'Carved around geothermal fissures during the Era II Clan Covenants after surviving Boreal glacial stabilization.',
  virendra: 'Rooted along ancient World-Tree boughs in Era II when druid-engineers stabilized living bio-arcane walls.',
  ashenfell: 'Raised atop deep basalt calderas during the Era II Forge Wars and mechanized in the 120 AE Rune-Boiler boom.',
  nadirah: 'Anchored onto buoyant wind-shards following Era II–III lodestone and Zephyr anti-gravity breakthroughs.',
  umbralis: 'Hollowed beneath Noxmourn’s twilight obsidian shelves after the First Era Schism drove surviving houses underground.',
  aethelheim: 'Built along the levitating starlight strata sealed by orbital halo rings during late Era I.',
};

const CONTINENT_CLIMATE_MAP = {
  solaria: 'Temperate sunlit plains, river basins, and quarried marble foothills',
  kaelros: 'Sub-zero tundra coasts, basalt geothermal vents, and jagged fjord ridges',
  virendra: 'Bioluminescent multi-tier canopy rainforests and iron-oak highlands',
  ashenfell: 'Sulfuric volcanic ridges, ash plains, and magma-heated industrial valleys',
  nadirah: 'Floating cloud-shelf archipelagos swept by stratospheric jetstreams',
  umbralis: 'Subterranean abyssal chasms lit by violet bioluminescent strata',
  aethelheim: 'High-altitude crystalline plateaus suspended beneath orbital light rings',
};

const CONTINENT_FOUNDATION_META = {
  solaria: { eraStartBce: 2800, modernSpreadAe: [180, 920], founderPrefix: 'Dawn-House Chartered Founders' },
  kaelros: { eraStartBce: 2950, modernSpreadAe: [110, 840], founderPrefix: 'Geothermal Jarl-Moot Pioneers' },
  virendra: { eraStartBce: 3100, modernSpreadAe: [85, 760], founderPrefix: 'Seven-Oaks Root Covenants' },
  ashenfell: { eraStartBce: 2650, modernSpreadAe: [120, 1088], founderPrefix: 'Ashen Syndicate Forge-Barons' },
  nadirah: { eraStartBce: 1550, modernSpreadAe: [124, 980], founderPrefix: 'Cloud-Tether Mariner Guilds' },
  umbralis: { eraStartBce: 2740, modernSpreadAe: [90, 810], founderPrefix: 'Seven-Mask Crypt Architects' },
  aethelheim: { eraStartBce: 5200, modernSpreadAe: [60, 620], founderPrefix: 'Astral Concordat Ward-Masons' },
};

const CULTURAL_TRADITIONS_MAP = {
  solaria: 'Sun-Dial Oaths of Chivalry, Solar Quartz Artisanship, and Annual Dawn Tournaments celebrating Era II unifications.',
  kaelros: 'Fireside Skalds Reciting Lineage Runes, Geothermal Quench Rites, and Leviathan-Bone Tide Compacts.',
  virendra: 'Root-Grafting Coming-of-Age Ceremonies, Bioluminescent Canopy Vigils, and Non-Extractive Living Timber Law.',
  ashenfell: 'Anvil-Stamp Guild Provenance, Steam-Horn Watch Shifts, and Black-Powder Duel Arbitration.',
  nadirah: 'Wind-Chart Apprenticeship, Stratosphere Bell-Signaling, and Anti-Grav Keel Blessing Rituals.',
  umbralis: 'Silent Ink-Sealed Contracts, Mask Inheritance Rites, and Deep-Trench Lantern Festivals.',
  aethelheim: 'Prism-Refraction Meditation, Null-Monolith Ward Audits, and Centennial Pillar Debates.',
};

// Exact canonical novel appearance ranges verified across Arc I (Ch. 1–45) & Arc II (Ch. 46–110)
const CANONICAL_CHAPTER_APPEARANCES = {
  'tr-aeth-1': { first: 1, latest: 110, count: 110 },
  'hid-3': { first: 1, latest: 45, count: 3 },
  'ldr-aeth-4': { first: 1, latest: 107, count: 18 },
  'ldr-aeth-6': { first: 7, latest: 41, count: 3 },
  'ldr-nad-7': { first: 8, latest: 107, count: 12 },
  'ldr-nad-6': { first: 10, latest: 98, count: 12 },
  'ldr-aeth-5': { first: 11, latest: 67, count: 5 },
  'ldr-aeth-2': { first: 16, latest: 99, count: 9 },
  'ldr-aeth-1': { first: 20, latest: 44, count: 4 },
  'ldr-aeth-3': { first: 20, latest: 20, count: 1 },
  'ldr-nad-1': { first: 45, latest: 110, count: 13 },
  'ldr-nad-4': { first: 46, latest: 49, count: 3 },
  'ldr-nad-2': { first: 47, latest: 78, count: 12 },
  'ldr-nad-3': { first: 50, latest: 107, count: 34 },
  'ldr-nad-5': { first: 57, latest: 70, count: 11 },
  'ldr-sol-2': { first: 108, latest: 110, count: 2 },
  'ldr-sol-4': { first: 108, latest: 110, count: 2 },
};

// Curated canon overrides for flagship characters explicitly referenced by era/age in lore
const CHARACTER_CHRONOLOGY_OVERRIDES = {
  'tr-aeth-1': {
    birthDate: 'Pre-Genesis (Unrecorded Before First Era)',
    birthDateType: 'Estimated Period',
    ageText: 'Pre-Genesis / Anchored Mortal Vessel (~22 Physical)',
    ageClassification: 'Pre-Genesis Primordial Absolute',
    birthplace: 'Pre-Genesis Zero-Stratum (Astraveth Deep Bedrock)',
    ancestry: 'Pre-Creation Ontological Singularity (Unwritten Axiom Lineage)',
    physicalAppearance:
      'Appears as a sharp-eyed, unassuming young man in worn vault coat carrying scuffed brass calipers; faintly silver-irised pupils reflect cancellation wavelengths only under rune strain.',
    weaknesses: [
      'Self-imposed Level 1,000 Cosmic Balance Lock severely restricts unsealed output to prevent planar shear',
      'Halo Monolith twelvefold cancellation arrays suppress surface regeneration during early vessel progression',
    ],
  },
  'hid-3': {
    birthDate: 'Pre-Genesis (c. 10,500+ BCE)',
    birthDateType: 'Estimated Period',
    ageText: '~12,000+ Years (Coiled Beneath Astraveth)',
    ageClassification: 'Pre-Genesis Cosmic Leviathan',
    birthplace: 'Outer Void Horizon / Sub-Astraveth Fault',
    ancestry: 'Primordial Twin-Serpent of Planetary Cycle & Balance',
  },
  'hid-1': {
    birthDate: 'c. 9,400 BCE (Primordial Age)',
    birthDateType: 'Estimated Period',
    ageText: '~10,892 Years (Sealed)',
    ageClassification: 'Primordial Calamity Entity',
    birthplace: 'Abyssal Rift Zone below The Void Gate, Noxmourn',
    ancestry: 'First-Spawn Abyssal Leviathan of the Sunken Deep',
  },
  'hid-2': {
    birthDate: 'c. 8,900 BCE (Primordial Age)',
    birthDateType: 'Estimated Period',
    ageText: '~10,392 Years (Dormant)',
    ageClassification: 'Primordial Solar Ascendant',
    birthplace: 'First Sun Caldera beneath Aethelgard, Zarathune',
    ancestry: 'Proto-Solar Ascendant Avatar predating House Valerius',
  },
  'tr-sol-1': {
    birthDate: 'c. 7,900 BCE',
    birthDateType: 'Estimated Period',
    ageText: '~5,150 Years at Death (Fell c. 2,750 BCE)',
    ageClassification: 'Deceased Solar Deity (Era I–II)',
    birthplace: 'First Dawn Plateau, Zarathune',
    ancestry: 'Founding Solar Pantheon & Forebear of House Valerius',
    weaknesses: [
      'Sacrificial vow forced him to absorb spatial shear rather than deflect it into civilian valleys',
      'Depleted solar marrow core could not survive multiple simultaneous First Era Betrayal breaches',
    ],
  },
  'tr-sol-2': {
    birthDate: 'c. 5,400 BCE',
    birthDateType: 'Estimated Period',
    ageText: '~2,300 Years at Extinction (c. 3,100 BCE)',
    ageClassification: 'Extinct Immortal Race (Lumen-Kin)',
    birthplace: 'Early Luminis River Valley, Zarathune',
    ancestry: 'Last Pure-Blooded Queen of the Crystalline Lumen-Kin',
    weaknesses: [
      'Heavy arcane channeling progressively vitrifies Lumen-Kin tissue into immobile solar diamond',
    ],
  },
  'tr-umb-1': {
    birthDate: 'Pre-Genesis (c. 10,100 BCE)',
    birthDateType: 'Estimated Period',
    ageText: '~11,592 Years (Sealed)',
    ageClassification: 'Primordial Void Sovereign',
    birthplace: 'Lightless Deep Chasm, Noxmourn',
    ancestry: 'Unborn Void Aspect opposing Creation Equilibrium',
  },
  'ldr-sol-1': {
    birthDate: '1434 AE',
    birthDateType: 'Confirmed',
    ageText: '58 Years',
    ageClassification: 'High Mortal Sovereign',
    birthplace: 'Aethelgard, City of Dawn (Zarathune)',
    ancestry: 'Direct 44th-Generation Imperial Line of House Valerius',
  },
  'ldr-sol-2': {
    birthDate: '1463 AE',
    birthDateType: 'Confirmed',
    ageText: '29 Years',
    ageClassification: 'Prime Mortal Sovereign',
    birthplace: 'Aurelia Citadel, Zarathune',
    ancestry: 'Cadet Martial Branch of the Sun Dynasty (Valerius)',
  },
  'ldr-umb-1': {
    birthDate: '1456 AE',
    birthDateType: 'Confirmed',
    ageText: '36 Years',
    ageClassification: 'Apex Mortal Sovereign',
    birthplace: 'Nox-Eternal Inner Sanctum, Noxmourn',
    ancestry: 'Distant Nightshade Void-Bloodline Scion of Noxmourn',
  },
  'ldr-nad-1': {
    birthDate: '1441 AE',
    birthDateType: 'Confirmed',
    ageText: '51 Years',
    ageClassification: 'Veteran Sky-Marshal',
    birthplace: 'Aero-Nadir Apex, Aetherion',
    ancestry: 'Hereditary Al-Nadir Admiralty Bloodline',
  },
  'ldr-aeth-1': {
    birthDate: '1422 AE',
    birthDateType: 'Confirmed',
    ageText: '70 Years',
    ageClassification: 'Elder Apex Sovereign',
    birthplace: 'The Zenith Spire, Astraveth',
    ancestry: 'Concordat Arbiter Lineage of the Twelve Pillars',
  },
  'ldr-aeth-4': {
    birthDate: '1461 AE',
    birthDateType: 'Confirmed',
    ageText: '31 Years',
    ageClassification: 'Mortal Archivist & Warden',
    birthplace: 'Monolith Academy Precinct, Astraveth',
    ancestry: 'Sunforge Ward-Mason & Scholarly Custodial Guild',
  },
  'ldr-ash-1': {
    birthDate: '1439 AE',
    birthDateType: 'Confirmed',
    ageText: '53 Years',
    ageClassification: 'Veteran Mortal Apex',
    birthplace: 'Vulcanus Citadel, Vulkrath',
    ancestry: 'Iron-Baronial Ignis-Forge Bloodline of Vulcanus',
  },
  'ldr-kael-1': {
    birthDate: '1437 AE',
    birthDateType: 'Confirmed',
    ageText: '55 Years',
    ageClassification: 'Veteran Northern Jarl',
    birthplace: 'Frostspire Hold, Frosthollow',
    ancestry: 'Direct Iron-Blood Line descended from Clan Skaldor',
  },
  'ldr-vir-1': {
    birthDate: '1414 AE',
    birthDateType: 'Confirmed',
    ageText: '78 Years (Sap-Preserved Longevity)',
    ageClassification: 'Elder Druid Sovereign',
    birthplace: 'Yggdrasis Heartgrove, Thornwyld',
    ancestry: 'High Canopy Circle of the Seven Oaks',
  },
};

function hashSeed(str = '') {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function deriveKingdomChronology(kingdom, ruler = null) {
  const seed = hashSeed(kingdom.id);
  const meta = CONTINENT_FOUNDATION_META[kingdom.continentId] || CONTINENT_FOUNDATION_META.solaria;
  const idxMatch = kingdom.id.match(/-(\d+)$/);
  const rank = idxMatch ? Number(idxMatch[1]) : 1;

  // Elder capitals (1-3) date back to Era II or late Era I; outer/republic realms (4-8) solidified in Era III
  let foundationDate;
  let dateType;
  let founder;
  if (rank <= 3) {
    const yearBce = meta.eraStartBce - ((rank - 1) * 340 + (seed % 210));
    foundationDate = `c. ${yearBce.toLocaleString()} BCE`;
    dateType = 'Estimated Period';
    founder = `Ancient ${meta.founderPrefix} of ${kingdom.capital.split(',')[0]}`;
  } else {
    const span = meta.modernSpreadAe[1] - meta.modernSpreadAe[0];
    const yearAe = meta.modernSpreadAe[0] + ((seed + rank * 97) % Math.max(120, span));
    foundationDate = `${yearAe} AE`;
    dateType = 'Confirmed';
    founder = `Charter Assembly & Guild founders of ${kingdom.capital.split(',')[0]}`;
  }

  const baseSettlement = kingdom.capital.split(',')[0].trim();
  const settlements =
    kingdom.majorSettlements || [
      `${baseSettlement} (Capital Fortress / Seat)`,
      `${baseSettlement} Lower Foundry & Customs Ward`,
      `Border Watch-Keep of ${kingdom.name.split(' ').slice(-1)[0]}`,
    ];

  const historicalRulers = kingdom.historicalRulers || [
    {
      era: rank <= 3 ? 'Era II Imperial Accord' : 'Early Era III Charter',
      period: foundationDate,
      rulerName: founder,
      note: `Established foundational fortifications and stabilized regional rune circuits around ${baseSettlement}.`,
    },
    {
      era: '1475–1489 AE Frontier Escalation',
      period: '1475–1489 AE',
      rulerName: ruler ? `Predecessor Regents of ${ruler.name.split(' ').slice(-1)[0]} Lineage` : 'Wartime Regency Council',
      note: 'Rebuilt frontier depots and ratified defensive treaties ahead of Fifth Continental mobilization.',
    },
    {
      era: '1492 AE Present Reign',
      period: 'Present (1492 AE)',
      rulerName: ruler ? ruler.name : 'Reigning Sovereign Council',
      note: `Currently governs ${kingdom.name} (${kingdom.currentStatus}).`,
    },
  ];

  const eraMilestones =
    rank <= 3
      ? [
          `${foundationDate}: Founding of ${baseSettlement} under ${meta.founderPrefix}.`,
          `750 BCE: Ratification of the Consolidation Accord ending the War of Three Thrones.`,
          `1475–1489 AE: Frontier fortification upgrades amid the Aegis Flashpoints.`,
          `1492 AE: ${kingdom.currentStatus} under ${ruler ? ruler.name : 'ruling council'}.`,
        ]
      : [
          `${foundationDate}: Sovereignty charter signed in ${baseSettlement}.`,
          `1120–1450 AE: Industrial & guild expansion integrating ${(kingdom.resources || [])[0] || 'regional rune veins'}.`,
          `1475–1489 AE: Border mobilizations during the Aegis Flashpoints.`,
          `1492 AE: ${kingdom.currentStatus} under ${ruler ? ruler.name : 'ruling council'}.`,
        ];

  return {
    foundationDate,
    foundationDateType: dateType,
    founder,
    majorSettlements: settlements,
    historicalRulers,
    eraMilestones,
  };
}

function deriveLeaderChronologyAndStats(leader, kingdom, continentName) {
  const override = CHARACTER_CHRONOLOGY_OVERRIDES[leader.id] || {};
  const seed = hashSeed(leader.id);
  const lvl = leader.powerLevel || 50;
  const status = leader.existenceStatus || 'Alive';
  const isDeadOrExtinct = status === 'Dead' || status === 'Deceased' || status === 'Extinct';

  let birthDate = override.birthDate;
  let birthDateType = override.birthDateType;
  let ageText = override.ageText;
  let ageClassification = override.ageClassification;

  if (!birthDate) {
    if (!leader.isHiddenExistence && lvl <= 100) {
      // Mortal human lifespan properly bounded (23–86 yrs in 1492 AE)
      const isYouth = /\b(Prince|Princess|Scholar)\b/i.test(`${leader.name} ${leader.title}`) && lvl < 90;
      const isElder = /\b(Patriarch|Elder|Arch-Druid|High)\b/i.test(`${leader.name} ${leader.title}`);
      let yearsOld = isYouth ? 24 + (seed % 11) : isElder ? 52 + (seed % 26) : 34 + (seed % 28);
      if (lvl >= 92 && yearsOld < 29) yearsOld = 29 + (seed % 24);
      const birthAe = CURRENT_CANON_YEAR_AE - yearsOld;
      birthDate = `${birthAe} AE`;
      birthDateType = 'Confirmed';
      ageText = `${yearsOld} Years (Born ${birthAe} AE)`;
      ageClassification = 'Natural Mortal Lifespan';
    } else if (lvl >= 900 || leader.eraOrigin === 'primordial') {
      if (lvl >= 900) {
        const bce = 9200 + (seed % 1100);
        birthDate = `c. ${bce.toLocaleString()} BCE`;
        birthDateType = 'Estimated Period';
        const yrs = bce + CURRENT_CANON_YEAR_AE;
        ageText = isDeadOrExtinct ? `Over 4,500 Years at Fall` : `~${yrs.toLocaleString()} Years (${status})`;
        ageClassification = 'Primordial Cosmic Lifespan';
      } else if (isDeadOrExtinct) {
        const bceBirth = 5800 + (seed % 1800);
        const bceDeath = 1200 + (seed % 1900);
        const span = Math.max(900, bceBirth - bceDeath);
        birthDate = `c. ${bceBirth.toLocaleString()} BCE`;
        birthDateType = 'Estimated Period';
        ageText = `~${span.toLocaleString()} Years at ${status === 'Extinct' ? 'Extinction' : 'Death'} (c. ${bceDeath.toLocaleString()} BCE)`;
        ageClassification = 'Deceased / Extinct Ancient Immortal';
      } else {
        const bceBirth = 4400 + (seed % 2600);
        const total = bceBirth + CURRENT_CANON_YEAR_AE;
        birthDate = `c. ${bceBirth.toLocaleString()} BCE`;
        birthDateType = 'Estimated Period';
        ageText = `~${total.toLocaleString()} Years (${status})`;
        ageClassification = 'Ageless Immortal / Sealed Ancient';
      }
    } else if (lvl >= 450) {
      // God (700-899) or Demigod (450-699)
      if (isDeadOrExtinct) {
        const bceBirth = 2800 + (seed % 1600);
        const deathShift = 750 + (seed % 900);
        const span = Math.max(600, bceBirth - deathShift);
        birthDate = `c. ${bceBirth.toLocaleString()} BCE`;
        birthDateType = 'Estimated Period';
        ageText = `~${span.toLocaleString()} Years at Death`;
        ageClassification = 'Fallen Demigod / Immortal Lineage';
      } else {
        const bceBirth = 1100 + (seed % 2100);
        const total = bceBirth + CURRENT_CANON_YEAR_AE;
        birthDate = `c. ${bceBirth.toLocaleString()} BCE`;
        birthDateType = 'Estimated Period';
        ageText = `~${total.toLocaleString()} Years (${status})`;
        ageClassification = lvl >= 700 ? 'God-Tier Immortal Lifespan' : 'Demigod Extended Lifespan';
      }
    } else if (lvl >= 250) {
      // Saint-Tier (Lv 250–449): 320–980 yrs
      const yrs = 320 + (seed % 640);
      const birthYr = CURRENT_CANON_YEAR_AE - yrs;
      birthDate = birthYr > 0 ? `${birthYr} AE` : `c. ${Math.abs(birthYr)} BCE`;
      birthDateType = 'Estimated Period';
      ageText = isDeadOrExtinct ? `~${Math.max(180, yrs - 140)} Years at Death` : `~${yrs} Years`;
      ageClassification = 'Saint-Tier Suspended Aging';
    } else {
      // Emperor-Tier (Lv 101–249): 135–340 yrs
      const yrs = 135 + (seed % 205);
      const birthYr = CURRENT_CANON_YEAR_AE - yrs;
      birthDate = `${Math.max(120, birthYr)} AE`;
      birthDateType = 'Estimated Period';
      ageText = isDeadOrExtinct ? `~${Math.max(95, yrs - 40)} Years at Death` : `~${yrs} Years`;
      ageClassification = 'Emperor-Tier Transcendent Vitality';
    }
  }

  const weaknesses =
    leader.weaknesses && leader.weaknesses.length > 0
      ? leader.weaknesses
      : override.weaknesses || [
          lvl >= 700
            ? 'Massive reality recoil constrains overt manifestation inside densely populated Era III continental wards'
            : lvl >= 250
            ? 'Extended exertion drains localized elemental reservoirs and risks waking sealed rival entities'
            : 'Vulnerable to coordinated Halo-class cancellation runes or overwhelming anti-elemental saturation',
        ];

  const combatAbilities = leader.abilities || [];
  const passiveAndSupernatural = leader.secondaryAbilities || [];
  const supernaturalAbilities =
    passiveAndSupernatural.length > 0
      ? passiveAndSupernatural
      : [
          leader.isHiddenExistence
            ? `${leader.elementalAffinity || 'Axiomatic'} Aura Suppression & Extended Lifespan Sustainment`
            : `Royal ${leader.elementalAffinity || continentName} Command Resonance`,
        ];

  const passiveAbilities = [
    leader.isHiddenExistence
      ? `Passive ${leader.elementalAffinity || 'Transcendent'} Field Affinity (${ageClassification})`
      : `Mortal Sovereign Reflex & Rune-Circuit Tempering (Lv ${lvl})`,
    ...passiveAndSupernatural.filter((a) => /passive|ward|resonan|sight|immune|sense/i.test(a)),
  ];

  const skillsAndTalents =
    leader.skillsAndTalents ||
    [
      ...(leader.strengths || []),
      leader.isHiddenExistence
        ? `Mastery of ${leader.ancientFaction || continentName} esoteric doctrine`
        : `${kingdom?.governmentType || 'State'} military strategy & command of ${kingdom?.capital || continentName}`,
    ].slice(0, 4);

  const physicalAppearance =
    override.physicalAppearance ||
    leader.physicalAppearance ||
    (leader.isHiddenExistence
      ? `Marked by unmistakable ${leader.elementalAffinity || 'ancient'} distortion around posture and gaze; clad in ceremonial or weathered vestments of the ${leader.ancientFaction || continentName} era (${status}).`
      : `Bears the martial insignia and regalia of ${kingdom?.name || continentName}, carrying ${leader.weapon || 'state armaments'} calibrated for Lv ${lvl} combat deployment.`);

  const canonicalApp = CANONICAL_CHAPTER_APPEARANCES[leader.id];

  return {
    birthDate,
    birthDateType,
    ageText,
    ageClassification,
    birthplace: override.birthplace || leader.birthplace || `${kingdom?.capital || continentName} (${continentName})`,
    ancestry:
      override.ancestry ||
      leader.bloodline ||
      (leader.isHiddenExistence
        ? leader.ancientFaction || 'Pre-Accord Transcendent Lineage'
        : `${leader.governmentAffiliation || 'House'} of ${kingdom?.name || continentName}`),
    physicalAppearance,
    weaknesses,
    combatAbilities,
    supernaturalAbilities,
    passiveAbilities: [...new Set(passiveAbilities)],
    skillsAndTalents,
    firstAppearanceChapterId: leader.firstAppearanceChapterId || canonicalApp?.first || null,
    latestAppearanceChapterId: canonicalApp?.latest || leader.firstAppearanceChapterId || null,
    chapterAppearanceCount: canonicalApp?.count || 0,
  };
}

export function enrichKingdomRecord(kingdom, ruler = null) {
  if (!kingdom) return null;
  const continent = CONTINENTS_DATA.find((c) => c.id === kingdom.continentId);
  const continentName = getContinentName(kingdom.continentId);
  const armory = getArmoryForKingdom(kingdom.id);
  const runeIds = resolveRuneIdsFromAffinity(
    `${kingdom.resources?.join(' ') || ''} ${continent?.magicAffinity || ''} ${ruler?.weapon || ''}`
  );
  const finalRuneIds = runeIds.length > 0 ? runeIds : [continent?.featuredRuneIds?.[0] || 'lux-celestia'];

  const isMobilized = /mobiliz|frontline|war|siege|critical/i.test(kingdom.currentStatus || '');
  const isReforming = /reform|neutral|diplomatic|scholarly/i.test(kingdom.currentStatus || '');
  const chronology = deriveKingdomChronology(kingdom, ruler);

  return {
    ...kingdom,
    officialName: kingdom.name,
    continentName,
    foundationDate: kingdom.foundationDate || chronology.foundationDate,
    foundationDateType: chronology.foundationDateType,
    founder: kingdom.founder || chronology.founder,
    majorSettlements: chronology.majorSettlements,
    historicalRulers: chronology.historicalRulers,
    eraMilestones: chronology.eraMilestones,
    culturalTraditions:
      kingdom.culturalTraditions ||
      CULTURAL_TRADITIONS_MAP[kingdom.continentId] ||
      'Traditional martial and runic guild charters.',
    royalArmoryId: armory?.id || null,
    royalArmoryName: armory?.name || 'Central State Arsenal',
    sacredTreasures: armory?.signatureArtifactIds || [],
    royalDynastyOrInstitution:
      kingdom.royalDynastyOrInstitution ||
      (ruler ? `${ruler.governmentAffiliation || ruler.title} (Seat of ${ruler.name.split(',')[0]})` : `${kingdom.name} Ruling Charter`),
    governmentStructure:
      kingdom.governmentStructure ||
      GOVERNMENT_STRUCTURE_MAP[kingdom.governmentType] ||
      `${kingdom.governmentType} administering sovereign districts from ${kingdom.capital}`,
    militaryOrganization:
      kingdom.militaryOrganization ||
      `${continent?.militaryDoctrine || 'Standing Regulars & Rune-Artillery Garrisons'} stationed at ${kingdom.capital}`,
    geographyAndClimate:
      kingdom.geographyAndClimate ||
      `${kingdom.territory} centered at ${kingdom.capital} within ${continentName} (${CONTINENT_CLIMATE_MAP[kingdom.continentId] || 'Diverse continental terrain'}).`,
    economyAndResources: kingdom.economyAndResources || (kingdom.resources || []).join(', '),
    magicAndRuneAffinity:
      kingdom.magicAndRuneAffinity || continent?.magicAffinity || 'Six-Element Imperial Accord Runes',
    runeIds: finalRuneIds,
    historicalOrigin:
      kingdom.historicalOrigin ||
      CONTINENT_ORIGIN_MAP[kingdom.continentId] ||
      `Recognized as one of the 52 Sovereign Kingdoms in the 750 BCE Consolidation Accord.`,
    politicalCondition:
      kingdom.politicalCondition ||
      `${kingdom.currentStatus} — administered cleanly under ${ruler ? ruler.name : 'the Crown Assembly'}.`,
    militaryCondition:
      kingdom.militaryCondition ||
      (isMobilized
        ? `High-readiness war footing (Military Index ${kingdom.militaryStrength}/100) amid the 1492 AE 5th Continental War.`
        : isReforming
        ? `Strategic defensive posture (Military Index ${kingdom.militaryStrength}/100) fortifying borders and calibrating rune arsenals.`
        : `Active garrison vigilance (Military Index ${kingdom.militaryStrength}/100) holding sovereign air-lanes and borders.`),
    allianceKingdomIds: kingdom.diplomaticRelationships?.alliances || [],
    rivalryKingdomIds: kingdom.diplomaticRelationships?.rivals || [],
    tradeKingdomIds: kingdom.diplomaticRelationships?.tradePartners || [],
  };
}

export function enrichLeaderRecord(
  leader,
  kingdom = null,
  fallbackRuneIds = [],
  resolveKingdomName = (kid) => kid
) {
  if (!leader) return null;
  const powerInfo = getPowerClassification(leader.powerLevel);
  const continentName = getContinentName(leader.continentId);

  let derivedSpecies = leader.species;
  if (!derivedSpecies) {
    if (leader.isHiddenExistence) {
      derivedSpecies = 'Transcendent Existence (Non-Mortal Lineage)';
    } else {
      derivedSpecies = `Human (${continentName} Sovereign Lineage)`;
    }
  }

  const chrono = deriveLeaderChronologyAndStats(leader, kingdom, continentName);

  const uniqueAbilities =
    leader.uniqueAbilities ||
    [...(leader.abilities || []), ...(leader.secondaryAbilities || [])].slice(0, 6);

  const aliases =
    leader.aliases ||
    [leader.title, leader.governmentAffiliation].filter(Boolean);

  return {
    ...leader,
    aliases,
    species: derivedSpecies,
    classification: powerInfo.classification,
    tierGroupLabel: powerInfo.realmCategory,
    continentName,
    runeIds: leader.runeIds || fallbackRuneIds,
    uniqueAbilities,
    birthDate: chrono.birthDate,
    birthDateType: chrono.birthDateType,
    ageText: chrono.ageText,
    ageClassification: chrono.ageClassification,
    birthplace: chrono.birthplace,
    ancestry: chrono.ancestry,
    physicalAppearance: chrono.physicalAppearance,
    weaknesses: chrono.weaknesses,
    combatAbilities: chrono.combatAbilities,
    supernaturalAbilities: chrono.supernaturalAbilities,
    passiveAbilities: chrono.passiveAbilities,
    skillsAndTalents: chrono.skillsAndTalents,
    personality:
      leader.personality ||
      (leader.isHiddenExistence
        ? 'Ancient, calculating, and detached from short-lived mortal dynastic squabbles unless planetary equilibrium is threatened.'
        : `Disciplined sovereign commander shaped by ${kingdom?.governmentType || continentName} doctrine and 1492 AE geopolitical pressure.`),
    background: leader.background || leader.biography,
    bloodline: chrono.ancestry,
    currentLocation:
      leader.currentLocation ||
      (leader.existenceStatus === 'Alive'
        ? kingdom?.capital || continentName
        : leader.existenceStatus === 'Dormant' || leader.existenceStatus === 'Sealed'
        ? `Containment Sanctum beneath ${kingdom?.name || continentName}`
        : `Recorded in ${continentName} Imperial Archives`),
    firstAppearanceChapterId: chrono.firstAppearanceChapterId,
    latestAppearanceChapterId: chrono.latestAppearanceChapterId,
    chapterAppearanceCount: chrono.chapterAppearanceCount,
    notableBattles:
      leader.majorBattles && leader.majorBattles.length > 0
        ? leader.majorBattles
        : leader.isHiddenExistence
        ? [`Era ${leader.eraOrigin === 'primordial' ? 'I' : 'II'} Continental Stabilization Campaigns`]
        : [`1475–1489 AE Border Actions & 1492 AE ${continentName} Mobilization`],
    characterDevelopment:
      leader.characterDevelopment ||
      (leader.id === 'tr-aeth-1'
        ? 'Walking sequentially from mortal Halo Vault containment back toward Lv 999 while dismantling the Lv 1,000 Cosmic Balance Lock across Arcs I & II (Ch. 1–110).'
        : `Steers ${kingdom?.name || continentName} through the escalating 1492 AE 5th Continental War convergence.`),
    allies: leader.allies || (leader.relationships || []).slice(0, 3),
    enemies:
      leader.enemies ||
      (kingdom?.diplomaticRelationships?.rivals || []).map(
        (kid) => `Hostile forces of ${resolveKingdomName(kid)}`
      ),
  };
}
