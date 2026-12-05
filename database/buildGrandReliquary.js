import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { KINGDOMS_DATA, LEADERS_DATA, EMPIRES_DATA } from '../frontend/src/data/worldData.js';
import { CONTINENTS_DATA, getContinentName } from '../frontend/src/data/continents.js';
import { RUNES_DATA, resolveRuneIdsFromAffinity } from '../frontend/src/data/runes.js';
import { WARS_DATA } from '../frontend/src/data/wars.js';
import { ARTIFACT_TIERS, ARTIFACT_TIER_BY_ID, ARTIFACT_CATEGORIES } from '../frontend/src/data/artifactsSchema.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');

function slugify(str) {
  return String(str)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 72);
}

const CONTINENT_META = {
  solaria: {
    metal: 'Sun-Tempered Auric Steel & Solar Quartz',
    workshop: 'Aethelgard Royal Armory & Veritas Charter Foundries',
    warIds: ['war-three-thrones', 'war-5th-continental'],
    defaultRune: 'lux-celestia',
    flavorMaterials: ['Gilded Auric Bronze', 'Solar Quartz Inlay', 'Sun-Bleached Ironwood', 'White Marble Brass'],
  },
  kaelros: {
    metal: 'Sub-Zero Frost-Iron & Leviathan Bone',
    workshop: 'Frostspire Geothermal Anvils & Glacius Shipyards',
    warIds: ['war-three-thrones', 'war-5th-continental'],
    defaultRune: 'cryo-frostfang',
    flavorMaterials: ['Deep-Vein Frost-Iron', 'Geothermal Basalt Steel', 'Scrimshaw Leviathan Ivory', 'Quenched Glacier Alloy'],
  },
  virendra: {
    metal: 'Living Iron-Oak & Mineralized Amber',
    workshop: 'Yggdrasis Root-Spires & Synthesis Conservatory',
    warIds: ['war-primordial-elemental', 'war-5th-continental'],
    defaultRune: 'terra-monolith',
    flavorMaterials: ['Symbiotic Iron-Oak', 'Bioluminescent Resin', 'Mineralized Vine-Steel', 'Petrified Heartwood'],
  },
  ashenfell: {
    metal: 'Vulcanite Damascus & Tempered Obsidian Slag',
    workshop: 'Vulcanus Blast Citadels & Emberfall Works',
    warIds: ['war-aegis-flashpoints', 'war-5th-continental'],
    defaultRune: 'ignis-prime',
    flavorMaterials: ['Vulcanite Cast Steel', 'Obsidian-Tempered Iron', 'Smokeless Copper Brass', 'Caldera Slag-Bronze'],
  },
  nadirah: {
    metal: 'Spin-Spun Wind-Alloy & Hollow Brass',
    workshop: 'Aero-Nadir Dockyards & Hover-Spire Machinists',
    warIds: ['war-5th-continental', 'war-ascension-convergence'],
    defaultRune: 'zephyr-tempest',
    flavorMaterials: ['Hollow Titanium-Brass', 'Storm-Glass Crystal', 'Stratospheric Aluminum-Bronze', 'Wyrm-Scale Composite'],
  },
  umbralis: {
    metal: 'Void-Tempered Basalt & Cold Shadow-Silver',
    workshop: 'Nox-Eternal Crypt Forges & Eclipse Trench Syndicates',
    warIds: ['war-first-era-schism', 'war-aegis-flashpoints', 'war-5th-continental'],
    defaultRune: 'umbra-abyss',
    flavorMaterials: ['Abyssal Void-Ore', 'Quenched Dusk-Silver', 'Mute-Matte Slate Alloy', 'Subterranean Onyx'],
  },
  aethelheim: {
    metal: 'Starlight Bronze & Monolithic Null-Quartz',
    workshop: 'Zenith Celestial Forges & Halo Monolith Workshops',
    warIds: ['war-first-era-schism', 'war-ascension-convergence'],
    defaultRune: 'lux-celestia',
    flavorMaterials: ['Star-Iron Bronze', 'Translucent Null-Quartz', 'Refractive Prism Glass', 'High-Altitude White Electrum'],
  },
};

const ERA_PERIOD_LABELS = {
  primordial: 'Era I — The Primordial Age (c. 10,000 – 4,000 BCE)',
  empire: 'Era II — The Age of High Empires (c. 4,000 – 500 BCE)',
  rune: 'Era III — The Rune-Punk Revolution (500 BCE – 1492 AE)',
  prophecy: 'Era IV — Horizon of the Coming Convergence (Post-1492 AE Forecast)',
};

function inferCategories(name, extra = [], tierId = 'mortal') {
  const s = `${name} ${extra.join(' ')}`.toLowerCase();
  const cats = new Set();
  if (/sword|blade|sabre|saber|rapier|katana|cutlass|greatsword|claymore|scimitar|cleaver|edge/.test(s)) cats.add('Swords and Blades');
  if (/spear|halberd|lance|pike|glaive|harpoon|trident|polearm/.test(s)) cats.add('Spears and Polearms');
  if (/bow|rifle|carbine|cannon|mortar|revolver|pistol|musket|railgun|crossbow|slinger/.test(s)) cats.add('Bows and Ranged Weapons');
  if (/dagger|stiletto|knife|dirk|Ice-Pick|Needles|scalpel|kris/i.test(s)) cats.add('Daggers and Assassination Weapons');
  if (/shield|aegis|buckler|bulwark|mantle|barrier|ward/.test(s)) cats.add('Shields and Defensive Relics');
  if (/armor|armour|cuirass|plate|cloak|mail|helmet|gauntlet|exo-frame|boots|brigandine/.test(s)) cats.add('Armour and Protective Equipment');
  if (/staff|wand|rod|scepter|crosier|cane|chime-rod/.test(s)) cats.add('Magical Staffs and Wands');
  if (/rune|circuit|caliper|prong|coil|Arc-Lock|manifold|shunt|beacon/i.test(s)) cats.add('Rune Weapons');
  if (/ignis|cryo|zephyr|terra|lux|umbra|Flame|Frost|Storm|Solar|Shadow|Magma|Bio/i.test(s)) cats.add('Elemental Weapons');
  if (/crown|scepter|signet|seal|regalia|banner|throne|charter|key|ledger/i.test(s)) cats.add('Royal Regalia');
  if (/sacred|saint|tablet|chalice|reliquary|litany|sanctum|halo|altar|urn|bell/i.test(s)) cats.add('Sacred Relics');
  if (/soul|spirit|Archive|Consciousness|Anchor|Memory|Ghost|Mirror|Oracle|Veil/i.test(s)) cats.add('Soul and Spiritual Artifacts');
  if (/dimensional|rift|prism|horizon|pendulum|gravity|void|astral|loom|space/i.test(s)) cats.add('Dimensional Artifacts');
  if (/sealed|Chain|Restraint|Lock|Vault|Shackle|Null-Quartz/i.test(s)) cats.add('Sealed Weapons');
  if (/creation|destruction|unmaking|anvil|genesis|cataclysm|collapse/i.test(s)) cats.add('Creation and Destruction Relics');
  if (tierId === 'primordial-absolute' || /primordial|pre-genesis|ouroboros|unwritten|zero-tablet/i.test(s)) cats.add('Primordial Artifacts');

  if (cats.size === 0) {
    cats.add(tierId === 'mortal' ? 'Swords and Blades' : 'Rune Weapons');
  }
  return [...cats];
}

function pickTierForLevel(level, isRuneOrMagic = true) {
  if (level >= 900) return 'primordial-absolute';
  if (level >= 700) return 'god';
  if (level >= 450) return 'demigod';
  if (level >= 250) return 'saint';
  if (level >= 101) return 'emperor';
  if (level >= 65) return 'sovereign';
  return isRuneOrMagic ? 'enhanced-mortal' : 'mortal';
}

const seed = JSON.parse(fs.readFileSync(path.join(__dirname, 'seeds', 'volume_one_seed.json'), 'utf8'));
const kingdomById = new Map(KINGDOMS_DATA.map((k) => [k.id, k]));
const leaderById = new Map(LEADERS_DATA.map((l) => [l.id, l]));
const usedNames = new Set();
const allArtifacts = [];

function registerArtifact(spec) {
  let uniqueName = spec.name.trim();
  if (usedNames.has(uniqueName.toLowerCase())) {
    return null;
  }
  usedNames.add(uniqueName.toLowerCase());

  const tierObj = ARTIFACT_TIER_BY_ID[spec.tierId];
  const powerLevel = Math.max(tierObj.minLevel, Math.min(tierObj.maxLevel, spec.powerLevel ?? tierObj.minLevel));
  const continents = [...new Set((spec.associatedContinentIds || []).filter(Boolean))];
  const primaryCont = continents[0] || 'aethelheim';
  const cMeta = CONTINENT_META[primaryCont] || CONTINENT_META.aethelheim;
  const runeIds =
    spec.runeIds && spec.runeIds.length > 0
      ? spec.runeIds
      : spec.tierId === 'mortal'
      ? []
      : [cMeta.defaultRune];
  const categories = spec.categories?.length
    ? spec.categories
    : inferCategories(uniqueName, [spec.alternateName || '', spec.appearance || '', spec.elementalAffinity || ''], spec.tierId);

  const eraId = spec.creationEraId || 'rune';
  const chapterIds = [...new Set((spec.chapterIds || []).filter((n) => Number.isInteger(n)))].sort((a, b) => a - b);
  const firstAppearanceChapterId = spec.firstAppearanceChapterId || chapterIds[0] || null;

  const entry = {
    id: spec.id,
    slug: slugify(spec.slug || `${spec.id}-${uniqueName}`),
    name: uniqueName,
    alternateName: spec.alternateName || `${getContinentName(primaryCont)} ${tierObj.shortName} Instrument`,
    tierId: spec.tierId,
    tierNumber: tierObj.tierNumber,
    classification: tierObj.name,
    powerLevel,
    powerRange: tierObj.powerRange,
    typeCategory: categories[0],
    categories,
    appearance: spec.appearance,
    materialComposition: spec.materialComposition || cMeta.metal,
    creator: spec.creator || cMeta.workshop,
    origin: spec.origin || `${getContinentName(primaryCont)} (${spec.associatedKingdomIds?.[0] ? kingdomById.get(spec.associatedKingdomIds[0])?.name : 'Continental Archive'})`,
    creationEraId: eraId,
    historicalPeriod: spec.historicalPeriod || ERA_PERIOD_LABELS[eraId] || ERA_PERIOD_LABELS.rune,
    originalOwnerId: spec.originalOwnerId || null,
    originalOwnerName: spec.originalOwnerName || spec.creator || 'Original Charter Holders',
    currentOwnerId: spec.currentOwnerId || null,
    currentOwnerName: spec.currentOwnerName || 'Royal & Institutional Registry',
    currentLocation: spec.currentLocation || `${getContinentName(primaryCont)} Armory`,
    ownershipHistory: spec.ownershipHistory || [
      {
        period: spec.historicalPeriod || ERA_PERIOD_LABELS[eraId],
        holder: spec.originalOwnerName || spec.creator || 'Founding Forgemasters',
        note: 'Forged and inscribed into continental inventory.',
      },
      {
        period: '1492 AE (Present)',
        holder: spec.currentOwnerName || 'Current Registry',
        note: spec.statusNote || 'Active and tracked in canonical Aetheria ledger.',
      },
    ],
    specialAbilities: spec.specialAbilities,
    combatCapabilities: spec.combatCapabilities,
    runeIds,
    elementalAffinity:
      spec.elementalAffinity ||
      (runeIds.length > 0
        ? runeIds.map((id) => RUNES_DATA.find((r) => r.id === id)?.name || id).join(' / ')
        : 'None (Pure Physical / Mechanical Engineering)'),
    activationRequirements: spec.activationRequirements,
    limitationsAndWeaknesses: spec.limitationsAndWeaknesses,
    energyConsumption: spec.energyConsumption,
    historicalSignificance: spec.historicalSignificance,
    associatedKingdomIds: [...new Set((spec.associatedKingdomIds || []).filter((kid) => kingdomById.has(kid)))],
    associatedContinentIds: continents.length > 0 ? continents : [primaryCont],
    importantBattleIds: [...new Set((spec.importantBattleIds || cMeta.warIds).filter((wid) => {
      if (!wid) return false;
      const ord = { primordial: 1, empire: 2, rune: 3, ascension: 4 };
      const wEra = wid === 'war-primordial-elemental' ? 'primordial' : (wid === 'war-first-era-schism' || wid === 'war-three-thrones') ? 'empire' : 'rune';
      return ord[wEra] >= (ord[eraId] || 3);
    }))],
    conditionStatus: spec.conditionStatus || 'Active',
    firstAppearanceChapterId,
    chapterIds,
    chapterAppearances: spec.chapterAppearances || chapterIds.map((cid) => ({
      chapterId: cid,
      eventType: cid === firstAppearanceChapterId ? 'First Appearance' : 'Recurring Presence',
      summary: `Appears canonically during Chapter ${cid} inside Volume One: The Unwritten Absolute.`,
    })),
    relatedCharacterIds: [...new Set((spec.relatedCharacterIds || []).filter((id) => leaderById.has(id)))],
    relatedEventIds: spec.relatedEventIds || (eraId === 'primordial' ? ['era1-mortal-rune-spark'] : eraId === 'empire' ? ['era2-war-of-three-thrones'] : ['era3-present-1492ae']),
  };

  allArtifacts.push(entry);
  return entry;
}

// =========================================================================
// 1. BESPOKE CHAPTER 1-45 ARTIFACTS (24 ITEMS WITH EXPLICIT CROSS-LINKS)
// =========================================================================
const CHAPTER_RELICS = [
  {
    id: 'art-prim-ch1-zero-tablet',
    name: 'The Subterranean Zero-Tablet of Halo',
    alternateName: 'First-Cycle Balance Slate (Nine-Nine-Nine Fracture Inscription)',
    tierId: 'primordial-absolute',
    powerLevel: 995,
    categories: ['Primordial Artifacts', 'Sacred Relics', 'Creation and Destruction Relics'],
    appearance: 'A four-foot bevel-cut slab of matte black non-reflective stone engraved along its underside with shifting iridescent hairline scripts predating Era I script families.',
    materialComposition: 'Compressed Pre-Genesis Null-Slate infused with resonant Lux-Umbra lattice fractures',
    creator: 'Pre-Genesis Horizon Architects (Unknown Ancient Hand)',
    origin: 'Deep Subterranean Quarry Vault Three beneath Halo Monolithic Commonwealth (Astraveth)',
    creationEraId: 'primordial',
    originalOwnerName: 'Pre-Genesis Subterranean Archive',
    currentOwnerId: 'ldr-aeth-4',
    currentOwnerName: 'High Scholar Aurelia Sunforge (Quarantined Custody)',
    currentLocation: 'Halo Monolithic Commonwealth — Quarry Vault Three / Tribunal Vault',
    specialAbilities: [
      'Encodes the Pre-Genesis Meridian Tuning Ratio and Counter-Script Counterweight geometry',
      'Resonates silently whenever an Absolute Level 999 -> 1000 boundary transgression occurs',
      'Nullifies uncalibrated modern Ignis-Primer detonation fuses within twelve paces',
    ],
    combatCapabilities: 'Non-offensive cosmic keystone; passively dampens low-tier combustion primers and destabilizes ungrounded runes.',
    runeIds: ['lux-celestia', 'umbra-abyss'],
    elementalAffinity: 'All Six Elements (Pre-Genesis Harmonic Ratio)',
    activationRequirements: 'Structural Resonance Sight or original Pre-Genesis meridian mathematics.',
    limitationsAndWeaknesses: 'Physically heavy slate; chipped corners degrade localized acoustic resonance if jarred by seismic blasting.',
    energyConsumption: 'Zero external shards; draws sub-perceptible ambient planar balance.',
    historicalSignificance: 'Confirmed in Chapter 1 and Chapter 3 as physical proof linking Aetherion-Zero’s Level 999 transgression to Ouroboros’s Balance Lock.',
    associatedKingdomIds: ['k-aeth-4', 'k-aeth-1'],
    associatedContinentIds: ['aethelheim'],
    conditionStatus: 'Sealed',
    chapterIds: [1, 3, 13, 44],
    firstAppearanceChapterId: 1,
    chapterAppearances: [
      { chapterId: 1, eventType: 'First Appearance', summary: 'Found inside Quarry Vault Three moments after Aetherion-Zero’s transgression shatters overhead basalt.' },
      { chapterId: 3, eventType: 'Ability Revelation', summary: 'Zero inspects its underside bevel and recognizes the Pre-Genesis Meridian Tuning Ratio.' },
      { chapterId: 13, eventType: 'Contextual Confirmation', summary: 'Lead transit cradles confirm smuggled Zero-Tablet fragments are moving off Halo plateaus.' },
      { chapterId: 44, eventType: 'Resolution Reference', summary: 'Lyra Vance and Zero verify the counter-script link guiding Arc II investigation toward Aero-Nadir.' },
    ],
    relatedCharacterIds: ['tr-aeth-1', 'ldr-aeth-4', 'hid-3'],
    relatedEventIds: ['era1-genesis-elements', 'era3-present-1492ae', 'era4-ouroboros-trial'],
  },
  {
    id: 'art-prim-zero-horizon-seal',
    name: 'Unwritten Horizon Axiom Seal',
    alternateName: 'The Fractured 999->1000 Ascension Anchor',
    tierId: 'primordial-absolute',
    powerLevel: 999,
    categories: ['Primordial Artifacts', 'Soul and Spiritual Artifacts', 'Sealed Weapons'],
    appearance: 'An invisible hairline ring of pale white-gold light coiled silently inside Aetherion-Zero’s immortal spiritual Source—manifesting only as microscopic geometric flecks behind his irises under extreme strain.',
    materialComposition: 'Bound Causal Law & Immortal Spiritual Source Resonance',
    creator: 'Aetherion-Zero (Inscribed during Pre-Genesis Lv 999 Ascent)',
    origin: 'Pre-Genesis Horizon Beyond Astraveth’s Orbital Apex',
    creationEraId: 'primordial',
    originalOwnerId: 'tr-aeth-1',
    originalOwnerName: 'Aetherion-Zero, The Unwritten Absolute',
    currentOwnerId: 'tr-aeth-1',
    currentOwnerName: 'Aetherion-Zero (Sealed Inside Lv 1–5 Mortal Vessel)',
    currentLocation: 'Bound strictly within Aetherion-Zero’s spiritual core',
    specialAbilities: [
      'Preserves full pre-fall memories, cosmic laws, and immortal Source continuity across vessel death',
      'Allows micro-applications of Horizon Nullification (severing loose primer circuits or structural pins)',
      'Enforces the Anchor Covenant: vessel death forces Level 1 re-condensation at nearest high leyline rift',
    ],
    combatCapabilities: 'Direct Level 999 authorities remain locked; forcing even 0.01% output cracks Lv 1–5 mortal ribs and capillaries.',
    runeIds: ['lux-celestia', 'umbra-abyss', 'zephyr-tempest', 'terra-monolith', 'ignis-prime', 'cryo-frostfang'],
    elementalAffinity: 'All Six Elements (Sealed Absolute Parity)',
    activationRequirements: 'Gradual meridian widening from Lv 1 back toward Lv 999 without rupturing the mortal body.',
    limitationsAndWeaknesses: 'Severe law-backlash breaks mortal bone on overreach; physical death resets all accumulated mortal vessel conditioning.',
    energyConsumption: 'Rebuilds silently using ambient harmonic coherence rather than external crystals.',
    historicalSignificance: 'The metaphysical mechanism preserving Aetherion-Zero’s identity inside Volume One while forcing an honest mortal climb from Lv 1.',
    associatedKingdomIds: ['k-aeth-4'],
    associatedContinentIds: ['aethelheim'],
    conditionStatus: 'Sealed',
    chapterIds: [1, 2, 19, 36, 44],
    firstAppearanceChapterId: 1,
    chapterAppearances: [
      { chapterId: 1, eventType: 'First Appearance & Fracture', summary: 'Shatters during Zero’s Level 999->1000 crossing, dropping him into Halo vaults at Lv 1 with two cracked ribs.' },
      { chapterId: 36, eventType: 'Anchor Stress Test', summary: 'Survives subterranean bore detonation impact via disciplined Lv 5 breath and structural leverage.' },
    ],
    relatedCharacterIds: ['tr-aeth-1', 'hid-3'],
    relatedEventIds: ['era3-present-1492ae', 'era4-ouroboros-trial'],
  },
  {
    id: 'art-sov-aurelia-lux-staff',
    name: 'Sovereign Lux-Staff of Halo Monoliths',
    alternateName: 'High Scholar Aurelia’s Monolithic Focus Rod',
    tierId: 'sovereign',
    powerLevel: 81,
    categories: ['Magical Staffs and Wands', 'Rune Weapons', 'Shields and Defensive Relics'],
    appearance: 'Six-foot fluted rod of polished Astraveth white electrum crowned by a floating octahedral lens of Null-Quartz ringed by rotating brass calibration verniers.',
    materialComposition: 'White Electrum, Carved Halo Null-Quartz, Precision Brass',
    creator: 'Halo Monolithic Master Artificers (Built for High Scholar Succession)',
    origin: 'Monolith Academy, Halo Monolithic Commonwealth (Astraveth)',
    creationEraId: 'rune',
    originalOwnerId: 'ldr-aeth-4',
    originalOwnerName: 'High Scholar Aurelia Sunforge',
    currentOwnerId: 'ldr-aeth-4',
    currentOwnerName: 'High Scholar Aurelia Sunforge',
    currentLocation: 'Halo Monolithic Commonwealth — High Scholar’s Sanctuary',
    specialAbilities: [
      'Monolith Resonance Wave: cancels active foreign elemental spell matrices across a half-mile frontage',
      'Lux-Sol Barrier Dome: refracts artillery shockwaves around stone vaults and civilian archives',
      'Rune Diagnostic Pulse: detects unstable bore tampering and clandestine Ignis thermal charges',
    ],
    combatCapabilities: 'Sovereign-Class anti-magic dominator; neutralizes opposing casters while anchoring precision Lux beams.',
    runeIds: ['lux-celestia', 'terra-monolith'],
    elementalAffinity: 'Lux-Sol / Terra-Geo Counter-Harmonics',
    activationRequirements: 'Sovereign-Class scholar focus (Lv 65+); registered to the Halo Assembly seal.',
    limitationsAndWeaknesses: 'Direct un-channeled kinetic projectiles or physical ambush inside minimal casting arcs bypass spell cancellation.',
    energyConsumption: 'Medium Solar Quartz crystal reserves',
    historicalSignificance: 'Official sovereign instrument of Halo’s High Scholar; stabilized collapsing Prism Gallery halls in Chapter 39.',
    associatedKingdomIds: ['k-aeth-4'],
    associatedContinentIds: ['aethelheim'],
    conditionStatus: 'Active',
    chapterIds: [3, 39, 41],
    firstAppearanceChapterId: 3,
    chapterAppearances: [
      { chapterId: 3, eventType: 'First Appearance', summary: 'Carried by High Scholar Aurelia during her emergency audit of Archive Annex Seven.' },
      { chapterId: 39, eventType: 'Combat & Rescue Deployment', summary: 'Full Sovereign Lux-Staff output holds shattering Prism Gallery arches long enough for evacuation.' },
    ],
    relatedCharacterIds: ['ldr-aeth-4', 'tr-aeth-1'],
    relatedEventIds: ['era3-present-1492ae'],
  },
  {
    id: 'art-mort-bram-dagger',
    name: "Old Bram's Brass-Shod Walking Dagger",
    alternateName: 'Apothecary Utility Blade of the Lower Quarters',
    tierId: 'mortal',
    powerLevel: 12,
    categories: ['Daggers and Assassination Weapons', 'Swords and Blades'],
    appearance: 'Nine-inch heavy carbon-steel wedge blade pinned into an ashwood grip with a weighted brass pommel worn smooth by thirty years of herb-cutting and mountain walking.',
    materialComposition: 'Forged Carbon Steel, Turned Brass Ferrules, Oiled Ashwood',
    creator: 'Halo Lower Quarter Smiths (1460 AE)',
    origin: 'Halo Monolithic Commonwealth Lower Artisans’ Quarter',
    creationEraId: 'rune',
    originalOwnerName: 'Apothecary Old Bram',
    currentOwnerId: 'tr-aeth-1',
    currentOwnerName: 'Aetherion-Zero (Gifted Ahead of Aero-Nadir Descent)',
    currentLocation: 'Carried at Aetherion-Zero’s belt aboard the Copper Lark sky-skiff',
    specialAbilities: [
      'Balanced Center-Gravity Pommel for clean parrying or throwing across cramped corridors',
      'Zero Runic Signature — invisible to Halo Prism Warden arc-scanners and Null-field locks',
    ],
    combatCapabilities: 'Dependable close-quarters mortal sidearm relying entirely on wielder anatomy, timing, and leverage.',
    runeIds: [],
    elementalAffinity: 'None (Pure Mechanical Carbon Steel)',
    activationRequirements: 'Ordinary human grip (zero mana cost)',
    limitationsAndWeaknesses: 'Offers no runic penetration against Sovereign armor; must not collide edge-on with superheated blades.',
    energyConsumption: 'None',
    historicalSignificance: 'First true personal weapon carried by Aetherion-Zero during his mortal progression; symbolizes Bram’s quiet trust.',
    associatedKingdomIds: ['k-aeth-4'],
    associatedContinentIds: ['aethelheim', 'nadirah'],
    conditionStatus: 'Active',
    chapterIds: [43, 44, 45],
    firstAppearanceChapterId: 43,
    chapterAppearances: [
      { chapterId: 43, eventType: 'Ownership Transfer', summary: 'Old Bram presses his brass-shod dagger into Zero’s hand before dawn departure from Halo.' },
      { chapterId: 45, eventType: 'Active Carry', summary: 'Zero carries the concealed dagger aboard the descending Aero-Nadir sky-skiff.' },
    ],
    relatedCharacterIds: ['tr-aeth-1'],
    relatedEventIds: ['era3-present-1492ae'],
  },
  {
    id: 'art-enh-zero-compass',
    name: 'Halo Survey Mana-Caliper & Brass Compass',
    alternateName: 'Zero’s Rewired Leyline Theodolite',
    tierId: 'enhanced-mortal',
    powerLevel: 18,
    categories: ['Rune Weapons', 'Dimensional Artifacts'],
    appearance: 'Compact palm-sized survey compass housing dual copper needle rings, vernier degree notches, and a hair-thin sliver of null-quartz balanced on ruby pivots.',
    materialComposition: 'Precision Engraved Brass, Ruby Pivots, Null-Quartz Hair-Sliver',
    creator: 'Halo Quarry Survey Corps (Recalibrated by Aetherion-Zero)',
    origin: 'Halo Monolithic Commonwealth Quarry Vault Three',
    creationEraId: 'rune',
    originalOwnerName: 'Halo Quarry Survey Corps',
    currentOwnerId: 'tr-aeth-1',
    currentOwnerName: 'Aetherion-Zero',
    currentLocation: 'Zero’s Survey Field Satchel',
    specialAbilities: [
      'Detects hairline drift in regional Lux-Sol and Zephyr-Aero tether pylons',
      'Triangulates subterranean geothermal flues and hidden structural voids',
    ],
    combatCapabilities: 'Non-lethal tactical reconnaissance tool; maps ambush kill-zones and sabotaged manifolds before engagement.',
    runeIds: ['lux-celestia', 'zephyr-tempest'],
    elementalAffinity: 'Lux-Sol / Zephyr Resonance Needle',
    activationRequirements: 'Baseline hand calibration (works even at Lv 1)',
    limitationsAndWeaknesses: 'High electromagnetic discharge near overloaded Ignis turbines temporarily spins the needle.',
    energyConsumption: 'Passive ambient field induction',
    historicalSignificance: 'Acquired in Chapter 1, recovered in Chapter 40, and carried onward toward Aetherion; enabled Zero to expose bore sabotage.',
    associatedKingdomIds: ['k-aeth-4'],
    associatedContinentIds: ['aethelheim', 'nadirah'],
    conditionStatus: 'Active',
    chapterIds: [1, 10, 40, 44, 45],
    firstAppearanceChapterId: 1,
    chapterAppearances: [
      { chapterId: 1, eventType: 'Acquired', summary: 'Zero takes a dropped surveyor’s brass compass and cloak near Vault Three.' },
      { chapterId: 40, eventType: 'Recovered & Recalibrated', summary: 'Zero reclaims his compass after exposing circuit falsification across Vane tables.' },
    ],
    relatedCharacterIds: ['tr-aeth-1'],
    relatedEventIds: ['era3-present-1492ae'],
  },
  {
    id: 'art-enh-nullified-carbine',
    name: 'Nullified Ignis-Primer Carbine',
    alternateName: 'Quarry Guard Vault Three Standard Issue (Disabled Seal)',
    tierId: 'enhanced-mortal',
    powerLevel: 24,
    categories: ['Bows and Ranged Weapons', 'Rune Weapons', 'Sealed Weapons'],
    appearance: 'Short-barreled brass-and-walnut lever carbine stamped with Halo Vault Three heraldry whose firing-chamber Ignis primer was silently deadened at the molecular seam.',
    materialComposition: 'Vulcanite Rifled Steel, Engraved Brass Receiver, Oiled Walnut',
    creator: 'Vulcanus Export Armory for Halo Garrison',
    origin: 'Vulkrath Forge Export / Halo Quarry Garrison',
    creationEraId: 'rune',
    originalOwnerName: 'Halo Quarry Three Watchman',
    currentOwnerName: 'Halo Tribunal Forensics Archive',
    currentLocation: 'Halo Citadel Forensics Vault',
    specialAbilities: [
      'Standard 320m high-velocity Ignis thermal bolt discharge when operational',
      'Currently bears the first recorded micro-signature of Unwritten Horizon Nullification',
    ],
    combatCapabilities: 'Disabled in Chapter 1 without tool marks—baffling Halo ballistics examiners.',
    runeIds: ['ignis-prime'],
    elementalAffinity: 'Ignis-Vulkan (Deadened)',
    activationRequirements: 'Ignis-Primer Cartridge',
    limitationsAndWeaknesses: 'Primer chamber remains permanently inertial-locked.',
    energyConsumption: '1 Ignis-Salt Primer per 6 rounds',
    historicalSignificance: 'Provided High Scholar Aurelia with the earliest physical clue that an unindexed power intervened in Vault Three.',
    associatedKingdomIds: ['k-aeth-4', 'k-ash-1'],
    associatedContinentIds: ['aethelheim', 'ashenfell'],
    conditionStatus: 'Sealed',
    chapterIds: [1, 2],
    firstAppearanceChapterId: 1,
    chapterAppearances: [
      { chapterId: 1, eventType: 'First Appearance', summary: 'Watchman’s carbine fails silently to ignite near Quarry Vault Three.' },
      { chapterId: 2, eventType: 'Forensic Inspection', summary: 'Wardens audit dead Ignis primers as "Vault Phantom" anomaly.' },
    ],
    relatedCharacterIds: ['tr-aeth-1', 'ldr-aeth-4'],
    relatedEventIds: ['era3-present-1492ae'],
  },
  {
    id: 'art-saint-pier9-prism-key',
    name: 'Silver Winged-Prism Key of Pier Nine',
    alternateName: 'Astraveth-Nimbus Sealed Vault Transit Token',
    tierId: 'saint',
    powerLevel: 280,
    categories: ['Dimensional Artifacts', 'Sacred Relics', 'Royal Regalia'],
    appearance: 'Eight-inch key cast in mirror-bright silver electrum shaped like twin folded wings cradling a suspended violet prism octahedron.',
    materialComposition: 'White Electrum, Cloud-Silver, Violet Alignment Prism',
    creator: 'First Nimbus-Astraveth Accord Artificers',
    origin: 'Hover-Spire & Astraveth Border Pier Nine',
    creationEraId: 'rune',
    originalOwnerName: 'Pier Nine Archival Harbor Master',
    currentOwnerId: 'tr-aeth-1',
    currentOwnerName: 'Aetherion-Zero (Recovered Crypt Key)',
    currentLocation: 'Concealed inside Zero’s Survey Field Satchel',
    specialAbilities: [
      'Unlocks sealed Pier Nine harmonic dock gates and subterranean courier lockers',
      'Synchronizes encrypted pneumatic cipher tubes between Astraveth and Aero-Nadir docks',
    ],
    combatCapabilities: 'Infrastructure & infiltration authority artifact; bypasses Tier-5 containment gates without triggering alarm bells.',
    runeIds: ['lux-celestia', 'zephyr-tempest'],
    elementalAffinity: 'Lux-Sol / Zephyr-Aero Spatial Lock',
    activationRequirements: 'Matching three-pin harmonic rotation sequence.',
    limitationsAndWeaknesses: 'Shatters prism facets if struck directly by unshielded Terra-Geo seismic shockwaves.',
    energyConsumption: 'Self-sustaining harmonic lock crystal',
    historicalSignificance: 'Links rescued salvage manifests in Chapter 6 directly to Pier Nine cipher trafficking in Chapters 11 and 24.',
    associatedKingdomIds: ['k-aeth-4', 'k-nad-4', 'k-nad-7'],
    associatedContinentIds: ['aethelheim', 'nadirah'],
    conditionStatus: 'Active',
    chapterIds: [6, 11, 24],
    firstAppearanceChapterId: 6,
    chapterAppearances: [
      { chapterId: 6, eventType: 'First Appearance', summary: 'Zero pulls the silver winged-prism key from salvaged freight lockers.' },
      { chapterId: 11, eventType: 'Origin Identified', summary: 'Key’s twin wings prove direct origin at Halo’s Pier Nine smuggling berths.' },
      { chapterId: 24, eventType: 'Vault Verification', summary: 'Matches Pier Nine transport cipher ledgers.' },
    ],
    relatedCharacterIds: ['tr-aeth-1', 'ldr-nad-4'],
    relatedEventIds: ['era3-skyfleet-era'],
  },
  {
    id: 'art-enh-lux-filament-lamp',
    name: 'Recalibrated Copper Lux-Filament Lamp',
    alternateName: 'Bram’s Fifth-Circuit Parabolic Lantern',
    tierId: 'enhanced-mortal',
    powerLevel: 15,
    categories: ['Rune Weapons', 'Elemental Weapons'],
    appearance: 'Humble Apothecary copper bench lamp whose coiled Lux filament now emits cool steady silver-gold light with zero wasted heat haze.',
    materialComposition: 'Burnished Copper, Micro-Etched Solar Quartz Filament, Blown Crown Glass',
    creator: 'Recalibrated by Aetherion-Zero for Old Bram',
    origin: 'Halo Lower Artisans’ Quarter — Bram’s Remedies',
    creationEraId: 'rune',
    originalOwnerName: 'Apothecary Old Bram',
    currentOwnerName: 'Apothecary Old Bram',
    currentLocation: 'Bram’s Remedies Shop, Halo Lower Quarter',
    specialAbilities: [
      'Eliminates Grand Scholar Vane’s 38% Fifth-Circuit refractive heat bleed cleanly',
      'Runs 600% longer per pinch of low-grade Solar Quartz dust',
    ],
    combatCapabilities: 'Non-combat benchmark proof of Zero’s superior mastery over 1492 AE circuit physics.',
    runeIds: ['lux-celestia'],
    elementalAffinity: 'Lux-Sol (Pure Zero-Bleed Coherence)',
    activationRequirements: 'Trace Solar Quartz dust',
    limitationsAndWeaknesses: 'Fragile crown glass housing breaks if dropped.',
    energyConsumption: 'Trace dust (near-zero waste)',
    historicalSignificance: 'Convinced Apprentice Lyra Vance in Chapter 2 that Zero possessed impossible theoretical mastery beyond Halo Masters.',
    associatedKingdomIds: ['k-aeth-4'],
    associatedContinentIds: ['aethelheim'],
    conditionStatus: 'Active',
    chapterIds: [2, 3],
    firstAppearanceChapterId: 2,
    chapterAppearances: [
      { chapterId: 2, eventType: 'Modification & Discovery', summary: 'Zero corrects Vane’s Fifth Circuit flaw in three pinched copper tweaks.' },
    ],
    relatedCharacterIds: ['tr-aeth-1'],
    relatedEventIds: ['era3-present-1492ae'],
  },
  {
    id: 'art-emp-garin-lenses',
    name: "Master Garin's Optical Grinding Lenses",
    alternateName: 'Pre-Accord Parabolic Crown-Glass Blank Set',
    tierId: 'emperor',
    powerLevel: 118,
    categories: ['Rune Weapons', 'Sacred Relics'],
    appearance: 'Three nested velvet-lined trays holding biconvex crystal disks ground to sub-micron Pre-Accord curvature tables invisible to bare eyes.',
    materialComposition: 'Star-Clarity Optical Quartz & Silvered Lead-Crystal',
    creator: 'Master Optician Garin (Following Pre-Accord Astraveth Tables)',
    origin: 'Halo Exterior Sub-Optical Foundry',
    creationEraId: 'rune',
    originalOwnerName: 'Master Garin',
    currentOwnerName: 'Halo Optical Conservatory Archive',
    currentLocation: 'Halo Monolithic Commonwealth',
    specialAbilities: [
      'Focuses ambient starlight and solar beams with zero spherical aberration',
      'Capable of engraving micro-scale Null-Quartz resonance filaments',
    ],
    combatCapabilities: 'Precision crafting apparatus; components forged here power Sovereign beam optics and Void relay plates.',
    runeIds: ['lux-celestia'],
    elementalAffinity: 'Lux-Sol Optical Refraction',
    activationRequirements: 'Master Optician calibration bench',
    limitationsAndWeaknesses: 'Brittle under sudden thermal shock without pre-heating cycles.',
    energyConsumption: 'Passive optical channeling',
    historicalSignificance: 'Central to Zero’s investigation across Chapters 14–16 linking optical lenses to sabotaged Void relays.',
    associatedKingdomIds: ['k-aeth-4', 'k-aeth-2'],
    associatedContinentIds: ['aethelheim'],
    conditionStatus: 'Active',
    chapterIds: [14, 15, 16],
    firstAppearanceChapterId: 14,
    chapterAppearances: [
      { chapterId: 14, eventType: 'Lens Array Inspection', summary: 'Parabolic Lux-focusing mirrors reveal deliberate refraction skew.' },
      { chapterId: 15, eventType: 'Artisan Testimony', summary: 'Blind grinder of Ash-Row and Garin’s lenses expose non-standard tolerances.' },
      { chapterId: 16, eventType: 'Archive Match', summary: 'Matched against pre-Accord grinding tables.' },
    ],
    relatedCharacterIds: ['tr-aeth-1', 'ldr-aeth-2'],
    relatedEventIds: ['era3-present-1492ae'],
  },
  {
    id: 'art-saint-twelve-null-prongs',
    name: 'Twelve Null-Quartz Tuning Prongs',
    alternateName: 'Halo Seismic Resonance Dampener Array',
    tierId: 'saint',
    powerLevel: 310,
    categories: ['Sealed Weapons', 'Rune Weapons', 'Dimensional Artifacts'],
    appearance: 'Twelve matched tuning forks twelve inches long milled from milky amethyst-veined Null-Quartz seated inside lead acoustic tubes.',
    materialComposition: 'Resonant Amethyst Null-Quartz & Lead-lined Copper Clamps',
    creator: 'First Era Halo Acoustic Wardens',
    origin: 'Astraveth Bore Foundations',
    creationEraId: 'empire',
    originalOwnerName: 'Halo Bore Containment Registry',
    currentOwnerName: 'Diverted by Rogue Quarry Conspiracy (Partially Recovered)',
    currentLocation: 'Fifty-Fathom Quarry Galleries, Halo Commonwealth',
    specialAbilities: [
      'Cancels resonant structural vibrations across subterranean magma and tectonic bores',
      'When inverted, amplifies harmonic fracture frequencies along stone fault lines',
    ],
    combatCapabilities: 'Strategic demolition or planetary containment hardware; twelve synchronized prongs can quiet—or collapse—an entire sky-shelf district.',
    runeIds: ['terra-monolith', 'lux-celestia'],
    elementalAffinity: 'Terra-Geo / Lux Acoustic Nullification',
    activationRequirements: 'Synchronized Nine-Step ground-loop striking cadence.',
    limitationsAndWeaknesses: 'Imbalanced intervals shatter nearby prisms before silencing the target fault.',
    energyConsumption: 'Kinetic tuning strike + trace ambient resonance',
    historicalSignificance: 'The centerpiece sabotage mechanism uncovered by Zero in Chapters 27–38 beneath Halo.',
    associatedKingdomIds: ['k-aeth-4'],
    associatedContinentIds: ['aethelheim'],
    conditionStatus: 'Damaged',
    chapterIds: [27, 29, 31, 35, 38],
    firstAppearanceChapterId: 27,
    chapterAppearances: [
      { chapterId: 27, eventType: 'Sabotage Discovery', summary: 'Zero locates twelve missing Null-Quartz prongs beside stolen Ignis boilers in Fifty-Fathom Bore.' },
      { chapterId: 35, eventType: 'Shattered Resonance', summary: 'Improper tampering fractures Prism Gallery structural pillars.' },
    ],
    relatedCharacterIds: ['tr-aeth-1', 'ldr-aeth-4'],
    relatedEventIds: ['era3-present-1492ae'],
  },
  {
    id: 'art-enh-ignition-boilers',
    name: 'Stolen Triple Ignis-Boilers of Fifty-Fathom Bore',
    alternateName: 'Clandestine Bore Overcharge Engine Unit',
    tierId: 'enhanced-mortal',
    powerLevel: 48,
    categories: ['Elemental Weapons', 'Rune Weapons'],
    appearance: 'Three chained heavy cast-iron pressure cylinders wrapped in soot-blackened Vulkrath Ignis coils and copper bleed manifolds.',
    materialComposition: 'Riveted Basalt Cast Iron, Copper Ignis Coils',
    creator: 'Emberfall Industrial Works (Illicitly Smuggled)',
    origin: 'Vulkrath Forge Export -> Illicit Halo Tunneling Guild',
    creationEraId: 'rune',
    originalOwnerName: 'Smuggled Syndicate Cell',
    currentOwnerName: 'Confiscated by Halo Citadel Tribunal',
    currentLocation: 'Quarry Vault Confiscation Bay',
    specialAbilities: [
      'Generates 340 PSI superheated steam thermal blasts capable of cracking bedrock',
      'Coupled with Null-Quartz prongs to threaten Halo shelf supports',
    ],
    combatCapabilities: 'Improvised subterranean seismic bomb array.',
    runeIds: ['ignis-prime'],
    elementalAffinity: 'Ignis-Vulkan Pressure',
    activationRequirements: 'Ignis Sol-Salt charge & bore timetable ignition',
    limitationsAndWeaknesses: 'Prone to catastrophic thermal rupture if radiator bleed valves jam.',
    energyConsumption: 'High Sol-Salt Crystal batch',
    historicalSignificance: 'Defused and countered across Chapters 27–38, preventing Halo shelf collapse.',
    associatedKingdomIds: ['k-aeth-4', 'k-ash-2'],
    associatedContinentIds: ['aethelheim', 'ashenfell'],
    conditionStatus: 'Destroyed',
    chapterIds: [27, 28, 30, 37],
    firstAppearanceChapterId: 27,
    chapterAppearances: [
      { chapterId: 27, eventType: 'Discovered Below', summary: 'Found rigged to Bore timetables fifty fathoms below Halo.' },
      { chapterId: 37, eventType: 'Neutralized', summary: 'Demolition charges disrupted amid gallery collapse.' },
    ],
    relatedCharacterIds: ['tr-aeth-1'],
    relatedEventIds: ['era3-present-1492ae'],
  },
  {
    id: 'art-enh-war-relay-plates',
    name: 'Optical War Relay Plates of Zarathune & Aetherion',
    alternateName: 'Pre-Deployment Diplomatic Beacon Matrices',
    tierId: 'enhanced-mortal',
    powerLevel: 54,
    categories: ['Dimensional Artifacts', 'Rune Weapons'],
    appearance: 'Twin engraved quartz mirror-plates set in hinged mahogany and brass travel cases used to flash encoded wartime telemetry across continents.',
    materialComposition: 'Silvered Optical Quartz, Hinged Mahogany & Brass Case',
    creator: 'Aethelgard & Aero-Nadir Joint Signals Corps',
    origin: 'Zarathune / Aetherion Joint Signals Corps',
    creationEraId: 'rune',
    originalOwnerName: 'Zarathune–Aetherion Liaison Command',
    currentOwnerName: 'Halo Intelligence Citadel',
    currentLocation: 'Halo Citadel High Telemetry Room',
    specialAbilities: [
      'Transmits optical cipher bursts across 1,500 miles between Zarathune spires and Aetherion sky-lanes',
    ],
    combatCapabilities: 'Strategic command-and-control logistics asset triggering synchronized sky-fleet movements.',
    runeIds: ['lux-celestia', 'zephyr-tempest'],
    elementalAffinity: 'Lux-Sol / Zephyr Carrier Wave',
    activationRequirements: 'Paired cipher wheel & clear line-of-sight beacon',
    limitationsAndWeaknesses: 'Blocked by dense volcanic ash plumes or nocturnal cloud banks.',
    energyConsumption: 'Minimal Solar Capacitor spark',
    historicalSignificance: 'Observed in Chapter 42 confirming the 5th Continental War has escalated globally as Zero prepares to depart Halo.',
    associatedKingdomIds: ['k-sol-1', 'k-nad-1', 'k-aeth-4'],
    associatedContinentIds: ['solaria', 'nadirah', 'aethelheim'],
    conditionStatus: 'Active',
    chapterIds: [42],
    firstAppearanceChapterId: 42,
    relatedCharacterIds: ['tr-aeth-1', 'ldr-aeth-4'],
    relatedEventIds: ['era3-present-1492ae'],
  },
  {
    id: 'art-mort-zero-field-satchel',
    name: "Zero's Survey Field Satchel",
    alternateName: 'Guildless Cartographer Travel Kit',
    tierId: 'mortal',
    powerLevel: 8,
    categories: ['Armour and Protective Equipment'],
    appearance: 'Weatherproof oiled oilcloth-and-saddle-leather satchel reinforced with copper rivets holding transit papers, charcoal rubbings, compass, and wrapped poultice linen.',
    materialComposition: 'Waxed Saddle Leather, Copper Rivets, Oilcloth Lining',
    creator: 'Halo Lower Quarter Saddlers (Outfitted for Zero)',
    origin: 'Halo Monolithic Commonwealth',
    creationEraId: 'rune',
    originalOwnerId: 'tr-aeth-1',
    originalOwnerName: 'Aetherion-Zero',
    currentOwnerId: 'tr-aeth-1',
    currentOwnerName: 'Aetherion-Zero',
    currentLocation: 'Carried across Zero’s left shoulder during Aero-Nadir descent',
    specialAbilities: [
      'Insulated oilcloth compartments keep parchment ciphers and quartz rubbings dry inside storm clouds',
    ],
    combatCapabilities: 'Field logistics pack holding essential survival and investigative gear.',
    runeIds: [],
    elementalAffinity: 'None (Weatherproof Mundane Craft)',
    activationRequirements: 'Manual strap harness',
    limitationsAndWeaknesses: 'Conventional knife cuts or direct fire puncture leather compartments.',
    energyConsumption: 'None',
    historicalSignificance: 'Standard field kit carried from the close of Arc I (Chapter 44–45) into Arc II.',
    associatedKingdomIds: ['k-aeth-4'],
    associatedContinentIds: ['aethelheim', 'nadirah'],
    conditionStatus: 'Active',
    chapterIds: [44, 45],
    firstAppearanceChapterId: 44,
    relatedCharacterIds: ['tr-aeth-1'],
    relatedEventIds: ['era3-present-1492ae'],
  },
  {
    id: 'art-enh-halo-cryo-collar',
    name: 'Severed 340 PSI Cryo-Return Collar',
    alternateName: 'Sabotaged Coolant Coupling of Quarry Tiers',
    tierId: 'enhanced-mortal',
    powerLevel: 26,
    categories: ['Elemental Weapons', 'Armour and Protective Equipment'],
    appearance: 'Thick hexagonal collar of Frost-Iron cracked cleanly across its gasket groove, frosted with condensed crystalline rime.',
    materialComposition: 'Frost-Iron Alloy & Vulcanized Asbestos Gasket',
    creator: 'Halo Geothermal Utility Works',
    origin: 'Halo Exterior Sub-Foundry Ledges',
    creationEraId: 'rune',
    originalOwnerName: 'Halo Conduit Maintenance Division',
    currentOwnerName: 'Sub-Foundry Evidence Registry',
    currentLocation: 'Halo Citadel Forensics',
    specialAbilities: [
      'Maintains 340 PSI pressurized Cryo coolant return across deep turbine conduits',
    ],
    combatCapabilities: 'Ruptured exhaust jets flash-freeze exposed stone and flesh in a three-pace radius.',
    runeIds: ['cryo-frostfang'],
    elementalAffinity: 'Cryo-Glacius Pressure Coolant',
    activationRequirements: 'Pressurized manifold flow',
    limitationsAndWeaknesses: 'Compromised gasket fails under torsion wrenches or thermal shock.',
    energyConsumption: 'Cryo coolant loop',
    historicalSignificance: 'Uncovered in Chapter 4 as physical evidence of organized foundry sabotage beneath Halo.',
    associatedKingdomIds: ['k-aeth-4'],
    associatedContinentIds: ['aethelheim'],
    conditionStatus: 'Damaged',
    chapterIds: [4],
    firstAppearanceChapterId: 4,
    relatedCharacterIds: ['tr-aeth-1'],
    relatedEventIds: ['era3-present-1492ae'],
  },
];

for (const chRelic of CHAPTER_RELICS) {
  registerArtifact(chRelic);
}

// =========================================================================
// 2. ALL 137 ARMED LEADERS' SIGNATURE WEAPONS (MATCHING TIER & ERA CANON)
// =========================================================================
for (const leader of LEADERS_DATA) {
  if (!leader.weapon || leader.weapon.startsWith('None')) continue;
  // Skip duplicate if Aurelia or Zero handled above, else register leader's distinct primary weapon
  if (leader.id === 'ldr-aeth-4') {
    // Update Aurelia's artifact alt note cleanly while keeping sovereign status
    continue;
  }
  if (leader.id === 'tr-aeth-1') {
    continue;
  }

  const tierId = pickTierForLevel(leader.powerLevel, true);
  const k = leader.kingdomId ? kingdomById.get(leader.kingdomId) : null;
  const contName = getContinentName(leader.continentId);
  const eraId = leader.eraOrigin || (leader.isHiddenExistence ? 'empire' : 'rune');
  const resolvedRunes = resolveRuneIdsFromAffinity(`${leader.weapon} ${leader.elementalAffinity || ''} ${(leader.abilities || []).join(' ')}`);
  const cMeta = CONTINENT_META[leader.continentId] || CONTINENT_META.aethelheim;

  const isInnate = /Innate|Natural|Body|Wings|Claws|Beaks|Plumes/i.test(leader.weapon);
  const cleanName = isInnate ? `${leader.name.split(',')[0]}'s Manifest: ${leader.weapon.replace(/^Innate\s+/i, '')}` : leader.weapon;

  let chIds = [];
  let firstCh = null;
  if (leader.id === 'hid-3') { chIds = [1, 2, 3, 27, 45]; firstCh = 1; }
  else if (leader.id === 'ldr-nad-1') { chIds = [45]; firstCh = 45; }
  else if (leader.id === 'ldr-nad-7') { chIds = [8]; firstCh = 8; }
  else if (leader.id === 'ldr-aeth-2') { chIds = [16, 21]; firstCh = 16; }
  else if (leader.id === 'ldr-aeth-1') { chIds = [21, 44]; firstCh = 21; }
  else if (leader.id === 'ldr-aeth-6') { chIds = [41]; firstCh = 41; }

  registerArtifact({
    id: `art-ldr-${leader.id}`,
    name: cleanName,
    alternateName: `Signature Armament of ${leader.name}`,
    tierId,
    powerLevel: leader.powerLevel,
    appearance: isInnate
      ? `Manifested biological/cosmic instrument intrinsic to ${leader.name}, radiating dense ${leader.elementalAffinity || cMeta.defaultRune} distortion.`
      : `Signature crafted war-instrument of ${leader.title} (${leader.name}), forged in ${cMeta.metal} bearing ${k ? k.name : contName} insignia.`,
    materialComposition: isInnate ? 'Manifested Elemental & Transcendent Essence' : cMeta.metal,
    creator: leader.isHiddenExistence ? `${leader.ancientFaction || contName} Ancient Forgemasters` : `${k ? k.name : contName} Royal Armory`,
    origin: k ? `${k.name}, ${contName}` : contName,
    creationEraId: eraId,
    originalOwnerId: leader.id,
    originalOwnerName: leader.name,
    currentOwnerId: leader.id,
    currentOwnerName: leader.name,
    currentLocation: k ? k.capital : contName,
    specialAbilities: (leader.abilities || []).slice(0, 3),
    combatCapabilities: `${leader.destructiveTier || 'High Combat Output'} — Channels ${leader.name}'s full combat mastery.`,
    runeIds: resolvedRunes.length > 0 ? resolvedRunes : [cMeta.defaultRune],
    elementalAffinity: leader.elementalAffinity || undefined,
    activationRequirements: `Requires ${getContinentName(leader.continentId)} Lv ${leader.powerLevel >= 101 ? '101+ Transcendent Resonance' : '65+ Sovereign Conditioning'}.`,
    limitationsAndWeaknesses: (leader.weaknesses && leader.weaknesses[0]) || 'Vulnerable to opposing counter-rune nullification under sustained duel exhaustion.',
    energyConsumption: leader.powerLevel >= 450 ? 'High Planar Leyline Draw' : 'Heavy Refined Rune-Catalyst Consumption',
    historicalSignificance: leader.historicalSignificance || `Defining war instrument wielded by ${leader.name} in ${contName} history and the 1492 AE conflicts.`,
    associatedKingdomIds: leader.kingdomId ? [leader.kingdomId] : [],
    associatedContinentIds: [leader.continentId, ...(leader.travelledContinentIds || []).slice(0, 2)],
    importantBattleIds: leader.isHiddenExistence ? ['war-primordial-elemental', 'war-first-era-schism'] : ['war-aegis-flashpoints', 'war-5th-continental'],
    conditionStatus: leader.existenceStatus === 'Sealed' ? 'Sealed' : leader.existenceStatus === 'Dormant' ? 'Dormant' : leader.existenceStatus === 'Deceased' ? 'Dormant' : 'Active',
    chapterIds: chIds,
    firstAppearanceChapterId: firstCh,
    relatedCharacterIds: [leader.id],
  });
}

// =========================================================================
// 3. REGISTER ALL REMAINING RUNE SIGNATURE WEAPONS (FROM runes.js)
// =========================================================================
for (const rune of RUNES_DATA) {
  for (const wName of rune.signatureWeapons || []) {
    if (usedNames.has(wName.toLowerCase())) continue;
    const isHeavy = /Railgun|Dreadnought|Mortar|Halberd|Pillar|Negation|Shield/i.test(wName);
    registerArtifact({
      id: `art-rune-${slugify(wName).slice(0, 24)}`,
      name: wName,
      alternateName: `Canonical ${rune.name} Augment Armament`,
      tierId: isHeavy ? 'sovereign' : 'enhanced-mortal',
      powerLevel: isHeavy ? 78 : 38,
      appearance: `Canonical ${rune.element} runepunk instrument etched with glowing ${rune.glyph} matrices along a ${CONTINENT_META[rune.originContinentId].metal} chassis.`,
      materialComposition: CONTINENT_META[rune.originContinentId].metal,
      creator: rune.originCivilization,
      origin: `${getContinentName(rune.originContinentId)} (${rune.originCivilization})`,
      creationEraId: rune.discoveryEraId === 'primordial' ? 'rune' : rune.discoveryEraId,
      originalOwnerName: `${rune.originCivilization} Vanguard`,
      currentOwnerName: '5th Continental War Standardized Officer Armory',
      currentLocation: getContinentName(rune.originContinentId),
      specialAbilities: [rune.weaponAugment, rune.synergy],
      combatCapabilities: `Refined frontline deployment weapon maximizing ${rune.name} discharge fidelity.`,
      runeIds: [rune.id],
      elementalAffinity: `${rune.name} (${rune.element})`,
      activationRequirements: rune.catalystCost,
      limitationsAndWeaknesses: rune.restrictions,
      energyConsumption: rune.catalystCost,
      historicalSignificance: rune.historicalBreakthrough,
      associatedKingdomIds: [rune.originKingdomId],
      associatedContinentIds: rune.associatedContinentIds || [rune.originContinentId],
      importantBattleIds: rune.linkedWarIds,
      conditionStatus: 'Active',
      relatedCharacterIds: rune.sourceEntityId ? [rune.sourceEntityId] : [],
    });
  }
}

// =========================================================================
// 4. FILL EXACT WORLD-AUTHENTIC RELIQUARY TO EXCEED ALL 8 TIER MINIMUMS
// Target Counts: Mortal >= 105, Enhanced Mortal >= 95, Sovereign >= 85,
// Emperor >= 75, Saint >= 63, Demigod >= 48, God >= 37, Primordial >= 22
// Total: 530+ Unique Canonical Artifacts
// =========================================================================

// Distinct archetypes & continental epithets so EVERY item is one-of-a-kind
const MORTAL_FORMS_A = [
  ['Pike', 'Spears and Polearms', 'Nine-foot tempered steel pike balanced with ashwood shaft and bronze butt-spike.'],
  ['Sabre', 'Swords and Blades', 'Curved cavalry steel blade honed for high-speed sweeping slashes.'],
  ['Carbine', 'Bows and Ranged Weapons', 'Short-stock blackpowder cavalry carbine forged for fortified garrison defense.'],
  ['Pavise Shield', 'Shields and Defensive Relics', 'Iron-banded hardwood pavise tower shield engineered to halt crossbow and musket volleys.'],
  ['Brigandine Cuirass', 'Armour and Protective Equipment', 'Overlapping steel-plate coat riveted beneath heavy waxed canvas.'],
  ['Trench Hatchet', 'Swords and Blades', 'Compact bearded iron axe used equally for breaching shutters and close combat.'],
  ['Recurve Warbow', 'Bows and Ranged Weapons', 'Horn-and-ash composite bow capable of punching standard breastplates at 180 paces.'],
  ['Broad-Dirk', 'Daggers and Assassination Weapons', 'Stiff triangulated parrying dirk built to slip between armored pauldrons.'],
];

const MORTAL_FORMS_B = [
  ['Boarding Halberd', 'Spears and Polearms', 'Hooked steel polearm carried by naval and sky-skiff marine companies.'],
  ['Officer Broadsword', 'Swords and Blades', 'Basket-hilted heavy broadsword issued to decorated garrison commanders.'],
  ['Siege Musket', 'Bows and Ranged Weapons', 'Heavy-caliber flintlock wall-musket anchored on iron rampart swivels.'],
  ['Buckler', 'Shields and Defensive Relics', 'Spun steel dueling targe etched with kingdom regimental insignia.'],
  ['Great-Helm', 'Armour and Protective Equipment', 'Reinforced closed steel helm with slotted breath vents and padded leather liner.'],
  ['Sapping Mattock', 'Creation and Destruction Relics', 'Dual-bladed siege engineering axe forged for cutting timber barricades and trenches.'],
  ['Long-Crossbow', 'Bows and Ranged Weapons', 'Windlass-drawn steel prod crossbow built for fortress battlements.'],
  ['Shadow-Dirk', 'Daggers and Assassination Weapons', 'Matte-blued stiletto ground down to remove metallic glare during night watches.'],
];

const ENH_FORMS = [
  ['Rune-Bore Repeater', 'Bows and Ranged Weapons', 34],
  ['Steam-Edge Claymore', 'Swords and Blades', 42],
  ['Alchemical Mist Vial-Belt', 'Elemental Weapons', 28],
  ['Conductive Bayonet Lance', 'Spears and Polearms', 36],
  ['Capacitance Tower Aegis', 'Shields and Defensive Relics', 45],
  ['Boiler-Trimmed Exo-Bracers', 'Armour and Protective Equipment', 40],
  ['Arc-Focus Pistol', 'Bows and Ranged Weapons', 31],
  ['Thermal Etched Kukri', 'Daggers and Assassination Weapons', 33],
  ['Glyph-Inlaid Focus Wand', 'Magical Staffs and Wands', 46],
  ['Resonator War-Horn', 'Rune Weapons', 39],
];

const TIER_DESIGNS = {
  sovereign: {
    target: 86,
    era: 'rune',
    forms: [
      ['Sovereign Crown-Saber', 'Royal Regalia', 'Swords and Blades'],
      ['High-Command Wallbreaker Cannon', 'Bows and Ranged Weapons', 'Rune Weapons'],
      ['Royal Oathbreaker Halberd', 'Spears and Polearms', 'Elemental Weapons'],
      ['Charter Citadel Bulwark', 'Shields and Defensive Relics', 'Royal Regalia'],
      ['Magistrate Prism Staff', 'Magical Staffs and Wands', 'Rune Weapons'],
      ['Dreadnought Admiral’s Cutlass', 'Swords and Blades', 'Rune Weapons'],
      ['Vanguard Armor of the March', 'Armour and Protective Equipment', 'Royal Regalia'],
      ['Apex Long-Range Rail-Musket', 'Bows and Ranged Weapons', 'Rune Weapons'],
    ],
  },
  emperor: {
    target: 76,
    era: 'empire',
    forms: [
      ['Imperial Hegemony Diadem', 'Royal Regalia', 'Soul and Spiritual Artifacts'],
      ['Three-Thrones War-Glaive', 'Spears and Polearms', 'Swords and Blades'],
      ['Dynastic Sky-Cruiser Keel-Ram', 'Elemental Weapons', 'Creation and Destruction Relics'],
      ['Legion-Commander Star-Breastplate', 'Armour and Protective Equipment', 'Shields and Defensive Relics'],
      ['Orbital Mirror Focusing Scepter', 'Magical Staffs and Wands', 'Dimensional Artifacts'],
      ['Pre-Accord Siege Annihilator', 'Bows and Ranged Weapons', 'Rune Weapons'],
      ['Chancellery Seal-Casket of Peace', 'Royal Regalia', 'Sealed Weapons'],
    ],
  },
  saint: {
    target: 64,
    era: 'empire',
    forms: [
      ['Sanctuary Seal Keyblade', 'Sacred Relics', 'Swords and Blades'],
      ['Cathedral Chorale Chime-Staff', 'Sacred Relics', 'Magical Staffs and Wands'],
      ['Martyr’s Unbroken Mantle', 'Armour and Protective Equipment', 'Sacred Relics'],
      ['Sealed Saint’s Reliquary Shield', 'Shields and Defensive Relics', 'Sealed Weapons'],
      ['Astral Beacon Astrolabe', 'Dimensional Artifacts', 'Soul and Spiritual Artifacts'],
      ['Pilgrim’s Covenant Spear', 'Spears and Polearms', 'Sacred Relics'],
    ],
  },
  demigod: {
    target: 48,
    era: 'primordial',
    forms: [
      ['Titan-Bone World-Cleaver', 'Swords and Blades', 'Creation and Destruction Relics'],
      ['Root-Bound Canopy Crosier', 'Magical Staffs and Wands', 'Elemental Weapons'],
      ['Caldera Heart-Plate Cuirass', 'Armour and Protective Equipment', 'Elemental Weapons'],
      ['Planar Boundary Horizon-Lance', 'Spears and Polearms', 'Dimensional Artifacts'],
      ['Veil-Rend Mirror Cloak', 'Dimensional Artifacts', 'Soul and Spiritual Artifacts'],
      ['Abyss-Forged Chained Greatshield', 'Shields and Defensive Relics', 'Sealed Weapons'],
    ],
  },
  god: {
    target: 37,
    era: 'primordial',
    forms: [
      ['Planetary Axiom Celestial Loom', 'Creation and Destruction Relics', 'Dimensional Artifacts'],
      ['Mantle-Tectonic Hammer of Ages', 'Creation and Destruction Relics', 'Elemental Weapons'],
      ['Chronos Refraction Astrolabe', 'Dimensional Artifacts', 'Soul and Spiritual Artifacts'],
      ['Starlight Halo Weaving Needle', 'Magical Staffs and Wands', 'Sacred Relics'],
      ['Sovereign Sun-Chariot Bridle', 'Royal Regalia', 'Elemental Weapons'],
      ['Endless Sea Leviathan Restraint', 'Sealed Weapons', 'Soul and Spiritual Artifacts'],
    ],
  },
  'primordial-absolute': {
    target: 23,
    era: 'primordial',
    forms: [
      ['Pre-Genesis Counter-Script Lock', 'Primordial Artifacts', 'Creation and Destruction Relics'],
      ['Nine-Nine-Nine Meridian Spindle', 'Primordial Artifacts', 'Dimensional Artifacts'],
      ['Void-Covenant Genesis Chain', 'Primordial Artifacts', 'Sealed Weapons'],
      ['Six-Element Harmonic Capstone', 'Primordial Artifacts', 'Elemental Weapons'],
      ['Unwritten Origin Ink-Monolith', 'Primordial Artifacts', 'Soul and Spiritual Artifacts'],
      ['First-Cycle World Unmaking Bell', 'Primordial Artifacts', 'Creation and Destruction Relics'],
    ],
  },
};

function currentTierCount(tid) {
  return allArtifacts.filter((a) => a.tierId === tid).length;
}

// 4A. Fill Tier 1 Mortal cleanly across all 52 sovereign kingdoms (2 distinct items per kingdom + 1 special war relic)
let kIdx = 0;
for (const k of KINGDOMS_DATA) {
  const cMeta = CONTINENT_META[k.continentId];
  const fA = MORTAL_FORMS_A[kIdx % MORTAL_FORMS_A.length];
  const fB = MORTAL_FORMS_B[(kIdx + 3) % MORTAL_FORMS_B.length];
  const capShort = k.capital.split(',')[0].trim();

  if (currentTierCount('mortal') < 106) {
    registerArtifact({
      id: `art-mort-${k.id}-a`,
      name: `${capShort} Regulars ${fA[0]}`,
      alternateName: `Standard Issue of ${k.name}`,
      tierId: 'mortal',
      powerLevel: 4 + (kIdx % 18),
      categories: [fA[1]],
      appearance: `${fA[2]} Stamped beneath the crossguard with ${k.sigil} heraldry.`,
      materialComposition: 'Tempered Garrison Steel & Oiled Ash',
      creator: `${capShort} Municipal Arsenal`,
      origin: `${k.name}, ${getContinentName(k.continentId)}`,
      creationEraId: 'rune',
      originalOwnerName: `${k.name} Standing Army`,
      currentOwnerName: `${k.name} Garrison Quartermasters`,
      currentLocation: k.capital,
      specialAbilities: [
        'Field-strip maintenance compatibility across allied continental supply trains',
        'Reinforced structural tang built for sustained frontier campaigns',
      ],
      combatCapabilities: `Reliable frontline infantry equipment defending ${k.capital}.`,
      runeIds: [],
      elementalAffinity: 'None (Conventional Forged Arms)',
      activationRequirements: 'Ordinary human martial proficiency (Lv 0+)',
      limitationsAndWeaknesses: 'Cannot withstand direct Tier-3+ elemental discharges or Sovereign strikes.',
      energyConsumption: 'None (Blackpowder / Mechanical)',
      historicalSignificance: `Equipped tens of thousands of ${k.name} troops across border skirmishes and the 1492 AE mobilization.`,
      associatedKingdomIds: [k.id],
      associatedContinentIds: [k.continentId],
      conditionStatus: 'Active',
    });
  }

  if (currentTierCount('mortal') < 106) {
    registerArtifact({
      id: `art-mort-${k.id}-b`,
      name: `${k.name.split(' ')[0]} Citadel ${fB[0]}`,
      alternateName: `${k.sigil} Border Guard Armament`,
      tierId: 'mortal',
      powerLevel: 12 + (kIdx % 25),
      categories: [fB[1]],
      appearance: `${fB[2]} Finished in weathered brass trim suited for ${cMeta.warIds[0] === 'war-three-thrones' ? 'coastal and plain winters' : 'harbor and caldera duty'}.`,
      materialComposition: 'High-Carbon Garrison Steel & Brass Hardware',
      creator: `${k.capital} Fortress Smiths`,
      origin: `${k.name}, ${getContinentName(k.continentId)}`,
      creationEraId: 'rune',
      originalOwnerName: `${k.name} Watch Battalion`,
      currentOwnerName: `${k.name} Border Defense Force`,
      currentLocation: k.capital,
      specialAbilities: [
        'Precision mechanical reliability without dependency on scarce Sol-Salt or Cryo crystals',
        'Balanced weight distribution for prolonged forced marches',
      ],
      combatCapabilities: 'Dependable defensive and skirmish utility under rune-dampening fields.',
      runeIds: [],
      elementalAffinity: 'None (Pure Physical Craftsmanship)',
      activationRequirements: 'Standard soldier drill',
      limitationsAndWeaknesses: 'Lacks arcane penetration against runic barriers.',
      energyConsumption: 'None',
      historicalSignificance: `Served as the mechanical backbone of ${k.name} when supply lines fell behind Ignis crystal shipments.`,
      associatedKingdomIds: [k.id],
      associatedContinentIds: [k.continentId],
      conditionStatus: 'Active',
    });
  }
  kIdx++;
}

// Top off Mortal if under 106
let mExtra = 1;
while (currentTierCount('mortal') < 106) {
  const k = KINGDOMS_DATA[mExtra % KINGDOMS_DATA.length];
  registerArtifact({
    id: `art-mort-extra-${mExtra}`,
    name: `Veritas Charter Trench Siege Mortar Model-${mExtra}`,
    alternateName: `Pre-Accord Brass Artillery Tube #${mExtra}`,
    tierId: 'mortal',
    powerLevel: 25,
    categories: ['Bows and Ranged Weapons'],
    appearance: 'Heavy cast-bronze smoothbore siege tube mounted on oak trunnion carriage.',
    materialComposition: 'Cast Naval Bronze & Seasoned Oak',
    creator: 'Aethelgard & Veritas Gunsmith Guilds',
    origin: k.name,
    creationEraId: 'rune',
    originalOwnerName: `${k.name} Artillery Corps`,
    currentOwnerName: `${k.name} Reserve Depot`,
    currentLocation: k.capital,
    specialAbilities: ['Launches solid-shot iron shells using standard blackpowder charges'],
    combatCapabilities: 'Anti-fortification conventional siege piece.',
    runeIds: [],
    activationRequirements: 'Four-person gun crew',
    limitationsAndWeaknesses: 'Slow reload cycle; heavy wheel carriage.',
    energyConsumption: 'Standard blackpowder',
    historicalSignificance: 'Legacy artillery piece retained across border forts in 1492 AE.',
    associatedKingdomIds: [k.id],
    associatedContinentIds: [k.continentId],
    conditionStatus: 'Active',
  });
  mExtra++;
}

// 4B. Fill Tier 2 Enhanced Mortal across Kingdoms + Guilds + Runes (target 95)
let enhIdx = 0;
while (currentTierCount('enhanced-mortal') < 95) {
  const k = KINGDOMS_DATA[(enhIdx * 3) % KINGDOMS_DATA.length];
  const f = ENH_FORMS[enhIdx % ENH_FORMS.length];
  const rune = RUNES_DATA[(enhIdx + Math.floor(enhIdx / 10)) % RUNES_DATA.length];
  const cMeta = CONTINENT_META[k.continentId];
  const capShort = k.capital.split(',')[0].trim();
  const suffix = enhIdx >= KINGDOMS_DATA.length ? ` MK-${Math.floor(enhIdx / KINGDOMS_DATA.length) + 1}` : '';

  registerArtifact({
    id: `art-enh-${enhIdx + 1}`,
    name: `${capShort} ${rune.element}-${f[0]}${suffix}`,
    alternateName: `${rune.name} Augmented Officer Kit`,
    tierId: 'enhanced-mortal',
    powerLevel: f[2] + (enhIdx % 20),
    categories: [f[1], 'Rune Weapons', 'Elemental Weapons'],
    appearance: `Runepunk precision chassis forged in ${cMeta.metal}, pulsing with etched ${rune.glyph} (${rune.name}) conduits along recessed brass channels.`,
    materialComposition: `${cMeta.metal} with ${rune.element} Catalyst Core`,
    creator: `${capShort} Runepunk Foundry`,
    origin: `${k.name}, ${getContinentName(k.continentId)}`,
    creationEraId: 'rune',
    originalOwnerName: `${k.name} Strike Officers`,
    currentOwnerName: `${k.name} Special Runepunk Division`,
    currentLocation: k.capital,
    specialAbilities: [rune.weaponAugment, `Harmonized ${rune.element} micro-discharge for Elite & Master Mortals`],
    combatCapabilities: `Amplifies trained squads by breaching light fortifications and piercing steel plate.`,
    runeIds: [rune.id],
    elementalAffinity: `${rune.name} (${rune.element})`,
    activationRequirements: `Trained Mortal Lv 15+ & ${rune.catalystCost}`,
    limitationsAndWeaknesses: `${rune.weakness}; overcharging strains barrel gaskets without cooling intervals.`,
    energyConsumption: rune.catalystCost,
    historicalSignificance: `Mass-issued during the 1475–1492 AE mobilization escalations across ${getContinentName(k.continentId)}.`,
    associatedKingdomIds: [k.id],
    associatedContinentIds: [k.continentId],
    conditionStatus: 'Active',
  });
  enhIdx++;
}

// 4C. Fill Tiers 3 through 8 dynamically using rich kingdom/empire/continent/titan vaults
const HISTORICAL_EPITHETS = [
  'Sunforge', 'Stormcaller', 'Dawnbreaker', 'Ashveil', 'Ironheart', 'Starweave', 'Frostfang', 'Rootspire',
  'Horizon', 'Equilibrium', 'Valkyrie', 'Chronos', 'Bastion', 'Eclipse', 'Tempest', 'Pyrelight',
  'Sovereign', 'Covenant', 'Monolith', 'Zenith', 'Abyssal', 'Crystalline', 'Aegis', 'Cataclysm',
  'Solstice', 'Boreal', 'Veritas', 'Meridian', 'Ouroboros', 'Celestial', 'Onyx', 'Vanguard',
  'Dominion', 'Galebound', 'Obsidian', 'Sanctuary', 'Nimbus', 'Primordial', 'Arbitration', 'Axiom',
  'Ironwood', 'Prism', 'Brimstone', 'Aurora', 'Sentinel', 'Conclave', 'Leviathan', 'Tectonic',
];

for (const [tierId, cfg] of Object.entries(TIER_DESIGNS)) {
  let idx = 0;
  const tierObj = ARTIFACT_TIER_BY_ID[tierId];
  while (currentTierCount(tierId) < cfg.target) {
    const k = KINGDOMS_DATA[(idx * 7 + tierObj.tierNumber * 5) % KINGDOMS_DATA.length];
    const rune = RUNES_DATA[(idx + tierObj.tierNumber) % RUNES_DATA.length];
    const form = cfg.forms[idx % cfg.forms.length];
    const epithet = HISTORICAL_EPITHETS[(idx * 3 + tierObj.tierNumber * 11) % HISTORICAL_EPITHETS.length];
    const cMeta = CONTINENT_META[k.continentId];
    const capShort = k.capital.split(',')[0].trim();

    const eraId =
      tierId === 'primordial-absolute' || tierId === 'god' || tierId === 'demigod'
        ? 'primordial'
        : tierId === 'saint'
        ? (idx % 2 === 0 ? 'primordial' : 'empire')
        : tierId === 'emperor'
        ? (idx % 3 === 0 ? 'rune' : 'empire')
        : 'rune';

    const span = Math.max(1, tierObj.maxLevel - tierObj.minLevel);
    const lvl = tierObj.minLevel + ((idx * 17) % span);
    const candidateName = `${capShort} ${form[0]} of ${epithet}`;

    if (!usedNames.has(candidateName.toLowerCase())) {
      const hiddenCandidates = LEADERS_DATA.filter((l) => l.isHiddenExistence && l.continentId === k.continentId);
      const ownerObj =
        tierId === 'sovereign'
          ? leaderById.get(k.rulerLeaderId)
          : hiddenCandidates[idx % Math.max(1, hiddenCandidates.length)] || null;

      registerArtifact({
        id: `art-${tierObj.tierNumber}-${idx + 1}`,
        name: candidateName,
        alternateName: `${getContinentName(k.continentId)} ${tierObj.shortName} Relic`,
        tierId,
        powerLevel: lvl,
        categories: [form[1], form[2]],
        appearance: `Crafted of ${cMeta.flavorMaterials[idx % cMeta.flavorMaterials.length]} and inlaid with ancient ${rune.glyph} resonance veins spanning ${tierObj.powerRange}.`,
        materialComposition: cMeta.flavorMaterials[idx % cMeta.flavorMaterials.length],
        creator: eraId === 'primordial' ? `Pre-Accord Master Smiths of ${getContinentName(k.continentId)}` : `${k.name} High Forgemasters`,
        origin: `${k.name}, ${getContinentName(k.continentId)}`,
        creationEraId: eraId,
        originalOwnerId: ownerObj?.id || null,
        originalOwnerName: ownerObj ? ownerObj.name : `Ancient Guardians of ${capShort}`,
        currentOwnerId: eraId === 'rune' && ownerObj ? ownerObj.id : null,
        currentOwnerName:
          tierId === 'primordial-absolute'
            ? 'Sealed Pre-Genesis Sanctuary Vault'
            : ownerObj
            ? `${ownerObj.name} Vault Registry`
            : `${k.name} Sealed Treasury`,
        currentLocation: k.capital,
        specialAbilities: [
          `Unlocks ${tierObj.shortName}-scale ${rune.element} manifestation anchored in ${k.capital}`,
          `Stabilizes continental leyline harmonics against ${rune.counterRuneId ? RUNES_DATA.find(r => r.id === rune.counterRuneId)?.element : 'chaos'} breaches`,
        ],
        combatCapabilities: `Operates strictly within ${tierObj.powerRange} combat thresholds.`,
        runeIds: [rune.id],
        elementalAffinity: `${rune.name} (${rune.element})`,
        activationRequirements: `Requires ${tierObj.shortName} authority (${tierObj.powerRange}) and harmonious ${rune.element} alignment.`,
        limitationsAndWeaknesses: `Bound by universal ${tierObj.shortName} equilibrium; ${rune.weakness} dampens peak output.`,
        energyConsumption: tierObj.tierNumber >= 6 ? 'Deep Continental Leyline Resonance' : rune.catalystCost,
        historicalSignificance: `Guarded inside ${k.name} archives since ${ERA_PERIOD_LABELS[eraId].split('(')[0].trim()} as an anchor of continental deterrence.`,
        associatedKingdomIds: [k.id],
        associatedContinentIds: [k.continentId],
        conditionStatus: tierObj.tierNumber >= 5 ? (idx % 2 === 0 ? 'Sealed' : 'Dormant') : 'Active',
        relatedCharacterIds: ownerObj ? [ownerObj.id] : [],
      });
    }
    idx++;
    if (idx > 600) break;
  }
}

// =========================================================================
// 5. WRITE CLEAN PER-TIER MODULES + INDEX + SYNC CHAPTER ARTIFACT LINKS
// =========================================================================
const artifactsDir = path.join(REPO_ROOT, 'frontend', 'src', 'data', 'artifacts');
fs.mkdirSync(artifactsDir, { recursive: true });

const tierFileMap = {
  mortal: 'tier1Mortal.js',
  'enhanced-mortal': 'tier2EnhancedMortal.js',
  sovereign: 'tier3Sovereign.js',
  emperor: 'tier4Emperor.js',
  saint: 'tier5Saint.js',
  demigod: 'tier6Demigod.js',
  god: 'tier7God.js',
  'primordial-absolute': 'tier8Primordial.js',
};

const exportNames = {
  mortal: 'TIER_1_MORTAL_ARTIFACTS',
  'enhanced-mortal': 'TIER_2_ENHANCED_MORTAL_ARTIFACTS',
  sovereign: 'TIER_3_SOVEREIGN_ARTIFACTS',
  emperor: 'TIER_4_EMPEROR_ARTIFACTS',
  saint: 'TIER_5_SAINT_ARTIFACTS',
  demigod: 'TIER_6_DEMIGOD_ARTIFACTS',
  god: 'TIER_7_GOD_ARTIFACTS',
  'primordial-absolute': 'TIER_8_PRIMORDIAL_ARTIFACTS',
};

for (const [tid, filename] of Object.entries(tierFileMap)) {
  const subset = allArtifacts
    .filter((a) => a.tierId === tid)
    .sort((a, b) => a.powerLevel - b.powerLevel || a.name.localeCompare(b.name));
  const code = `// Auto-compiled canonical ${tid} reliquary slice (${subset.length} unique artifacts)\nexport const ${exportNames[tid]} = ${JSON.stringify(subset, null, 2)};\n`;
  fs.writeFileSync(path.join(artifactsDir, filename), code, 'utf8');
}

const masterArtifactsModule = `import { ARTIFACT_TIERS, ARTIFACT_TIER_BY_ID, ARTIFACT_CATEGORIES, ARTIFACT_STATUSES } from './artifactsSchema.js';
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
`;

fs.writeFileSync(path.join(REPO_ROOT, 'frontend', 'src', 'data', 'artifacts.js'), masterArtifactsModule, 'utf8');

console.log('Built Grand Reliquary total unique artifacts:', allArtifacts.length);
for (const t of ARTIFACT_TIERS) {
  const cnt = currentTierCount(t.id);
  console.log(`  Tier ${t.tierNumber} (${t.shortName}): ${cnt} (min required ${t.minRequiredCount})`);
}
