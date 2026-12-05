/**
 * AETHERIA: CANONICAL WARS, TERRITORIAL CONFLICTS & ACTIVE FRONTLINES DATABASE
 * Single source of truth consumed by WarMapSection, TimelineSection, WorldGraph,
 * KingdomDetailsPage, EmpireDetailsPage, SupremeDetailsPage, ChapterReaderPage, and validateWorldData.
 */

export const WARS_DATA = [
  {
    id: 'war-primordial-elemental',
    name: 'The Great Tectonic Sundering & Elemental Wars',
    eraId: 'primordial',
    startDate: 'c. 8,400 BCE',
    endDate: 'c. 4,000 BCE',
    sortOrder: -8400,
    conflictType: 'Primordial Cataclysm & Titan Conflict',
    status: 'Concluded (Sealed Covenant)',
    verificationStatus: 'Legendary',
    isActive: false,
    continentIds: ['solaria', 'kaelros', 'virendra', 'ashenfell', 'nadirah', 'umbralis', 'aethelheim'],
    participatingKingdomIds: ['k-aeth-1', 'k-ash-1', 'k-vir-1', 'k-kael-1', 'k-umb-1', 'k-nad-1', 'k-sol-1'],
    participatingEmpireIds: [],
    commanderIds: ['hid-3', 'hid-ash', 'hid-vir', 'tr-vir-1', 'hid-kael', 'hid-nad', 'hid-1', 'hid-2'],
    runeIds: ['ignis-prime', 'cryo-frostfang', 'zephyr-tempest', 'terra-monolith', 'lux-celestia', 'umbra-abyss'],
    keyBattles: [
      'War of Amber & Rot (~5,800 BCE: Silveth-Aer vs Mycelior the Deep-Mind)',
      'First Trench Containment Pact (~4,100 BCE: Sealing of The Primordial Void Leviathan)',
      'Frost-Magma Clash (~5,200 BCE: Ymir-Vane vs Northern Magma Drakes)',
    ],
    militaryStrengthComparison: 'Inapplicable to mortal armies — waged directly between God, Demigod, Saint, and Primordial titans.',
    casualtyEstimate: 'Uncounted prehistoric beast lineages; continental Pangaean shelf ruptured.',
    territorialChanges: 'Single Pangaean supercontinent fractured into the seven sovereign landmasses of Aetheria.',
    outcome: 'Stalemate / Cosmic Equilibrium Covenant of 4,000 BCE',
    winners: ['Cosmic Equilibrium (Ouroboros Genesis Cycle)', 'Surface Biosphere (Silveth-Aer)'],
    losers: ['Unbounded Abyssal Overflow (Mycelior & Void Leviathan Sealed)'],
    majorConsequences:
      'Drove dormant titans into crustal vents, trenches, and orbits, establishing the subterranean leylines later mined for modern runes.',
    historicalSignificance:
      'Foundation event separating mythical pre-history from organized human kingdoms and defining all continent biomes.',
  },
  {
    id: 'war-first-era-schism',
    name: 'The First Era Betrayal & Oath of the 49 Supremes',
    eraId: 'empire',
    startDate: 'c. 2,780 BCE',
    endDate: 'c. 2,750 BCE',
    sortOrder: -2750,
    conflictType: 'Internal Schism & Arcane Purge',
    status: 'Concluded (Census Redacted)',
    verificationStatus: 'Disputed',
    isActive: false,
    continentIds: ['aethelheim', 'umbralis'],
    participatingKingdomIds: ['k-aeth-1', 'k-aeth-4', 'k-umb-1', 'k-umb-2'],
    participatingEmpireIds: ['emp-aethelheim', 'emp-umbralis'],
    commanderIds: ['tr-aeth-2', 'tr-aeth-4', 'tr-umb-2', 'tr-umb-6'],
    runeIds: ['lux-celestia', 'umbra-abyss', 'terra-monolith'],
    keyBattles: [
      'Siege of the First Starlight Ring Anchor',
      'Obsidian Carving Purge beneath Nox-Eternal',
    ],
    militaryStrengthComparison: 'Astraveth Prismatic Arbiters & Ring Guardians vs Dissident Umbral Void Scribes.',
    casualtyEstimate: 'Multiple early Saint and Demigod bloodlines slain or driven into eternal dormancy.',
    territorialChanges: 'Split institutional cosmology between Zenith Spire orthodoxy and Nox-Eternal crypt archives.',
    outcome: 'Pyrrhic Orthodox Victory (Noxmourn inscriptions censored)',
    winners: ['High Supreme Assembly Predecessors'],
    losers: ['Purged First-Era Dissident Lineages'],
    majorConsequences:
      'Birth of Halo Monolith spell-cancellation wards and ideological feud between Astraveth and Noxmourn lasting into 1492 AE.',
    historicalSignificance:
      'Preserved across the Halo Monolith vaults beneath Astraveth (examined by High Scholar Aurelia Sunforge and Aetherion-Zero in Chapters 1–3, 1492 AE) while parallel fissure seals stir inside Nox-Eternal.',
  },
  {
    id: 'war-three-thrones',
    name: 'The War of Three Thrones',
    eraId: 'empire',
    startDate: '1,800 BCE',
    endDate: '750 BCE',
    sortOrder: -1800,
    conflictType: 'Total Continental Imperial Consolidation',
    status: 'Concluded (138 Dynasties Extinct)',
    verificationStatus: 'Confirmed',
    isActive: false,
    continentIds: ['solaria', 'kaelros', 'virendra', 'ashenfell', 'umbralis', 'nadirah', 'aethelheim'],
    participatingKingdomIds: ['k-sol-1', 'k-sol-4', 'k-ash-1', 'k-ash-2', 'k-kael-1', 'k-umb-4', 'k-nad-4'],
    participatingEmpireIds: ['emp-solaria', 'emp-ashenfell', 'emp-kaelros'],
    commanderIds: ['tr-sol-2', 'tr-sol-6', 'tr-ash-5', 'tr-kael-2', 'tr-kael-6'],
    runeIds: ['lux-celestia', 'ignis-prime', 'cryo-frostfang', 'terra-monolith'],
    keyBattles: [
      'Siege of Sunken Slag (~1,050 BCE)',
      'Defense of the Veritas Republican Wall (~940 BCE)',
      'Frost-Iron Convergence across the Boreal Fjord Pass',
    ],
    militaryStrengthComparison: '190 Pre-Treaty City-States & Triple Imperial Blocs clashing over solar quartz and deep ores.',
    casualtyEstimate: 'Millions across a millennium; 138 sovereign royal houses permanently extinguished (`Status: Extinct`).',
    territorialChanges: 'Consolidated 190 fragmented realms down to the exact 52 Sovereign Kingdoms extant in 1492 AE.',
    outcome: 'Ceasefire & 52-Kingdom Boundary Stabilization (750 BCE)',
    winners: ['Surviving 52 Sovereign Kingdoms & Seven Continental Hegemonies'],
    losers: ['138 Extinguished Dynastic Kingdoms'],
    majorConsequences:
      'Forged constitutional charters in Veritas and Nimbus while entrenching fortified frontier mistrust between Vulkrath and Zarathune.',
    historicalSignificance:
      'Single deadliest mortal-era geopolitical restructuring in recorded Aetherian history prior to the 1492 AE war.',
  },
  {
    id: 'war-aegis-flashpoints',
    name: 'The Pre-War Flashpoints & Aegis Siege',
    eraId: 'rune',
    startDate: '1475 AE',
    endDate: '1489 AE',
    sortOrder: 1475,
    conflictType: 'Covert Regicides, Naval Piracy & Siege Escalation',
    status: 'Escalated into 5th Continental War',
    verificationStatus: 'Confirmed',
    isActive: false,
    continentIds: ['umbralis', 'solaria', 'ashenfell', 'nadirah', 'virendra'],
    participatingKingdomIds: ['k-umb-3', 'k-sol-8', 'k-nad-6', 'k-ash-1', 'k-vir-3'],
    participatingEmpireIds: ['emp-umbralis', 'emp-ashenfell', 'emp-nadirah'],
    commanderIds: ['ldr-umb-3', 'ldr-sol-8', 'ldr-nad-6', 'ldr-ash-1', 'ldr-vir-3'],
    runeIds: ['umbra-abyss', 'ignis-prime', 'zephyr-tempest', 'terra-monolith'],
    keyBattles: [
      'Thirty-Day Aegis Wall Bombardment (Gideon Ironheart vs Vulcanus Siege Batteries)',
      'The Three Midnight Regicides (Master Zarek Nightstalker)',
      'Corsair Hijacking of the Zarathune Flagship (Captain Vivienne Du Pont)',
    ],
    militaryStrengthComparison: 'Covert Noxmourn Veil Cells & Vulcanus Siege Regiments testing Treaty boundaries.',
    casualtyEstimate: 'Three assassinated foreign monarchs (`Status: Deceased`); ~22,000 frontier garrison losses.',
    territorialChanges: 'De facto militarization of the Aegis Wall and cessation of Solaria-Vulkrath border trade treaties.',
    outcome: 'Shattered the 860 AE Supreme Assembly Deterrence Pact',
    winners: ['Tactical Advantage to Vulkrath & Noxmourn Shadow Bloc'],
    losers: ['Three Destabilized Sovereign Courts'],
    majorConsequences:
      'Provoked pan-continental rearmament, dreadnought mobilization, and Arch-Marshal Vorak’s fusion into his basalt exo-frame.',
    historicalSignificance: 'Immediate geopolitical fuse igniting the 1492 AE 5th Continental War.',
  },
  {
    id: 'war-5th-continental',
    name: 'The 5th Continental War',
    eraId: 'rune',
    startDate: '1492 AE',
    endDate: 'Ongoing (Present Theater)',
    sortOrder: 1492,
    conflictType: 'Global Multi-Theater Runepunk World War',
    status: 'ACTIVE GLOBAL WAR (CRITICAL)',
    verificationStatus: 'Confirmed',
    isActive: true,
    continentIds: ['solaria', 'kaelros', 'virendra', 'ashenfell', 'nadirah', 'umbralis', 'aethelheim'],
    participatingKingdomIds: [
      'k-sol-1', 'k-sol-2', 'k-sol-6', 'k-sol-8',
      'k-ash-1', 'k-ash-3', 'k-ash-7',
      'k-vir-1', 'k-vir-5',
      'k-nad-1', 'k-kael-5', 'k-kael-7',
      'k-umb-1', 'k-umb-2', 'k-aeth-1', 'k-aeth-6'
    ],
    participatingEmpireIds: [
      'emp-solaria', 'emp-ashenfell', 'emp-virendra',
      'emp-nadirah', 'emp-kaelros', 'emp-umbralis', 'emp-aethelheim'
    ],
    commanderIds: [
      'ldr-sol-1', 'ldr-sol-2', 'ldr-sol-6', 'ldr-ash-1',
      'ldr-vir-1', 'ldr-vir-5', 'ldr-nad-1', 'ldr-kael-1',
      'ldr-umb-1', 'ldr-umb-2', 'ldr-aeth-1', 'ldr-aeth-6'
    ],
    runeIds: ['ignis-prime', 'lux-celestia', 'zephyr-tempest', 'cryo-frostfang', 'terra-monolith', 'umbra-abyss'],
    keyBattles: [
      'Siege of the Sunken Trench of Zarathune (Chapter 1 Bastion Assault)',
      'Cloud-Sea Engagement over Aetherion (Chapter 3: 7th Fleet Tempest Ambush)',
      'Yggdrasis Root-Canopy Frontier Skirmishes',
      'Nox-Eternal Primordial Gateway Incursion Breach (Chapter 2)',
      'Astraveth Astral Straits Subterranean Drill Clash',
    ],
    militaryStrengthComparison: 'All 7 Continental Imperial Coalitions & 52 Sovereign Kingdoms partially or fully mobilized.',
    casualtyEstimate: '17,200+ documented frontline troops & war-beasts, 8+ Sky-Dreadnoughts, 6 Reality-Anchor Spires damaged.',
    territorialChanges: 'Contested outer trenches below Aethelgard; strained aerial supply lanes across Aetherion.',
    outcome: 'UNDECIDED — Active 1492 AE Military Theater',
    winners: ['Undecided'],
    losers: ['Undecided'],
    majorConsequences:
      'Massive orbital and trench mana discharge is destablizing Astraveth’s Reality Anchors and triggering Primordial Gateway tremors.',
    historicalSignificance:
      'Central present-day conflict of OneWar / Aetheria spanning Chapters 1–3 and threatening Era IV prophetic convergence.',
  },
  {
    id: 'war-ascension-convergence',
    name: 'Prophesied Convergence & Trial of Ouroboros',
    eraId: 'ascension',
    startDate: 'Post-1492 AE (Forecast)',
    endDate: 'Unresolved Horizon',
    sortOrder: 1600,
    conflictType: 'Prophetic Existential & Planar War',
    status: 'PROPHETIC FORECAST • UNRESOLVED',
    verificationStatus: 'Prophetic',
    isActive: false,
    continentIds: ['aethelheim', 'umbralis', 'solaria', 'ashenfell', 'virendra', 'kaelros', 'nadirah'],
    participatingKingdomIds: ['k-aeth-1', 'k-aeth-2', 'k-umb-1', 'k-sol-2', 'k-ash-1', 'k-vir-1', 'k-kael-1'],
    participatingEmpireIds: ['emp-aethelheim', 'emp-umbralis', 'emp-solaria'],
    commanderIds: ['ldr-aeth-1', 'ldr-aeth-2', 'ldr-sol-2', 'ldr-umb-1', 'hid-3', 'tr-aeth-1'],
    runeIds: ['lux-celestia', 'umbra-abyss', 'ignis-prime', 'cryo-frostfang', 'zephyr-tempest', 'terra-monolith'],
    keyBattles: [
      'Forecast: Breach of the 7th Sovereign Pillar Anchor',
      'Forecast: Conditional Awakening of Mantle & Abyssal Titans',
      'Forecast: Six-Element Convergence vs World Unmaking Cycle',
    ],
    militaryStrengthComparison: 'Combined Planetary Sovereign Coalitions vs Awakened/Resurrecting Non-Mortal Existences.',
    casualtyEstimate: 'Unquantified — spans theoretical salvation or planetary biosphere reset.',
    territorialChanges: 'Conditional depending on resolution of the Ouroboros Genesis Accord.',
    outcome: 'Wholly Unwritten Future Horizon',
    winners: ['Unresolved'],
    losers: ['Unresolved'],
    majorConsequences:
      'Determines whether Aetheria achieves post-runepunk Six-Element Ascension or undergoes cosmic reset.',
    historicalSignificance:
      'Prophetic endpoint projected from Morrgath Voidlord’s Astral Prism telemetry and Noxmourn obsidian inscriptions.',
  },
];

export const ACTIVE_FRONTLINES_DATA = [
  {
    id: 'front-1',
    warId: 'war-5th-continental',
    code: 'SEC-01',
    continentId: 'solaria',
    theater: 'Zarathune Heartland',
    region: 'The Sunken Trench of Zarathune',
    date: '1492 AE (Prologue Flashpoint)',
    type: 'Siege Warfare',
    category: 'siege',
    intensity: 'CRITICAL',
    belligerents: 'Zarathune Imperial Guard vs Vulkrath Forge Legions',
    belligerentKingdomIds: ['k-sol-1', 'k-sol-2', 'k-ash-1', 'k-ash-7'],
    belligerentEmpireIds: ['emp-solaria', 'emp-ashenfell'],
    commanderIds: ['ldr-sol-2', 'ldr-sol-1', 'ldr-ash-1', 'ldr-ash-7'],
    runeIds: ['ignis-prime', 'lux-celestia'],
    chapterIds: [1],
    casualtyEstimate: '14,000 Armored Infantry & 3 Mechanized Steam Crawlers',
    territorialImpact: 'Outer sunken trench perimeters below Aethelgard contested; eastern ridge held.',
    strategicImportance: 'Controls primary geothermal crystal refinery grid & Sol-Quartz aqueducts below Aethelgard.',
    coords: { x: 34, y: 39 },
  },
  {
    id: 'front-2',
    warId: 'war-5th-continental',
    code: 'AIR-02',
    continentId: 'nadirah',
    theater: 'Aetherion Sky-Realm',
    region: 'Aetherion Sky Archipelago',
    date: '1492 AE (Ongoing Campaign)',
    type: 'Dreadnought Battle',
    category: 'aerial',
    intensity: 'SEVERE',
    belligerents: 'High Captains Union & Zarathune 7th Fleet vs Frosthollow Leviathan Clan',
    belligerentKingdomIds: ['k-nad-1', 'k-sol-6', 'k-kael-5', 'k-kael-7'],
    belligerentEmpireIds: ['emp-nadirah', 'emp-kaelros', 'emp-solaria'],
    commanderIds: ['ldr-nad-1', 'ldr-sol-6', 'ldr-kael-5', 'tr-nad-10'],
    runeIds: ['zephyr-tempest', 'cryo-frostfang'],
    chapterIds: [3],
    casualtyEstimate: '8 Sky-Dreadnought Vessels Damaged/Lost',
    territorialImpact: 'Upper jetstream blockade along Continental Airway Alpha.',
    strategicImportance: 'Dominance over anti-gravity trade arteries linking Aetherion sky-docks and northern fjords.',
    coords: { x: 72, y: 24 },
  },
  {
    id: 'front-3',
    warId: 'war-5th-continental',
    code: 'COV-03',
    continentId: 'umbralis',
    theater: 'Noxmourn Depths',
    region: 'Noxmourn Void Chasm',
    date: '1492 AE (Chapter 1 Breach)',
    type: 'Espionage Breach',
    category: 'espionage',
    intensity: 'COVERT',
    belligerents: 'Shadow Cabinet vs Celestial Paladins',
    belligerentKingdomIds: ['k-umb-1', 'k-umb-2', 'k-aeth-6'],
    belligerentEmpireIds: ['emp-umbralis', 'emp-aethelheim'],
    commanderIds: ['ldr-umb-1', 'ldr-umb-2', 'ldr-aeth-6'],
    runeIds: ['umbra-abyss', 'lux-celestia'],
    chapterIds: [2],
    casualtyEstimate: 'Covert Operations Unquantified',
    territorialImpact: 'Primordial Gateway matrix beneath Nox-Eternal autonomously rewriting seal glyphs.',
    strategicImportance: 'Prevents premature breach of the 7th Primordial Anchor and Void Leviathan seal.',
    coords: { x: 20, y: 69 },
  },
  {
    id: 'front-4',
    warId: 'war-5th-continental',
    code: 'CAN-04',
    continentId: 'virendra',
    theater: 'Thornwyld Frontier',
    region: 'Thornwyld Root-Canopy Border',
    date: '1492 AE (Prologue–Current)',
    type: 'Siege Warfare',
    category: 'siege',
    intensity: 'CRITICAL',
    belligerents: 'Great Canopy Dominion vs Ashen Syndicate Heavy Ironclads',
    belligerentKingdomIds: ['k-vir-1', 'k-vir-5', 'k-ash-1', 'k-ash-3'],
    belligerentEmpireIds: ['emp-virendra', 'emp-ashenfell'],
    commanderIds: ['ldr-vir-1', 'ldr-vir-5', 'ldr-ash-3'],
    runeIds: ['terra-monolith', 'zephyr-tempest', 'ignis-prime'],
    chapterIds: [1],
    casualtyEstimate: '3,200 War-Beasts & 18 Steam-Dreadnoughts',
    territorialImpact: 'Eastern canopy ridge fortified by Ranger General Sylvia Windrunner’s vanguard.',
    strategicImportance: 'Protects the sacred Yggdrasis taproots from toxic industrial slag defoliation.',
    coords: { x: 54, y: 58 },
  },
  {
    id: 'front-5',
    warId: 'war-5th-continental',
    code: 'STR-05',
    continentId: 'aethelheim',
    theater: 'Astraveth Straits',
    region: 'Astraveth Astral Straits',
    date: '1492 AE (Active Blockade)',
    type: 'Naval Clash',
    category: 'naval',
    intensity: 'ACTIVE',
    belligerents: 'Celestial Ascendancy Armada vs Noxmourn Subterranean Drill Fleet',
    belligerentKingdomIds: ['k-aeth-1', 'k-aeth-6', 'k-umb-2', 'k-umb-5'],
    belligerentEmpireIds: ['emp-aethelheim', 'emp-umbralis'],
    commanderIds: ['ldr-aeth-1', 'ldr-aeth-6', 'ldr-umb-5'],
    runeIds: ['lux-celestia', 'umbra-abyss'],
    chapterIds: [],
    casualtyEstimate: '6 Reality-Anchor Spires Damaged',
    territorialImpact: 'Outer sea-strait cordon enforcing 860 AE treaty exclusion zone.',
    strategicImportance: 'Prevents void-matter corruption of Zenith Spire and Astraveth’s Starlight Rings.',
    coords: { x: 80, y: 71 },
  },
];

export function getWarById(id) {
  return WARS_DATA.find((w) => w.id === id) || null;
}

export function getWarsByContinent(continentId) {
  return WARS_DATA.filter((w) => w.continentIds.includes(continentId));
}

export function getWarsByKingdom(kingdomId) {
  return WARS_DATA.filter((w) => w.participatingKingdomIds.includes(kingdomId));
}

export function getWarsByEmpire(empireId) {
  return WARS_DATA.filter((w) => w.participatingEmpireIds.includes(empireId));
}

export function getWarsByCharacter(leaderId) {
  return WARS_DATA.filter((w) => w.commanderIds.includes(leaderId));
}

export function getWarsByRune(runeId) {
  return WARS_DATA.filter((w) => w.runeIds.includes(runeId));
}

export function getFrontlinesByWar(warId) {
  return ACTIVE_FRONTLINES_DATA.filter((f) => f.warId === warId);
}

export function getFrontlinesByKingdom(kingdomId) {
  return ACTIVE_FRONTLINES_DATA.filter((f) => f.belligerentKingdomIds.includes(kingdomId));
}

export function getFrontlinesByCharacter(leaderId) {
  return ACTIVE_FRONTLINES_DATA.filter((f) => f.commanderIds.includes(leaderId));
}
