/**
 * Royal Armories, Imperial Arsenals, Ancient Vaults & Forging Civilizations of Aetheria.
 * Canonical historical registry detailing when, where, why, and how the master arsenals
 * across all seven continents were established and maintained into 1492 AE.
 */

export const ARMORIES_DATA = [
  {
    id: 'arm-sol-aethelgard',
    name: 'Aethelgard Solar Forge & Crown Vault',
    alternateNames: ['Hall of Radiant Anvils', 'The Caesarion Arsenal'],
    category: 'Royal Armory',
    continentId: 'solaria',
    kingdomId: 'k-sol-1',
    location: 'Basalt Undercroft beneath Dawn Citadel, Aethelgard',
    foundedDate: 'c. 3,120 BCE',
    foundedEraId: 'empire',
    dateType: 'Estimated Period',
    founderName: 'First Solar Sovereign Cassian Valerius',
    founderEntityId: 'tr-sol-1',
    forgingCivilization: 'Early Valerius Solar Guilds of Zarathune',
    purpose:
      'Constructed to centralize sun-forged halberds, banner-staves, and Lux-capacitor crowns for the nascent Solar Imperial Hegemony during Era II river-basin unifications.',
    constructionMethod:
      'Vaulted gold-veined white marble arched over focused heliostat shafts that channel zenith sunlight sixty meters underground onto meteoric electrum-steel anvils.',
    forgingSecrets:
      'Sun-quenched alloy tempering in liquid amber-oil followed by synchronized tri-choir Lux-Celestia harmonic etching.',
    historicalSignificance:
      'Supplied the Vanguard Regiments through the War of Three Thrones (1,800–750 BCE) and remains the ceremonial vault where every Crown Heir draws their investiture blade.',
    currentCondition: 'Operational (Heavily Fortified & Open to Royal Artificers)',
    keeperTitle: 'Grand Solar Forge-Master',
    keeperLeaderId: 'ldr-sol-1',
    primaryRuneIds: ['lux-celestia', 'terra-monolith'],
    notableWarIds: ['war-three-thrones', 'war-aegis-flashpoints', 'war-5th-continental'],
    signatureArtifactIds: ['art-ldr-ldr-sol-1', 'art-emp-sol-dawn-scepter', 'art-ldr-ldr-sol-2'],
  },
  {
    id: 'arm-sol-veritas',
    name: 'Veritas Gunsmith Charter Foundries',
    alternateNames: ['The Ballot-Bore Proofhouse', 'Bastion Calibrator Works'],
    category: 'Industrial Foundry',
    continentId: 'solaria',
    kingdomId: 'k-sol-4',
    location: 'Lower Canal Foundry Ward, Veritas City & Iron Aegis Rim',
    foundedDate: '614 AE',
    foundedEraId: 'rune',
    dateType: 'Confirmed',
    founderName: 'First Guild-Chancellor Marcus Aurelius of Veritas',
    founderEntityId: null,
    forgingCivilization: 'Veritas Republican Artificer Syndicates',
    purpose:
      'Established to break imperial monopoly over rune-edged steel by standardizing precision flintlock receivers, chamber-seals, and interchangeable runic capacitor barrels.',
    constructionMethod:
      'Waterwheel-driven hydraulic drop-hammers housed in reinforced slate-brick halls lined with acoustic dampeners and Terra-Monolith blast baffles.',
    forgingSecrets:
      'Standardized micrometer rifling paired with modular cartridge sleeves etched for rapid Lux-ignis discharge without mage-bloodlines.',
    historicalSignificance:
      'Equipped the garrison defenders during the Aegis Frontier Flashpoints (1475–1489 AE) and anchors Zarathune’s republic defense pacts in 1492 AE.',
    currentCondition: 'Operational (Peak Three-Shift Wartime Production)',
    keeperTitle: 'Chancellor of the Proofhouse',
    keeperLeaderId: 'ldr-sol-4',
    primaryRuneIds: ['lux-celestia', 'ignis-prime'],
    notableWarIds: ['war-aegis-flashpoints', 'war-5th-continental'],
    signatureArtifactIds: ['art-enh-nullified-carbine', 'art-ldr-ldr-sol-4', 'art-ldr-ldr-sol-8'],
  },
  {
    id: 'arm-kael-frostspire',
    name: 'Frostspire Geothermal Dreadnought Anvils',
    alternateNames: ['The Heart-Caldera Smithy', 'Glacial Moot Repository'],
    category: 'Imperial Arsenal',
    continentId: 'kaelros',
    kingdomId: 'k-kael-1',
    location: 'Magma-Vented Sub-Glacial Cavern, Frostspire Hold',
    foundedDate: 'c. 2,940 BCE',
    foundedEraId: 'empire',
    dateType: 'Estimated Period',
    founderName: 'Ancestor-Jarl Skaldor Ice-Blood',
    founderEntityId: 'tr-kael-1',
    forgingCivilization: 'Archaic Fjord Rune-Smith Clans',
    purpose:
      'Built over a volcanic vent beneath permanent blue glacier ice so Kaelros Jarls could forge extreme-thermal-shock cleavers, icebreaker prows, and Cryo-locked plate.',
    constructionMethod:
      'Columnar black basalt ribs wedged directly into living glacial walls, alternating magma crucibles with deep permafrost brine quenching wells.',
    forgingSecrets:
      'Dual-phase thermal shock hardening: blade cores are hammered at volcanic white heat and quenched instantly in pressurized liquid brine saturated with Cryo-Frostfang shards.',
    historicalSignificance:
      'Produces the hull ribs for Frosthollow’s northern dreadnought fleets and preserves ancestral oath-axes dating back to the early Jarl Moot treaties.',
    currentCondition: 'Operational (Geothermal Vents Stoked for Polar Armada)',
    keeperTitle: 'High Jarl’s Runesmith Elder',
    keeperLeaderId: 'ldr-kael-1',
    primaryRuneIds: ['cryo-frostfang', 'ignis-prime'],
    notableWarIds: ['war-three-thrones', 'war-5th-continental'],
    signatureArtifactIds: ['art-ldr-ldr-kael-1', 'art-ldr-ldr-kael-3', 'art-ldr-ldr-kael-6'],
  },
  {
    id: 'arm-kael-thunderhold',
    name: 'Thunderhold Storm-Brine Vaults',
    alternateNames: ['The Deep Fjord Anchor-Hall', 'Keel-Binder Cisterns'],
    category: 'Royal Armory',
    continentId: 'kaelros',
    kingdomId: 'k-kael-3',
    location: 'Tidal Cliff Locks beneath Thunderhold Chasm',
    foundedDate: '842 AE',
    foundedEraId: 'rune',
    dateType: 'Confirmed',
    founderName: 'Jarless Brynhild Storm-Oar',
    founderEntityId: null,
    forgingCivilization: 'Northern Maritime Confederations',
    purpose:
      'Created to house lightning-grounded harpoon batteries, anti-leviathan grappling chains, and sea-ice ramming rams guarding the stormy straits.',
    constructionMethod:
      'Floodgate-controlled sea caves bolted with copper-clad lightning arrestor pylons running from mountain ridge down into saltwater quenching basins.',
    forgingSecrets:
      'Salt-electroplated ironwood hafting bound with storm-charged Zephyr coils.',
    historicalSignificance:
      'Protects the arctic sea lanes leading toward the Sunken Trench perimeter and retrofits Stormhaven convoy escorts in 1492 AE.',
    currentCondition: 'Operational (On Fleet Alert Status)',
    keeperTitle: 'Chasm Quartermaster',
    keeperLeaderId: 'ldr-kael-3',
    primaryRuneIds: ['cryo-frostfang', 'zephyr-tempest'],
    notableWarIds: ['war-aegis-flashpoints', 'war-5th-continental'],
    signatureArtifactIds: ['art-ldr-ldr-kael-7', 'art-ldr-ldr-kael-5', 'art-ldr-ldr-kael-8'],
  },
  {
    id: 'arm-vir-yggdrasis',
    name: 'Yggdrasis Root-Conservatory & Seed-Vault',
    alternateNames: ['The Living Heartwood Arsenal', 'Canopy Bastion Reliquary'],
    category: 'Royal Armory',
    continentId: 'virendra',
    kingdomId: 'k-vir-1',
    location: 'Spiral Trunk Chambers, Three Miles Within Yggdrasis',
    foundedDate: 'c. 3,450 BCE',
    foundedEraId: 'empire',
    dateType: 'Estimated Period',
    founderName: 'First Arch-Druidess Elowen of the Seven Oaks',
    founderEntityId: 'tr-vir-1',
    forgingCivilization: 'Bio-Arcane Canopy Weavers of Thornwyld',
    purpose:
      'Grown rather than quarried so Thornwyld’s rulers could cultivate living ironwood staves, symbiotic spore-blades, and self-repairing treant siege-armor without open-pit mining.',
    constructionMethod:
      'Concentric chambers coaxed out of fossilized world-tree heartwood infused with mineral-rich sap channels and Terra-Monolith crystal nodules.',
    forgingSecrets:
      'Sap-grafting metallurgy where bronze and runic silver ingots are suspended in nutrient resin until living ironwood fibers interlace every grain boundary.',
    historicalSignificance:
      'Houses the ancient Sylvan staves of the Seven Oaks and supplies spore-immune scouts defending the western borders.',
    currentCondition: 'Operational (Self-Regenerating Living Chambers)',
    keeperTitle: 'Keeper of the Heartwood Sap',
    keeperLeaderId: 'ldr-vir-1',
    primaryRuneIds: ['terra-monolith', 'zephyr-tempest'],
    notableWarIds: ['war-three-thrones', 'war-5th-continental'],
    signatureArtifactIds: ['art-ldr-ldr-vir-1', 'art-ldr-ldr-vir-2', 'art-ldr-ldr-vir-5'],
  },
  {
    id: 'arm-vir-rootvault',
    name: 'Root-Bastion Sub-Soil Petrifaction Crypt',
    alternateNames: ['Amber-Husk Repository', 'The Stone-Bark Reliquary'],
    category: 'Ancient Vault',
    continentId: 'virendra',
    kingdomId: 'k-vir-7',
    location: 'Deep Taproot Caverns beneath Root Sanctuary',
    foundedDate: 'c. 4,600 BCE',
    foundedEraId: 'primordial',
    dateType: 'Estimated Period',
    founderName: 'Pre-Empire Root-Elders & Stone-Dryad Covenants',
    founderEntityId: 'tr-vir-3',
    forgingCivilization: 'Archaic Thornwyld Mycelial Builders',
    purpose:
      'Sealed deep beneath magma-free limestone to isolate unstable bio-cursed blades and Era I Amber-Petrified talismans away from surface forests.',
    constructionMethod:
      'Petrifaction-calcified root arches poured with translucent tree-amber bricks that arrest necrotic rot and freeze magical decay.',
    forgingSecrets:
      'Amber compression sealing over Terra-Monolith tectonic cores, preserving volatile Era I flora toxins in inert stasis.',
    historicalSignificance:
      'Contains both ancient Sylvan guardian relics and contraband blight-weapons confiscated across three millennia.',
    currentCondition: 'Partially Sealed (Monitored by Root-Bastion Theocracy)',
    keeperTitle: 'First Root-Warden',
    keeperLeaderId: 'ldr-vir-7',
    primaryRuneIds: ['terra-monolith', 'umbra-abyss'],
    notableWarIds: ['war-primordial-elemental', 'war-three-thrones', 'war-aegis-flashpoints'],
    signatureArtifactIds: ['art-ldr-ldr-vir-7', 'art-ldr-ldr-vir-4', 'art-ldr-ldr-vir-3'],
  },
  {
    id: 'arm-ash-vulcanus',
    name: 'Vulcanus Blast Citadels & Crucible Ring',
    alternateNames: ['The Caldera War-Foundries', 'Iron Imperium Prime Forge'],
    category: 'Imperial Arsenal',
    continentId: 'ashenfell',
    kingdomId: 'k-ash-1',
    location: 'Outer Magma Dike Ring, Vulcanus Citadel',
    foundedDate: 'c. 2,890 BCE',
    foundedEraId: 'empire',
    dateType: 'Estimated Period',
    founderName: 'First Forge-Emperor Kaldris the Unmelted',
    founderEntityId: 'tr-ash-1',
    forgingCivilization: 'High Ashen Syndicate Forge-Lords',
    purpose:
      'Engineered to smelt meteoric tungsten-basalt into dreadnought cannon barrels, siege-mauls, and thermal artillery for total continental mobilization.',
    constructionMethod:
      'Tiered black basalt blast-rings straddling active lava fissures, ventilated by 90-meter chimney stacks etched with Ignis containment matrices.',
    forgingSecrets:
      'Pressurized slag-skimming inside magma-heated ceramic bells, layering tungsten steel over hollow Ignis-Prime pressure capillaries.',
    historicalSignificance:
      'Exports or smuggles heavy munitions to all seven continents and serves as the heart of the 1492 AE Ashen war machine.',
    currentCondition: 'Operational (Running at 114% Wartime Quota)',
    keeperTitle: 'Supreme Forge-Marshal',
    keeperLeaderId: 'ldr-ash-1',
    primaryRuneIds: ['ignis-prime', 'terra-monolith'],
    notableWarIds: ['war-first-era-schism', 'war-three-thrones', 'war-aegis-flashpoints', 'war-5th-continental'],
    signatureArtifactIds: ['art-ldr-ldr-ash-1', 'art-ldr-ldr-ash-2', 'art-enh-ignition-boilers'],
  },
  {
    id: 'arm-ash-emberfall',
    name: 'Emberfall Steam & Pyre Ordinance Works',
    alternateNames: ['Salt-Spire Munitions Bastion', 'The Black-Powder Deep'],
    category: 'Industrial Foundry',
    continentId: 'ashenfell',
    kingdomId: 'k-ash-2',
    location: 'Cinder Flats Rail Terminus, Emberfall Works',
    foundedDate: '1088 AE',
    foundedEraId: 'rune',
    dateType: 'Confirmed',
    founderName: 'Ordinance Council of Emberfall & Black-Powder Hold',
    founderEntityId: null,
    forgingCivilization: 'Era III Vulkrath Industrial Cartels',
    purpose:
      'Built to mass-produce standardized steam-boiler cores, thermobaric shells, and rail-mounted mortar tubes decoupled from slow artisan guilds.',
    constructionMethod:
      'Riveted cast-iron sheds connected by elevated rail trestles above armored subterranean powder magazines.',
    forgingSecrets:
      'Sulfur-nitrified black-salt compression cakes stabilized inside double-jacketed brass primers.',
    historicalSignificance:
      'Equipped the southern mechanized columns during the Aegis Flashpoints and supplies the 1492 AE Vulcanus expeditionary brigades.',
    currentCondition: 'Operational (Subject to Espionage Lockdowns)',
    keeperTitle: 'Director of Munitions Assembly',
    keeperLeaderId: 'ldr-ash-2',
    primaryRuneIds: ['ignis-prime', 'zephyr-tempest'],
    notableWarIds: ['war-aegis-flashpoints', 'war-5th-continental'],
    signatureArtifactIds: ['art-ldr-ldr-ash-5', 'art-ldr-ldr-ash-6', 'art-enh-war-relay-plates'],
  },
  {
    id: 'arm-nad-aeronadir',
    name: 'Aero-Nadir Admiralty Cloud-Shipyards',
    alternateNames: ['The Tethered Sky-Docks', 'High Stratosphere Arsenal'],
    category: 'Imperial Arsenal',
    continentId: 'nadirah',
    kingdomId: 'k-nad-1',
    location: 'Hanging Drydocks suspended under Aero-Nadir Apex',
    foundedDate: '124 AE',
    foundedEraId: 'rune',
    dateType: 'Confirmed',
    founderName: 'First Sky-Marshal Harun Al-Nadir',
    founderEntityId: 'tr-nad-1',
    forgingCivilization: 'High Sky-Fleet Cloud-Wrights',
    purpose:
      'Erected to anchor floating island buoyancy keels, Zephyr broadside lances, and sky-barge capacitor rings above the storm layers.',
    constructionMethod:
      'Inverted keel gantries bolted beneath lodestone cliff undersides using braided brass suspension cables and anti-gravity trim rings.',
    forgingSecrets:
      'Feather-light titanium-aerogel lamination tempered in high-altitude lightning discharges so warships shed ice and wind shear.',
    historicalSignificance:
      'Maintains Aetherion’s atmospheric dominance in 1492 AE and services the customs skiffs and sky-fleets featured in Arc II.',
    currentCondition: 'Operational (Overhauled for Fifth Continental Air Blockade)',
    keeperTitle: 'Grand Admiralty Yardmaster',
    keeperLeaderId: 'ldr-nad-1',
    primaryRuneIds: ['zephyr-tempest', 'lux-celestia'],
    notableWarIds: ['war-aegis-flashpoints', 'war-5th-continental'],
    signatureArtifactIds: ['art-ldr-ldr-nad-1', 'art-mort-k-nad-1-a', 'art-mort-k-nad-3-a'],
  },
  {
    id: 'arm-nad-hoverspire',
    name: 'Hover-Spire Resonant Lathes & Lodestone Vault',
    alternateNames: ['Stratum Levitation Atelier', 'Chamber of Suspended Iron'],
    category: 'Royal Armory',
    continentId: 'nadirah',
    kingdomId: 'k-nad-5',
    location: 'Central Spire Axis, Hover-Spire Sanctum',
    foundedDate: 'c. 1,640 BCE',
    foundedEraId: 'empire',
    dateType: 'Estimated Period',
    founderName: 'Arch-Mechanist Lyra Cloud-Spinner',
    founderEntityId: 'tr-nad-3',
    forgingCivilization: 'Old Cloud-Archipelago Lodestone Guilds',
    purpose:
      'Created to machine frictionless anti-gravity gimbals, storm-compasses, and resonant sonic-harmonic spears in zero-vibration suspension fields.',
    constructionMethod:
      'Hollow alabaster cylinder suspended permanently between opposing magnetic cliff poles with internal vacuum-sealed lathe galleries.',
    forgingSecrets:
      'Magnetic-levitation annealing where molten brass-mithril alloys cool in mid-air without touching a mold wall, eliminating micro-fractures.',
    historicalSignificance:
      'Origin point of Aetherion’s anti-grav capacitor doctrine and harmonic navigation instruments used on Arc II cloud routes.',
    currentCondition: 'Operational (Strict Permit Access Only)',
    keeperTitle: 'Master of the Floating Axis',
    keeperLeaderId: 'ldr-nad-5',
    primaryRuneIds: ['zephyr-tempest', 'terra-monolith'],
    notableWarIds: ['war-three-thrones', 'war-aegis-flashpoints', 'war-5th-continental'],
    signatureArtifactIds: ['art-mort-k-nad-5-a', 'art-emp-garin-lenses', 'art-mort-k-nad-2-a'],
  },
  {
    id: 'arm-umb-noxeternal',
    name: 'Nox-Eternal Abyssal Crypt Forges',
    alternateNames: ['The Silent Conclave Armory', 'Seven-Mask Obsidian Halls'],
    category: 'Royal Armory',
    continentId: 'umbralis',
    kingdomId: 'k-umb-1',
    location: 'Bioluminescent Sub-Trench Seven, Nox-Eternal',
    foundedDate: 'c. 2,740 BCE',
    foundedEraId: 'empire',
    dateType: 'Estimated Period',
    founderName: 'First Mask of the Shadow Conclave',
    founderEntityId: 'tr-umb-2',
    forgingCivilization: 'Subterranean Umbral Houses of Noxmourn',
    purpose:
      'Carved immediately after the First Era Schism to forge light-absorbing Umbra-Abyss stilettos, soundless cloaks, and shadow-fold lockpicks unseen by Lux wards.',
    constructionMethod:
      'Echo-deadening volcanic glass corridors irrigated by cold mineral trenches that absorb hammer rings and thermal signatures.',
    forgingSecrets:
      'Quenching folded shadow-steel inside bioluminescent void-mercury vats under absolute light-exclusion curtains.',
    historicalSignificance:
      'Arms the Dusk-Veil Assassins and Shadow Sovereign Vespera Nightshade’s covert intelligence networks.',
    currentCondition: 'Operational (Hidden Location Encrypted by Mask Decrees)',
    keeperTitle: 'Third Mask of the Crypt-Anvil',
    keeperLeaderId: 'ldr-umb-1',
    primaryRuneIds: ['umbra-abyss', 'cryo-frostfang'],
    notableWarIds: ['war-first-era-schism', 'war-three-thrones', 'war-5th-continental'],
    signatureArtifactIds: ['art-ldr-ldr-umb-1', 'art-ldr-ldr-umb-3', 'art-mort-bram-dagger'],
  },
  {
    id: 'arm-umb-voidgate',
    name: 'Abyssal Void Gate Forbidden Lock-Vaults',
    alternateNames: ['The Seal-Chain Chasm', 'Black Vault of Dreadlord Malakor'],
    category: 'Ancient Vault',
    continentId: 'umbralis',
    kingdomId: 'k-umb-2',
    location: 'Basalt Containment Rim above The Void Gate Trench',
    foundedDate: 'c. 3,920 BCE',
    foundedEraId: 'empire',
    dateType: 'Estimated Period',
    founderName: 'Warden-Council of the Abyssal Seal',
    founderEntityId: 'tr-umb-1',
    forgingCivilization: 'Proto-Noxmourn Seal-Wardens',
    purpose:
      'Constructed to chain unstable Void-corrupted artifacts and Leviathan scales recovered near the deep tectonic tear housing Erebus.',
    constructionMethod:
      'Seven concentric obsidian pressure doors anchored to bedrock with triple-riveted null-iron counterweights.',
    forgingSecrets:
      'Containment chains cold-forged from non-conductive basalt-iron to prevent runaway dimensional resonance.',
    historicalSignificance:
      'Prevents unlicensed Void armaments from triggering premature Era IV rupture across the subterranean trenches.',
    currentCondition: 'Locked / Contested Perimeter (Patrolled by Malakor)',
    keeperTitle: 'Lord Warden of the Gate Chains',
    keeperLeaderId: 'ldr-umb-2',
    primaryRuneIds: ['umbra-abyss', 'terra-monolith'],
    notableWarIds: ['war-first-era-schism', 'war-5th-continental'],
    signatureArtifactIds: ['art-ldr-ldr-umb-2', 'art-ldr-hid-1', 'art-ldr-ldr-umb-6'],
  },
  {
    id: 'arm-aeth-halomonolith',
    name: 'Halo Monolith Vaults & Sub-Spire Null Caches',
    alternateNames: ['Monolith Vault-Sector Three', 'Academy Containment Reliquary'],
    category: 'Ancient Vault',
    continentId: 'aethelheim',
    kingdomId: 'k-aeth-4',
    location: 'Lower Vault Ring & Monolith Academy Annex, Astraveth',
    foundedDate: 'c. 2,755 BCE',
    foundedEraId: 'empire',
    dateType: 'Estimated Period',
    founderName: 'Conclave of First-Era Ward Architects',
    founderEntityId: 'tr-aeth-2',
    forgingCivilization: 'First-Era Astral Ward-Masons',
    purpose:
      'Erected during the First Era Schism to cancel intrusive void-runes inside spell-nullified basalt chambers and warehouse sealed anomalous tablets.',
    constructionMethod:
      'Hexagonal null-granite blocks interleaved with twelvefold cancellation brass prongs engineered to flatten ambient aether pressure.',
    forgingSecrets:
      'Acoustic-nullification tuning across monolith seams so enchanted blades enter dormant safety mode while inside the vault ring.',
    historicalSignificance:
      'Site of Halo Vault Three where Aetherion-Zero awakens in Chapter 1 beside High Scholar Aurelia Sunforge’s cataloging desk.',
    currentCondition: 'Partially Breached (Vault Three Re-Surveyed in 1492 AE)',
    keeperTitle: 'Curator of Nullified Archives',
    keeperLeaderId: 'ldr-aeth-4',
    primaryRuneIds: ['lux-celestia', 'terra-monolith'],
    notableWarIds: ['war-first-era-schism', 'war-aegis-flashpoints', 'war-5th-continental'],
    signatureArtifactIds: ['art-prim-ch1-zero-tablet', 'art-saint-twelve-null-prongs', 'art-enh-zero-compass'],
  },
  {
    id: 'arm-aeth-zenith',
    name: 'Zenith Celestial Forges & Concordat Reliquary',
    alternateNames: ['Vault of the Twelve Pillars', 'High Assembly Star-Foundry'],
    category: 'Divine Repository',
    continentId: 'aethelheim',
    kingdomId: 'k-aeth-1',
    location: 'Upper Astral Crown beneath The Zenith Spire',
    foundedDate: 'c. 5,400 BCE',
    foundedEraId: 'primordial',
    dateType: 'Estimated Period',
    founderName: 'The High Supreme Pillar Architects',
    founderEntityId: 'tr-aeth-3',
    forgingCivilization: 'Pre-Schism Celestial Concordat Masons',
    purpose:
      'Built to house starlight-tempered regalia, Supreme arbitration staves, and treaty-seals capable of arresting continental escalation.',
    constructionMethod:
      'Luminous prism-quartz monoliths grown in stepped astral terraces aligned to zenithal celestial constellations.',
    forgingSecrets:
      'Slow century-long resonance bathing under condensed starlight beams to stabilize multi-elemental alloys without internal stress.',
    historicalSignificance:
      'Serves as the ceremonial arsenal of High Supreme Arbiter Seraphon and safeguards the Concordat’s Era IV deterrence seals.',
    currentCondition: 'Operational (Apex Clearances Required)',
    keeperTitle: 'Arch-Custodian of the Twelve Pillars',
    keeperLeaderId: 'ldr-aeth-1',
    primaryRuneIds: ['lux-celestia', 'zephyr-tempest', 'terra-monolith'],
    notableWarIds: ['war-primordial-elemental', 'war-first-era-schism', 'war-5th-continental'],
    signatureArtifactIds: ['art-ldr-ldr-aeth-1', 'art-ldr-ldr-aeth-2', 'art-saint-pier9-prism-key'],
  },
  {
    id: 'arm-prim-pregenesis',
    name: 'Pre-Genesis Primordial Axiom Repository',
    alternateNames: ['Zero-Stratum Archive', 'Vault Before the First Sunrise'],
    category: 'Divine Repository',
    continentId: 'aethelheim',
    kingdomId: 'k-aeth-3',
    location: 'Deep Sub-Bedrock Anomaly below Starlight Ring & Outer Astraveth',
    foundedDate: 'c. 10,000+ BCE (Pre-Genesis)',
    foundedEraId: 'primordial',
    dateType: 'Estimated Period',
    founderName: 'Pre-Genesis Sovereign Makers (Unrecorded Origin)',
    founderEntityId: 'tr-aeth-1',
    forgingCivilization: 'Pre-Genesis Primordial Architects',
    purpose:
      'Existed prior to the mortal rune calibration as an axiomatic containment stratum holding laws, null-seals, and primordial regalia predating modern kingdoms.',
    constructionMethod:
      'Seamless uncarved obsidian-white metric plates unaffected by heat, corrosion, or conventional continental spells.',
    forgingSecrets:
      'Non-forged ontological crystallization—artifacts appear condensed directly from raw structural constants rather than smelted.',
    historicalSignificance:
      'Explains the provenance of Era I God and Primordial artifacts such as the Unwritten Horizon Seal and Ouroboros coils.',
    currentCondition: 'Sealed / Mythic (Accessible Only Through Horizon Cracks)',
    keeperTitle: 'Unwritten Custodian (Autonomous Axiom Seal)',
    keeperLeaderId: 'tr-aeth-1',
    primaryRuneIds: ['lux-celestia', 'umbra-abyss', 'ignis-prime', 'cryo-frostfang'],
    notableWarIds: ['war-primordial-elemental'],
    signatureArtifactIds: ['art-prim-zero-horizon-seal', 'art-ldr-hid-3', 'art-ldr-tr-aeth-1'],
  },
  {
    id: 'arm-prim-sunken-arc',
    name: 'Sunken Oceanic Arc & Leviathan Treasury',
    alternateNames: ['Abyssal Caldera Treasury', 'Continental Divide Flooded Vault'],
    category: 'Ancient Vault',
    continentId: 'solaria',
    kingdomId: 'k-sol-8',
    location: 'Submerged Trench Junction between Zarathune, Frosthollow & Noxmourn',
    foundedDate: 'c. 6,200 BCE',
    foundedEraId: 'primordial',
    dateType: 'Estimated Period',
    founderName: 'Fallen Maritime Precursor Leviathan-Kings',
    founderEntityId: 'tr-sol-11',
    forgingCivilization: 'Sunken Precursor Littoral Empires',
    purpose:
      'Originally a colossal coastal dry-vault built before tectonic subsidence sank the mid-ocean continental shelf into Sector SEC-01.',
    constructionMethod:
      'Orichalcum-sheathed granite cyclopean blocks sealed beneath crushing ocean pressure domes.',
    forgingSecrets:
      'Cold abyssal-pressure welding combined with coral-calcified Cryo-Lux stabilizers.',
    historicalSignificance:
      'Remains the flashpoint prize beneath Sector SEC-01 Sunken Trench warfare, drawing Aegis fortresses, Polar dreadnoughts, and Noxmourn salvage subs.',
    currentCondition: 'Sunken / Actively Contested (Partial Salvage Operations)',
    keeperTitle: 'Unclaimed (Monitored by Sector SEC-01 Wardens)',
    keeperLeaderId: null,
    primaryRuneIds: ['cryo-frostfang', 'umbra-abyss', 'lux-celestia'],
    notableWarIds: ['war-primordial-elemental', 'war-three-thrones', 'war-aegis-flashpoints', 'war-5th-continental'],
    signatureArtifactIds: ['art-emp-sunken-arc-anchor', 'art-sov-coral-trident'],
  },
];

export const ARMORIES_BY_ID = Object.fromEntries(ARMORIES_DATA.map((a) => [a.id, a]));

/**
 * Deterministic mapping of every sovereign kingdom (52) to its primary canonical Armory / Arsenal / Vault.
 */
export const KINGDOM_TO_ARMORY_ID = {
  // Zarathune (solaria)
  'k-sol-1': 'arm-sol-aethelgard',
  'k-sol-2': 'arm-sol-aethelgard',
  'k-sol-3': 'arm-sol-aethelgard',
  'k-sol-4': 'arm-sol-veritas',
  'k-sol-5': 'arm-sol-aethelgard',
  'k-sol-6': 'arm-sol-aethelgard',
  'k-sol-7': 'arm-sol-veritas',
  'k-sol-8': 'arm-sol-veritas',
  // Frosthollow (kaelros)
  'k-kael-1': 'arm-kael-frostspire',
  'k-kael-2': 'arm-kael-frostspire',
  'k-kael-3': 'arm-kael-thunderhold',
  'k-kael-4': 'arm-kael-frostspire',
  'k-kael-5': 'arm-kael-thunderhold',
  'k-kael-6': 'arm-kael-frostspire',
  'k-kael-7': 'arm-kael-thunderhold',
  'k-kael-8': 'arm-kael-thunderhold',
  // Thornwyld (virendra)
  'k-vir-1': 'arm-vir-yggdrasis',
  'k-vir-2': 'arm-vir-yggdrasis',
  'k-vir-3': 'arm-vir-yggdrasis',
  'k-vir-4': 'arm-vir-yggdrasis',
  'k-vir-5': 'arm-vir-yggdrasis',
  'k-vir-6': 'arm-vir-yggdrasis',
  'k-vir-7': 'arm-vir-rootvault',
  'k-vir-8': 'arm-vir-rootvault',
  // Vulkrath (ashenfell)
  'k-ash-1': 'arm-ash-vulcanus',
  'k-ash-2': 'arm-ash-emberfall',
  'k-ash-3': 'arm-ash-vulcanus',
  'k-ash-4': 'arm-ash-emberfall',
  'k-ash-5': 'arm-ash-emberfall',
  'k-ash-6': 'arm-ash-vulcanus',
  'k-ash-7': 'arm-ash-vulcanus',
  'k-ash-8': 'arm-ash-emberfall',
  // Aetherion (nadirah)
  'k-nad-1': 'arm-nad-aeronadir',
  'k-nad-2': 'arm-nad-aeronadir',
  'k-nad-3': 'arm-nad-aeronadir',
  'k-nad-4': 'arm-nad-aeronadir',
  'k-nad-5': 'arm-nad-hoverspire',
  'k-nad-6': 'arm-nad-hoverspire',
  'k-nad-7': 'arm-nad-hoverspire',
  // Noxmourn (umbralis)
  'k-umb-1': 'arm-umb-noxeternal',
  'k-umb-2': 'arm-umb-voidgate',
  'k-umb-3': 'arm-umb-noxeternal',
  'k-umb-4': 'arm-umb-voidgate',
  'k-umb-5': 'arm-umb-noxeternal',
  'k-umb-6': 'arm-umb-noxeternal',
  'k-umb-7': 'arm-umb-voidgate',
  // Astraveth (aethelheim)
  'k-aeth-1': 'arm-aeth-zenith',
  'k-aeth-2': 'arm-aeth-zenith',
  'k-aeth-3': 'arm-prim-pregenesis',
  'k-aeth-4': 'arm-aeth-halomonolith',
  'k-aeth-5': 'arm-aeth-zenith',
  'k-aeth-6': 'arm-aeth-halomonolith',
};

const CONTINENT_DEFAULT_ARMORY = {
  solaria: 'arm-sol-aethelgard',
  kaelros: 'arm-kael-frostspire',
  virendra: 'arm-vir-yggdrasis',
  ashenfell: 'arm-ash-vulcanus',
  nadirah: 'arm-nad-aeronadir',
  umbralis: 'arm-umb-noxeternal',
  aethelheim: 'arm-aeth-halomonolith',
};

export function getArmoryById(armoryId) {
  return ARMORIES_BY_ID[armoryId] || null;
}

export function getArmoryForKingdom(kingdomId) {
  const armId = KINGDOM_TO_ARMORY_ID[kingdomId];
  return armId ? ARMORIES_BY_ID[armId] || null : null;
}

export function getArmoryForArtifact(artifact) {
  if (!artifact) return null;
  if (artifact.armoryId && ARMORIES_BY_ID[artifact.armoryId]) {
    return ARMORIES_BY_ID[artifact.armoryId];
  }
  const bySignature = ARMORIES_DATA.find((a) => (a.signatureArtifactIds || []).includes(artifact.id));
  if (bySignature) return bySignature;

  if (artifact.tierId === 'primordial-absolute') {
    return ARMORIES_BY_ID['arm-prim-pregenesis'];
  }
  if (artifact.creationEraId === 'primordial') {
    if ((artifact.associatedContinentIds || []).includes('solaria') || (artifact.associatedContinentIds || []).includes('kaelros')) {
      return ARMORIES_BY_ID['arm-prim-sunken-arc'];
    }
    if ((artifact.associatedContinentIds || []).includes('virendra')) {
      return ARMORIES_BY_ID['arm-vir-rootvault'];
    }
    return ARMORIES_BY_ID['arm-aeth-zenith'];
  }
  const firstKingdom = (artifact.associatedKingdomIds || [])[0];
  if (firstKingdom && KINGDOM_TO_ARMORY_ID[firstKingdom]) {
    return ARMORIES_BY_ID[KINGDOM_TO_ARMORY_ID[firstKingdom]];
  }
  const firstCont = (artifact.associatedContinentIds || [])[0];
  return ARMORIES_BY_ID[CONTINENT_DEFAULT_ARMORY[firstCont] || 'arm-sol-aethelgard'];
}
