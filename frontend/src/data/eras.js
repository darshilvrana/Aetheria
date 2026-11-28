/**
 * AETHERIA: COMPLETE HISTORICAL CHRONOLOGY & FOUR GREAT ERAS ARCHIVE
 *
 * Calendar Reckoning:
 * - Pre-Engine Epochs: ~10,000 BCE – ~500 BCE (dated backward from the Engine/Accord Prologue).
 * - Modern Age (AE — After Engine / Imperial Accord): Year 1 AE – Present 1492 AE.
 * - Future Horizon: Post-1492 AE (Prophecy, Astral Telemetry & Divergent Outcomes — never historical fact).
 */

export const HISTORICAL_VERIFICATION_META = {
  Confirmed: {
    id: 'Confirmed',
    label: 'Confirmed History',
    badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40',
    description: 'Corroborated across surviving imperial chronicles, treaties, and verified archaeological ruins.',
  },
  Disputed: {
    id: 'Disputed',
    label: 'Disputed Record',
    badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-500/40',
    description: 'Contested between royal academies due to wartime censorship, redactions, or rival propaganda.',
  },
  Legendary: {
    id: 'Legendary',
    label: 'Ancient Legend',
    badgeClass: 'bg-red-500/15 text-red-300 border-red-500/40',
    description: 'Passed down through oral sagas, carved monolithic runes, and veiled hidden-existence scriptures.',
  },
  Prophetic: {
    id: 'Prophetic',
    label: 'Future Prophecy',
    badgeClass: 'bg-purple-500/15 text-purple-300 border-purple-500/40',
    description: 'Astral Prism divinations, gateway tremor extrapolations, and conditional cosmic forecasts post-1492 AE.',
  },
};

export const ERAS_DATA = [
  {
    id: 'primordial',
    order: 1,
    roman: 'ERA I',
    name: 'The Primordial Age',
    subtitle: 'Dawn of Gods & Titans',
    years: '10,000 BCE – 4,000 BCE',
    beginMarker: 'c. 10,000 BCE • Genesis Coalescence',
    endMarker: 'c. 4,000 BCE • Great Slumber & Sealing Covenant',
    eraType: 'LEGENDARY ARCHIVE',
    isFuture: false,
    color: '#EF4444',
    accentColor: '#F59E0B',
    glowColor: 'rgba(239, 68, 68, 0.55)',
    bgGradient: 'from-red-950/90 via-stone-950 to-void-950',
    themeBadgeClass: 'bg-red-500/15 text-red-300 border-red-500/40',
    panelBorderClass: 'border-red-500/35',
    calendarNote: 'Mythic Pre-Accord Reckoning (10,000 BCE – 4,000 BCE)',
    description:
      'Before organized mortal crowns or steel artillery existed, untamed cosmic entities, dragon lords, and planetary titans walked Aetheria. Out of violent convergence among the six primordial elements, a unified supercontinent ruptured into seven distinct landmasses—forcing nascent mortal tribes to hide beneath shadows, canopy roots, glaciers, and fallen celestial armor.',
    civilizationLevel: 'Pre-state hunter-clans, crystal troglodytes, subterranean rune-scribes, and titan-worshipping sanctuaries.',
    magicalEvolution: 'Wild chaotic aether → First empirical harvesting of six primordial elements (Ignis, Cryo, Zephyr, Terra, Lux, Umbra).',
    technologicalState: 'Stone monolith carving, volcanic obsidian knapping, and bone/chitin runic totems (no forged steel or machinery).',
    keyEvents: [
      'Stabilization of Aetheria’s planetary core around Ouroboros and formation of the Six Primordial Elements',
      'Pangaean Fracture splitting the world into Zarathune, Frosthollow, Thornwyld, Vulkrath, Aetherion, Noxmourn, and Astraveth',
      'Great Slumber of Titan Behemoths & Sealing of the Abyssal Primordial Gateway',
    ],
    dominantMagic: 'Untamed Chaos Aether & Primordial Titan Manifestations',
    iconName: 'Flame',
    timelineEvents: [
      {
        id: 'era1-genesis-elements',
        title: 'The Genesis Coalescence & Six-Element Crystallization',
        date: 'c. 10,000 BCE',
        periodLabel: 'Early Primordial Dawn',
        sortOrder: -10000,
        category: 'Genesis & Cataclysm',
        verificationStatus: 'Legendary',
        continentIds: ['aethelheim', 'ashenfell', 'solaria'],
        kingdomIds: ['k-aeth-1', 'k-ash-1', 'k-sol-1'],
        empireIds: [],
        characterIds: ['hid-3', 'hid-ash', 'hid-2'],
        runeIds: ['ignis-prime', 'cryo-frostfang', 'zephyr-tempest', 'terra-monolith', 'lux-celestia', 'umbra-abyss'],
        warIds: ['war-primordial-elemental'],
        figures: [
          'Ouroboros the World-Eater (Lv 990 • Primordial-Tier, Dormant)',
          'Ignis-Khor (Lv 780 • God-Tier, Dormant)',
          'The First Sun Arch-Ascendant (Lv 168 • Emperor-Tier, Dormant)',
        ],
        cause:
          'Gravitational condensation of raw cosmic aether around the genesis core triggered destabilizing elemental storms across the barren crust.',
        summary:
          'Ouroboros encircled the nascent planetary core while mantle divinities such as Ignis-Khor stabilized volcanic convection, dividing raw chaos into six self-sustaining leyline currents: Ignis, Cryo, Zephyr, Terra, Lux, and Umbra.',
        consequences:
          'Created the permanent six-element resonance laws governing all future rune chemistry, weapon augmentation, and planetary survival.',
        techAndMagicEvolution: 'No mortal artifice existed; raw elemental currents carved geological basins and mineral lattices.',
      },
      {
        id: 'era1-pangaean-rupture',
        title: 'The Great Tectonic Fracture & Birth of the Seven Continents',
        date: 'c. 8,400 BCE',
        periodLabel: 'Cataclysmic Sundering',
        sortOrder: -8400,
        category: 'Genesis & Cataclysm',
        verificationStatus: 'Legendary',
        continentIds: ['solaria', 'kaelros', 'virendra', 'ashenfell', 'nadirah', 'umbralis', 'aethelheim'],
        kingdomIds: ['k-vir-1', 'k-nad-1', 'k-kael-1', 'k-umb-1'],
        empireIds: [],
        figures: [
          'Silveth-Aer, Mother of World-Trees (Lv 580 • Demigod-Tier, Dormant)',
          'Ymir-Vane the Frost-Titan (Lv 360 • Saint-Tier, Dormant)',
          'Zephyros the Cloud-Sovereign Wyrm (Lv 245 • Emperor-Tier, Alive)',
        ],
        cause:
          'Territorial clashes between elemental titans, storm dragons, and subterranean abyssal leviathans overloaded the central Pangaean tectonic shelf.',
        summary:
          'A multi-century tectonic cataclysm fractured the supercontinent into seven landmasses: solar plains drifted into Zarathune, sub-zero vents locked Frosthollow, Silveth-Aer’s primeval root-spires anchored Thornwyld, anti-gravity jetstream anomalies lifted Aetherion aloft, trenches tore open Noxmourn, and prismatic quartz rose into Astraveth.',
        consequences:
          'Permanently isolated early biosphere habitats, ensuring every continent evolved distinct climate affinities, architectural constraints, and survival cultures.',
        techAndMagicEvolution: 'Flora bio-luminescence in Thornwyld and geothermal fissures in Frosthollow/Vulkrath began shaping regional rune availability.',
      },
      {
        id: 'era1-mortal-rune-spark',
        title: 'First Mortal Sparks: Shed Armor, Titan Carvings & Root Covenants',
        date: 'c. 6,200 BCE',
        periodLabel: 'Pre-Kingdom Tribal Awakening',
        sortOrder: -6200,
        category: 'Arcane & Tech',
        verificationStatus: 'Disputed',
        continentIds: ['solaria', 'kaelros', 'virendra', 'nadirah'],
        kingdomIds: ['k-sol-1', 'k-kael-1', 'k-vir-1', 'k-nad-1'],
        empireIds: [],
        figures: [
          'The First Sun Arch-Ascendant (Lv 168 • Emperor-Tier, Dormant)',
          'Ymir-Vane the Frost-Titan (Lv 360 • Saint-Tier, Dormant)',
          'Early ancestors of Valerius & Frosthollow Jarl Clans',
        ],
        cause:
          'Vulnerability to wild apex beasts and harsh continental climates forced isolated human tribes to study physical remnants left by higher beings.',
        summary:
          'Proto-humans in Zarathune chipped glowing solar fragments from armor shed by the First Sun Arch-Ascendant; northern Frosthollow tribes etched frost vows into the rib-ridges of slumbering Ymir-Vane believing them sacred stone ridges; Thornwyld elders bonded sympathetically with Yggdrasis roots.',
        consequences:
          'Launched Mortal Progression beyond Levels 0–1 (Ordinary Human) as disciplined warriors reached Trained and Elite Mortal heights (Lv 2–40).',
        techAndMagicEvolution: 'Transition from superstition to reproducible carved stone runes and crude quartz focusing rods.',
      },
      {
        id: 'era1-void-leakage',
        title: 'The Abyssal Rift & Emergence of Noxmourn Void Secrets',
        date: 'c. 5,100 BCE',
        periodLabel: 'Late Primordial Turmoil',
        sortOrder: -5100,
        category: 'Betrayal & Seal',
        verificationStatus: 'Legendary',
        continentIds: ['umbralis', 'aethelheim'],
        kingdomIds: ['k-umb-1', 'k-umb-2', 'k-aeth-4'],
        empireIds: [],
        figures: [
          'The Primordial Void Leviathan (Lv 135 • Emperor-Tier, Sealed)',
          'Ancestral Shadow Scribes of Noxmourn',
        ],
        cause:
          'Deep seafloor subduction beneath Noxmourn exposed subterranean chambers saturated with dark matter radiating from the Primordial Void Leviathan.',
        summary:
          'Caverns beneath modern Nox-Eternal grew twisted by shadow radiation, mutating local flora into bioluminescent fungus while granting cavern dwellers spatial veil-stepping bloodlines. Fearful of abyssal overflow, Astraveth mystics helped bind the first containment tablets.',
        consequences:
          'Established Umbral stealth traditions and compelled Noxmourn and Astraveth to police subterranean gateways forever after.',
        techAndMagicEvolution: 'First Umbral veil-cloth weaving and obsidian tablet cryptography designed to restrain non-mortal radiation.',
      },
      {
        id: 'era1-great-slumber',
        title: 'The Great Slumber & Sealing Covenant of 4,000 BCE',
        date: 'c. 4,000 BCE',
        periodLabel: 'Terminal Transition to Mortal History',
        sortOrder: -4000,
        category: 'Betrayal & Seal',
        verificationStatus: 'Confirmed',
        continentIds: ['ashenfell', 'kaelros', 'virendra', 'umbralis', 'aethelheim', 'solaria'],
        kingdomIds: ['k-ash-1', 'k-kael-1', 'k-vir-1', 'k-umb-2', 'k-aeth-1'],
        empireIds: [],
        figures: [
          'Ignis-Khor (Dormant)',
          'Silveth-Aer (Dormant)',
          'Ymir-Vane (Dormant)',
          'The Primordial Void Leviathan (Sealed)',
          'Ouroboros (Dormant)',
        ],
        cause:
          'Exhaustion of surface ambient chaos aether and planetary equilibrium lockdowns forced higher titans to retreat below tectonic strata or upper orbits.',
        summary:
          'Titan behemoths sank into caldera vents, frozen ocean trenches, and planetary mantles; The Primordial Void Leviathan was locked behind the 60-foot Primordial Gateway under Nox-Eternal. Only airborne wyrms like Zephyros remained active above Aetherion skylands.',
        consequences:
          'Ended unconstrained divine devastation on the surface, giving humanity four millennia of relative stability to raise cities, laws, and empires.',
        techAndMagicEvolution: 'Dormant titans inadvertently created stable subterranean geothermal, frost, and floral leylines humans would later mine.',
      },
    ],
  },
  {
    id: 'empire',
    order: 2,
    roman: 'ERA II',
    name: 'The Age of High Empires',
    subtitle: 'Golden Crowns & Total War',
    years: '4,000 BCE – 500 BCE',
    beginMarker: 'c. 4,000 BCE • Founding of the 190 City-States',
    endMarker: 'c. 500 BCE • Deadlock of Aristocratic Sorcery',
    eraType: 'IMPERIAL HISTORICAL CANON',
    isFuture: false,
    color: '#F59E0B',
    accentColor: '#D97706',
    glowColor: 'rgba(245, 158, 11, 0.55)',
    bgGradient: 'from-amber-950/90 via-stone-950 to-void-950',
    themeBadgeClass: 'bg-amber-500/15 text-amber-300 border-amber-500/40',
    panelBorderClass: 'border-amber-500/35',
    calendarNote: 'Ancient Dynastic Reckoning (4,000 BCE – 500 BCE)',
    description:
      'With Primordial titans asleep beneath the crust, mortal warlords forged marble citadels, iron-clad legions, and bloodline dynasties across all seven continents. Originally fragmented across 190 warring principalities, bloody imperial campaigns—culminating in the devastating War of Three Thrones—extinguished 138 dynasties and distilled the world into the foundational 52 Sovereign Kingdoms.',
    civilizationLevel: 'Grand imperial capitals, institutionalized theocracies, feudal jarldoms, mercenary fleets, and codified international treaties.',
    magicalEvolution: 'Hereditary noble bloodline sorcery & institutionalized Rune Tiers (Master Lv 41+ through Sovereign/Legendary Mortals & recorded Saint/Demigod anomalies).',
    technologicalState: 'Architectural mega-monoliths, heavy rune-forged plate armor, frost-iron metallurgy, oared war-galleys, and early pneumatic mines.',
    keyEvents: [
      'Rise of the Valerius Sun Dynasty in Zarathune and founding of Aethelgard, Yggdrasis, Frostspire, and Zenith Spire',
      'First Era Betrayal, emergence of Saint & Demigod champions, and engraving of the 49 Supremes Covenant',
      'War of Three Thrones extinguishing 138 dynasties and consolidating 190 realms into 52 Sovereign Kingdoms',
    ],
    dominantMagic: 'Bloodline Incantations, Royal Scepter Seals & Monolithic Sorcery',
    iconName: 'Crown',
    timelineEvents: [
      {
        id: 'era2-city-states',
        title: 'Founding of the 190 Sovereign Realms & Valerius Imperium',
        date: 'c. 3,600 BCE',
        periodLabel: 'Early Imperial Genesis',
        sortOrder: -3600,
        category: 'Imperial War',
        verificationStatus: 'Confirmed',
        continentIds: ['solaria', 'virendra', 'kaelros'],
        kingdomIds: ['k-sol-1', 'k-sol-3', 'k-vir-1', 'k-kael-1'],
        empireIds: ['emp-solaria', 'emp-kaelros', 'emp-virendra'],
        figures: [
          'Progenitor Kings of the Sun Dynasty (Historical Lineage of Valerius Caesar)',
          'Founding Arch-Druids of Yggdrasis',
        ],
        cause:
          'Fertile river basins and trade along newly stabilized coasts enabled rapid agricultural surpluses and standing bronze-and-iron armies.',
        summary:
          'Across Zarathune, the ancestral House Valerius unified solar-quartz clans into the early Valerius Imperium, raising Aethelgard in white marble. Simultaneously, tribal jarls forged Frosthollow’s highland holds while druidic elders crowned Yggdrasis in Thornwyld, forming 190 competing states worldwide.',
        consequences:
          'Created hereditary aristocracy built around bloodline affinity, establishing sovereignty customs still used by constitutional and absolute monarchies.',
        techAndMagicEvolution: 'First aristocratic academies systematized rune inscription onto noble swords, scepters, and fortress lintels.',
      },
      {
        id: 'era2-first-era-betrayal',
        title: 'The First Era Betrayal & Oath of the 49 Supremes',
        date: 'c. 2,750 BCE',
        periodLabel: 'Mythic High Antiquity',
        sortOrder: -2750,
        category: 'Betrayal & Seal',
        verificationStatus: 'Disputed',
        continentIds: ['aethelheim', 'umbralis'],
        kingdomIds: ['k-aeth-1', 'k-aeth-4', 'k-umb-1', 'k-umb-2'],
        empireIds: ['emp-aethelheim', 'emp-umbralis'],
        figures: [
          'Predecessor Arbiters of Zenith Spire',
          'Ancient Champions of the 49 Supremes',
          'Recorded in Nox-Eternal Primordial Tablets',
        ],
        cause:
          'Factional rivalry over forbidden Primordial Gateway inscriptions and monopoly control over Starlight Reality Anchors.',
        summary:
          'Orthodox Zenith histories claim a council of 49 Supreme champions forged continental stability by levitating Astraveth’s weather-stabilizing rings. However, obsidian carvings beneath Nox-Eternal reveal a darker schism—internal betrayal among First Era champions that left multiple Saint- and Demigod-caliber bloodlines slain or purged from public libraries.',
        consequences:
          'Left enduring ideological distrust between Astraveth’s Astral Assembly and Noxmourn’s Masked Cabinet, while redacting early Saint/Demigod lineages.',
        techAndMagicEvolution: 'Construction of Astraveth’s floating planetary ring anchors and Halo Monolith spell-cancellation wards.',
      },
      {
        id: 'era2-saints-demigods-peak',
        title: 'Ascension & Fall of Recorded Saint and Demigod Champions',
        date: 'c. 2,100 BCE',
        periodLabel: 'Age of Mythic Champions',
        sortOrder: -2100,
        category: 'Genesis & Cataclysm',
        verificationStatus: 'Legendary',
        continentIds: ['kaelros', 'virendra', 'ashenfell', 'solaria', 'aethelheim', 'nadirah', 'umbralis'],
        kingdomIds: ['k-kael-1', 'k-vir-1', 'k-sol-8', 'k-ash-1'],
        empireIds: [],
        figures: [
          'Early Champions surpassing Lv 100 Mortal Limits (Saint-Tier 250–449 & Demigod-Tier 450–699)',
          'Pre-modern Bastion Defenders',
        ],
        cause:
          'Centuries of unfiltered exposure to titan leylines and unbroken battle escalation pushed rare transcendental figures far beyond Mortal Apex (Lv 100).',
        summary:
          'Before modern treaties capped political succession to mortal monarchs (Lv 65–100), great continental wars saw localized deployment of Saint- and Demigod-class guardians tied to kingdom heartlands. Most later perished in mutual annihilation, entered long dormancies, or remain missing gaps in fractured royal ledgers.',
        consequences:
          'Explains the deep discrepancy between today’s mortal sovereign rulers (Lv 67–100) and each kingdom’s historical 7-legend roster slots awaiting recovery.',
        techAndMagicEvolution: 'Proof that mortal limits harden at Level 100 without external leyline fusion or primordial bloodline resonance.',
      },
      {
        id: 'era2-war-of-three-thrones',
        title: 'The War of Three Thrones & Extinction of 138 Dynasties',
        date: '1,800 BCE – 750 BCE',
        periodLabel: 'The Great Consolidation',
        sortOrder: -1800,
        category: 'Imperial War',
        verificationStatus: 'Confirmed',
        continentIds: ['solaria', 'kaelros', 'virendra', 'ashenfell', 'umbralis', 'nadirah', 'aethelheim'],
        kingdomIds: ['k-sol-1', 'k-sol-4', 'k-ash-1', 'k-ash-2', 'k-kael-1', 'k-umb-4'],
        empireIds: ['emp-solaria', 'emp-ashenfell', 'emp-kaelros'],
        characterIds: ['tr-sol-2', 'tr-sol-6', 'tr-ash-5', 'tr-kael-2', 'tr-kael-6'],
        runeIds: ['lux-celestia', 'ignis-prime', 'cryo-frostfang', 'terra-monolith'],
        warIds: ['war-three-thrones'],
        figures: [
          'Solar Dynasty Marshals',
          'Ashen Forge-Lords',
          'First Jarl Unifiers of Frostspire',
        ],
        cause:
          'Exhaustion of surface solar quartz veins and continental arms races between Zarathune’s Valerius Imperium, northern jarl confederations, and proto-Vulkrath mining lords.',
        summary:
          'Nearly a millennium of shifting triple-front campaigns engulfed all seven continents. Siege sorcerers leveled dozens of fragile principalities; independent merchant republics like Veritas Free Republic and Nimbus Trade Confederation fortified charters to resist royal annexation. By the ceasefires, **138 sovereign lines stood Extinct**, leaving only **52 surviving Sovereign Kingdoms**.',
        consequences:
          'Established the exact 52-kingdom political geometry intact in 1492 AE and cemented the seven continental imperial hegemonies.',
        techAndMagicEvolution: 'Deep trench warfare architecture, basalt blast walls, and mass-produced frost-iron shields.',
      },
      {
        id: 'era2-noble-sorcery-stagnation',
        title: 'Imperial Bureaucracy & Crisis of Aristocratic Magic',
        date: 'c. 600 BCE',
        periodLabel: 'Late Imperial Twilight',
        sortOrder: -600,
        category: 'Arcane & Tech',
        verificationStatus: 'Confirmed',
        continentIds: ['solaria', 'ashenfell', 'nadirah'],
        kingdomIds: ['k-sol-6', 'k-ash-4', 'k-nad-3'],
        empireIds: ['emp-solaria', 'emp-nadirah'],
        figures: [
          'Imperial Tax Syndicates of Aurumvale',
          'Non-noble Guild Apprentices',
        ],
        cause:
          'Prohibitive bloodline monopolies restricted top-tier casting to noble houses, starving border garrisons and mining guilds of defensive firepower.',
        summary:
          'As borders ossified into Cold Stalemates, border republics and quarry syndicates lacked the hereditary sorcerers required to hold off Sovereign-Class warlords (`Lv 65+`). Guild engineers in Vulkrath and Zarathune began dissecting rune geometry into repeatable mechanical components.',
        consequences:
          'Laid the economic and engineering foundation for Grand Scholar Vane’s imminent breakthrough.',
        techAndMagicEvolution: 'Standardization of Ignis saltpeter propellants and brass crystal containment housings.',
      },
    ],
  },
  {
    id: 'rune',
    order: 3,
    roman: 'ERA III',
    name: 'The Rune-Punk Revolution',
    subtitle: 'Steam, Steel & Arcane Circuits (Current Era)',
    years: '500 BCE – Present (1492 AE)',
    beginMarker: '500 BCE • Grand Scholar Vane’s Rune-Core Engine',
    endMarker: '1492 AE • Outbreak of the 5th Continental War',
    eraType: 'CURRENT ERA • 1492 AE',
    isFuture: false,
    color: '#00FF9D',
    accentColor: '#10B981',
    glowColor: 'rgba(0, 255, 157, 0.55)',
    bgGradient: 'from-emerald-950/90 via-slate-950 to-void-950',
    themeBadgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40',
    panelBorderClass: 'border-emerald-500/40',
    calendarNote: 'Calendar Note: 500 BCE precedes the Era Accord (Year 1 AE) and runs continuously to Present Day 1492 AE.',
    description:
      'Aetheria’s transformative present era. When Grand Scholar Vane synthesized rune matrices into pressurized mechanical engines around 500 BCE, magic slipped free of noble bloodlines. Steam turbines, 50mm Ignis-Rune rifles, anti-gravity sky-dreadnoughts powered by wyrm-scale physics, and 40-league railway artillery reshaped war across the 52 kingdoms—leading directly to the 1492 AE 5th Continental War.',
    civilizationLevel: 'Industrial runepunk superpowers, global telegraph networks, democratic & guild republics, covert intelligence syndicates, and orbital skyfleet hubs.',
    magicalEvolution: 'Mechanized Six-Element Reactor Grid (The Eternal Elemental Matrix) + standardized military augmentations.',
    technologicalState: 'Rune-Core boilers, rifled artillery barrels, sky-dreadnoughts, anti-grav jump packs, living bio-battlements, and cybernetic basalt exo-frames.',
    keyEvents: [
      '500 BCE: Grand Scholar Vane invents the Rune-Core Engine before vanishing (`Status: Unknown`)',
      '120 AE – 860 AE: Vulkrath artillery industrialization, Aetherion sky-dreadnoughts, and High Assembly 52-Kingdom Treaty',
      '1492 AE (Present): 5th Continental War ignites alongside autonomous Primordial Gateway rewrites',
    ],
    dominantMagic: 'Rune Matrix Engineering, Firearms Augmentation & Anti-Grav Turbines',
    iconName: 'Zap',
    timelineEvents: [
      {
        id: 'era3-vane-engine',
        title: 'Invention of the Rune-Core Engine & Disappearance of Vane',
        date: 'c. 500 BCE',
        periodLabel: 'Prologue of Mechanized Magic',
        sortOrder: -500,
        category: 'Arcane & Tech',
        verificationStatus: 'Confirmed',
        continentIds: ['solaria', 'ashenfell', 'aethelheim'],
        kingdomIds: ['k-sol-4', 'k-ash-5', 'k-aeth-4'],
        empireIds: [],
        figures: ['Grand Scholar Vane (Existence Status: Unknown)'],
        cause:
          'Desperation among non-noble engineers to harness elemental crystal output without rare aristocratic bloodline incantations.',
        summary:
          'Grand Scholar Vane inscribed rotational six-element rune circuits onto copper-brass cylinders driven by geothermal steam, allowing any trained operator (`Lv 2–20`) to fire pressurized elemental blasts or turn pistons indefinitely. Shortly after publishing the core schematics, Vane vanished without trace or verified grave.',
        consequences:
          'Broke noble monopolies over magic, initiated global industrialization, and led centuries later to the Engine Accord inaugurating 1 AE.',
        techAndMagicEvolution: 'Birth of standardized Rune-Core boilers, pressurized capacitors, and modern civilian telegraphy.',
      },
      {
        id: 'era3-vulkrath-forge-boom',
        title: 'The Vulkrath Boiler Revolution & Rifled Rune-Cannon Boom',
        date: '120 AE – 340 AE',
        periodLabel: 'Early Accord Industrialization',
        sortOrder: 120,
        category: 'Arcane & Tech',
        verificationStatus: 'Confirmed',
        continentIds: ['ashenfell', 'solaria'],
        kingdomIds: ['k-ash-1', 'k-ash-2', 'k-ash-4', 'k-ash-5'],
        empireIds: ['emp-ashenfell'],
        figures: [
          'Founders of Emberfall Anvils & Vitus Forgeking Line',
          'Ignis-Khor (Subterranean Geothermal Micro-Fissures)',
        ],
        cause:
          'Mining engineers beneath Vulcanus accidentally tapped superheated geothermal fissures radiating from dormant Ignis-Khor (`Lv 780`), yielding boundless pressure.',
        summary:
          'Vulkrath converted its basalt crags into continental arms foundries, pioneering rifled rune-barrels, Ignis-lever carbines, and armored steam crawlers fueled by southern pyro-salt quarries. Traditional heavy knight charges in neighboring Zarathune were decimated until Sun Dynasty smiths adopted rune-quartz barriers.',
        consequences:
          'Transformed Vulkrath into Aetheria’s supreme military-industrial powerhouse and entrenched permanent trade dependency across warring states.',
        techAndMagicEvolution: 'Mass-produced firearm cartridges, steam-pneumatic exo-suits, and rifled siege ordnance.',
      },
      {
        id: 'era3-skyfleet-era',
        title: 'Reverse-Engineering Zephyros & Birth of the Sky-Dreadnought Fleet',
        date: '480 AE',
        periodLabel: 'Aeronautical Ascendancy',
        sortOrder: 480,
        category: 'Arcane & Tech',
        verificationStatus: 'Confirmed',
        continentIds: ['nadirah', 'aethelheim'],
        kingdomIds: ['k-nad-1', 'k-nad-3', 'k-nad-5'],
        empireIds: ['emp-nadirah'],
        figures: [
          'Zephyros the Cloud-Sovereign Wyrm (Lv 245 • Alive)',
          'Predecessors of Hover-Spire & Tariq Admiralty',
        ],
        cause:
          'High Captains harvesting shedding scales from Zephyros’s decennial molts discovered harmonic Zephyr-Aero weight cancellation crystals.',
        summary:
          'Mechanists in Aero-Nadir and Hover-Spire synthesized anti-gravity keels capable of lifting 450-crew brass dreadnoughts through stratospheric storms. Continental warfare left two-dimensional trenches behind, turning sky corridors above every continent into decisive military arteries.',
        consequences:
          'Elevated Aetherion’s High Sky-Fleet Imperium into a global trade and naval gatekeeper bridging separated oceans.',
        techAndMagicEvolution: 'Anti-gravity keels, flak batteries, and gravity-inversion troop harnesses.',
      },
      {
        id: 'era3-49-council-charter',
        title: 'Ratification of the High Supreme Assembly & Lv 65 Sovereign Charter',
        date: '860 AE',
        periodLabel: 'Modern Diplomatic Architecture',
        sortOrder: 860,
        category: 'Imperial War',
        verificationStatus: 'Confirmed',
        continentIds: ['aethelheim', 'solaria', 'kaelros', 'virendra', 'ashenfell', 'nadirah', 'umbralis'],
        kingdomIds: ['k-aeth-1', 'k-aeth-2', 'k-aeth-5', 'k-sol-1', 'k-umb-1'],
        empireIds: ['emp-aethelheim', 'emp-solaria', 'emp-umbralis'],
        figures: [
          'High Assembly Arbiters of Zenith Spire',
          'Arch-Oracle Morrgath Voidlord (Prior to Sarcophagus Slumber cycles)',
        ],
        cause:
          'Runaway mechanical escalation and indiscriminate bombardments threatened total mutual economic collapse across all 7 empires.',
        summary:
          'Convening beneath Astraveth’s Starlight Rings, delegates from the 52 sovereign kingdoms ratified quadrennial Supreme Assemblies, separating geopolitical Command Authority (Military Ranks) from personal lethality and requiring sovereign rulers to demonstrate Lv 65+ deterrence while keeping city-obliterating weapons under treaty lock.',
        consequences:
          'Preserved Cold Stalemates for centuries until secret bio-synthesis in Thornwyld, black-flame munitions in Vulkrath, and covert assassinations frayed treaties.',
        techAndMagicEvolution: 'Orbital crystal weather-ring stabilization and international encrypted telegraph protocols.',
      },
      {
        id: 'era3-shadow-escalation',
        title: 'The Three Regicides, Aegis Siege & Obsidian Espionage',
        date: '1475 AE – 1489 AE',
        periodLabel: 'Pre-War Flashpoints',
        sortOrder: 1482,
        category: 'Betrayal & Seal',
        verificationStatus: 'Confirmed',
        continentIds: ['umbralis', 'solaria', 'ashenfell', 'nadirah', 'virendra'],
        kingdomIds: ['k-umb-3', 'k-sol-8', 'k-nad-6', 'k-ash-1', 'k-vir-3'],
        empireIds: ['emp-umbralis', 'emp-ashenfell', 'emp-nadirah'],
        figures: [
          'Master Zarek Nightstalker (Lv 87 • Slain 3 Foreign Monarchs)',
          'High Commander Gideon Ironheart (Lv 85)',
          'Captain Vivienne Du Pont (Lv 78)',
          'Arch-Marshal Vorak (Lv 99)',
        ],
        cause:
          'Renewed resource friction over geothermal crystal refineries, deep void-ore shafts, and bio-regenerative elixirs.',
        summary:
          'Noxmourn’s Master Zarek silently eliminated three rival monarchs (leaving sovereign houses `Deceased`/ destabilized); Corsair Queen Vivienne hijacked a Zarathune naval flagship; Gideon Ironheart endured thirty days of continuous Vulcanus barrage at the Aegis Wall; meanwhile Arch-Marshal Vorak fused his battered body into a volcanic basalt siege frame.',
        consequences:
          'Shattered the 860 AE treaty trust and drove all 7 empires into pre-mobilization stances across the 52 kingdoms.',
        techAndMagicEvolution: 'Void-ore shield-piercing daggers, living bio-synthesis battlements, and Vulkan-7 quad-mortar dreadnoughts.',
      },
      {
        id: 'era3-present-1492ae',
        title: '1492 AE: Outbreak of the 5th Continental War & Primordial Tablet Awakening',
        date: '1492 AE (Present Day)',
        periodLabel: 'Current Era Flashpoint',
        sortOrder: 1492,
        category: 'Imperial War',
        verificationStatus: 'Confirmed',
        continentIds: ['solaria', 'ashenfell', 'virendra', 'umbralis', 'nadirah', 'kaelros', 'aethelheim'],
        kingdomIds: ['k-sol-1', 'k-sol-2', 'k-ash-1', 'k-vir-1', 'k-vir-5', 'k-umb-1', 'k-aeth-1'],
        empireIds: [
          'emp-solaria',
          'emp-ashenfell',
          'emp-virendra',
          'emp-umbralis',
          'emp-nadirah',
          'emp-kaelros',
          'emp-aethelheim',
        ],
        characterIds: ['ldr-aeth-1', 'ldr-ash-1', 'ldr-umb-1', 'ldr-sol-1', 'ldr-sol-2', 'ldr-vir-5', 'ldr-sol-6'],
        runeIds: ['lux-celestia', 'ignis-prime', 'umbra-abyss', 'zephyr-tempest'],
        warIds: ['war-5th-continental'],
        figures: [
          'Zenith Sovereign (Lv 100 • Mortal Apex)',
          'Arch-Marshal Vorak (Lv 99)',
          'Vespera Nightshade (Lv 98)',
          'Valerius Caesar (Lv 97)',
          'Kaelen Valerius (Lv 93)',
          'Sylvia Windrunner (Lv 80)',
          'Alistair Crown (Lv 71)',
        ],
        cause:
          'Vulkrath heavy armored ironclads and sky-dreadnoughts launched synchronized invasions across the Sunken Trench of Zarathune and the Thornwyld Canopy frontier.',
        summary:
          'In the present year 1492 AE, sky-dreadnought engines detonate over Aethelgard as Margrave Kaelen Valerius and Ranger General Sylvia hold the eastern ridge against Vulcanus legions. Simultaneously, Vespera Nightshade witnesses Nox-Eternal’s sealed Primordial Gateway rewriting its glyphs autonomously—correlating with surging seismic tremors across Frosthollow, Vulkrath, and the Stratosphere.',
        consequences:
          'Marks the climax of the Rune-Punk Revolution and the threshold of Astraveth’s darkest prophetic warning.',
        techAndMagicEvolution: 'Peak conventional runepunk warfare colliding unexpectedly with waking pre-human Primordial phenomena.',
      },
    ],
  },
  {
    id: 'ascension',
    order: 4,
    roman: 'ERA IV',
    name: 'The Impending Ascension',
    subtitle: 'Celestial Convergence & Void Breach',
    years: 'Future — Post 1492 AE',
    beginMarker: 'Post-1492 AE • Astral Prism Convergence',
    endMarker: 'Unresolved Horizon • Ascension or Genesis Reset',
    eraType: 'FUTURE PROPHECY • SPECULATIVE',
    isFuture: true,
    color: '#8B5CF6',
    accentColor: '#38BDF8',
    glowColor: 'rgba(139, 92, 246, 0.55)',
    bgGradient: 'from-purple-950/90 via-indigo-950 to-void-950',
    themeBadgeClass: 'bg-purple-500/15 text-purple-300 border-purple-500/40',
    panelBorderClass: 'border-purple-500/40',
    calendarNote: 'Speculative Post-1492 AE Horizon — Prophecies, Astral Telemetry & Unresolved Outcomes (Not Past Fact).',
    description:
      'Recorded exclusively in Astral Prism divinations, Noxmourn obsidian inscriptions, and seismic leyline extrapolations, Era IV charts what may unfold beyond 1492 AE. None of these events have yet transpired: ancient seals risk fracturing, dormant or resurrecting gods, saints, and demigods may stir, and humanity faces a razor edge between cosmic Ascension or complete civilizational unmaking.',
    civilizationLevel: 'Conditional future: either fragmented post-apocalyptic enclave citadels or ascended post-runepunk planetary governance.',
    magicalEvolution: 'Speculated transition from isolated 6-element circuits toward unified Six-Element Convergence & Cosmic Reality Weaving.',
    technologicalState: 'Theoretical beyond-runepunk astral conduits, dimensional rift stabilizers, and gravity-unfettered orbital rings.',
    keyEvents: [
      'Prophetic Warning: Gateway self-rewrite & awakening risk of Sealed Void Leviathan and Dormant Titans',
      'Divergent Forecast: Return/resurrection of Saint, Demigod & God-Tier existences and 7th Sovereign Pillar resonance',
      'Unresolved Outcome: Six-Element Reality Weaving Ascension vs. Ouroboros Planetary Reset',
    ],
    dominantMagic: 'Hypothesized Six-Element Convergence & Cosmic Reality Weaving',
    iconName: 'Sparkles',
    timelineEvents: [
      {
        id: 'era4-gateway-telemetry',
        title: 'Autonomous Gateway Rewrite & 7th Sovereign Pillar Resonance',
        date: 'Forecast: Near Post-1492 AE',
        periodLabel: 'Confirmed Early Telemetry',
        sortOrder: 1493,
        category: 'Omen & Convergence',
        verificationStatus: 'Prophetic',
        continentIds: ['umbralis', 'aethelheim', 'nadirah'],
        kingdomIds: ['k-umb-1', 'k-umb-2', 'k-aeth-2', 'k-nad-7'],
        empireIds: ['emp-umbralis', 'emp-aethelheim'],
        figures: [
          'Arch-Oracle Morrgath Voidlord (Lv 90 • Dormant Advisor)',
          'Dreadlord Malakor Shadowweaver (Lv 92)',
          'Commander Caelus Stratos (Lv 75)',
        ],
        cause:
          'Accumulated planetary mana exhaustion from 5th Continental War dreadnought cores straining Astraveth’s Reality Anchors.',
        summary:
          'Extrapolating from 1492 AE readings in Nox-Eternal and Cloud-Crest Watch void sensors, oracles project the 7th Sovereign Pillar initiating an involuntary harmonic pulse. Astral scholars distinguish this measurable leyline drift from apocalyptic folklore—warning that containment seals around Dreadlord Malakor’s post could weaken rapidly if war continues.',
        consequences:
          'Conditional Threat: May rupture the sealed Abyssal Gateway or open upper-stratospheric spatial tears across Aetherion.',
        techAndMagicEvolution: 'Experimental Halo Monolith null-frequency dampening arrays rushing to patch reality tears.',
      },
      {
        id: 'era4-seal-and-awakening-risk',
        title: 'Dormant Titan Stirring & Resurrecting Non-Mortal Existences',
        date: 'Forecast: Conditional Crisis Horizon',
        periodLabel: 'High-Risk Scenario',
        sortOrder: 1500,
        category: 'Omen & Convergence',
        verificationStatus: 'Prophetic',
        continentIds: ['umbralis', 'kaelros', 'virendra', 'ashenfell', 'solaria'],
        kingdomIds: ['k-umb-1', 'k-kael-1', 'k-vir-1', 'k-ash-1', 'k-sol-1'],
        empireIds: ['emp-kaelros', 'emp-virendra', 'emp-ashenfell'],
        figures: [
          'The Primordial Void Leviathan (Lv 135 • Sealed)',
          'Ymir-Vane (Lv 360 • Saint-Tier, Dormant)',
          'Silveth-Aer (Lv 580 • Demigod-Tier, Dormant)',
          'Ignis-Khor (Lv 780 • God-Tier, Dormant)',
          'Missing/Resurrecting Saint & Demigod Lineages',
        ],
        cause:
          'Excessive geothermal tapping of Ignis-Khor’s mantle cauldron, industrial root-poisoning near Yggdrasis, and continental nuclear-scale bombardment.',
        summary:
          'Prophetic scrolls warn that if mortal empires escalate beyond country-level attrition, sealed and dormant guardians beneath capital citadels may awaken—while ancient First Era Saints, Demigods, or forgotten divine wills could begin slow leyline resurrection. Crucially, prophets remain divided on whether awakening titans would annihilate trespassers or purge corrupted rulers.',
        consequences:
          'Uncertain: Could render conventional Lv 65–100 mortal armies obsolete unless realms coordinate planetary containment.',
        techAndMagicEvolution: 'Emergency pressure-relief spires attempting to transition Vulkrath & Frosthollow off mantle-core tapping.',
      },
      {
        id: 'era4-beyond-runepunk-convergence',
        title: 'Six-Element Convergence & Beyond-Runepunk Astral Engineering',
        date: 'Forecast: Divergent Path A (Ascension)',
        periodLabel: 'Theoretical Technological Leap',
        sortOrder: 1520,
        category: 'Arcane & Tech',
        verificationStatus: 'Prophetic',
        continentIds: ['aethelheim', 'nadirah', 'solaria', 'virendra'],
        kingdomIds: ['k-aeth-1', 'k-aeth-3', 'k-aeth-4', 'k-nad-5', 'k-sol-2'],
        empireIds: ['emp-aethelheim', 'emp-nadirah'],
        figures: [
          'Arch-Mechanist Orion Starfire (Lv 82)',
          'High Scholar Aurelia Sunforge (Lv 81)',
          'Grand Lady Celestia Starling (Lv 88)',
        ],
        cause:
          'Uniting Aetherion gravity mastery, Astraveth prism focusing, and Thornwyld bio-synthesis into a closed planetary lattice.',
        summary:
          'In the optimistic prophetic divergence, scholars move past explosive Ignis-combustion steam boilers to weave all six elements simultaneously through Zenith’s Starlight Rings—achieving zero-waste astral conduits capable of closing dimensional rifts and raising whole populations safely beyond scarcity without shattering the Lv 100 biological ceiling.',
        consequences:
          'Possible Outcome: Dissolution of imperial rivalries into a unified planetary defense network capable of coexisting with waking ancients.',
        techAndMagicEvolution: 'Projected transition from Runepunk combustion engines to Cosmic Reality Weaving circuits.',
      },
      {
        id: 'era4-ouroboros-judgment',
        title: 'The Trial of Ouroboros: Planetary Ascension or World Unmaking',
        date: 'Forecast: Unresolved Ultimate Horizon',
        periodLabel: 'Final Prophetic Bifurcation',
        sortOrder: 1600,
        category: 'Genesis & Cataclysm',
        verificationStatus: 'Prophetic',
        continentIds: ['aethelheim', 'solaria', 'kaelros', 'virendra', 'ashenfell', 'nadirah', 'umbralis'],
        kingdomIds: ['k-aeth-1', 'k-sol-2', 'k-umb-1', 'k-ash-1'],
        empireIds: ['emp-aethelheim'],
        characterIds: ['hid-3', 'tr-aeth-1', 'ldr-aeth-1', 'ldr-sol-2', 'ldr-umb-1'],
        runeIds: ['lux-celestia', 'umbra-abyss', 'ignis-prime', 'cryo-frostfang', 'zephyr-tempest', 'terra-monolith'],
        warIds: ['war-ascension-convergence'],
        figures: [
          'Aetherion-Zero, The Unwritten Absolute (Transgressed Lv 1 → Lv 999 Horizon)',
          'Ouroboros the World-Eater (Lv 990 • Primordial-Tier, Dormant)',
          'Zenith Sovereign (Lv 100 • Mortal Apex)',
        ],
        cause:
          'Fulfillment—or defiance—of the hidden cosmic trial codified inside Ouroboros’s Genesis Covenant, alongside the unresolved fracture between Level 999 and Level 1000.',
        summary:
          'Both the First Era Zero-Tablets beneath Astraveth and deepest Noxmourn archives converge on one grim prophecy: planetary imbalance and the fracture above Level 999 tie directly into Ouroboros’s slumber cycle. Should civilization cross the threshold of biosphere ruin, Ouroboros (`Lv 990`) may unmake and reset the world; yet ancient inscriptions speak of the Unwritten Absolute climbing once more from dust to resolve the final boundary. What actually happens remains completely unwritten.',
        consequences:
          'Wholly Unknown Outcome — the living conflict toward which Aetheria marches after 1492 AE.',
        techAndMagicEvolution: 'Outcome determines whether Aetheria ascends past mortal boundaries or reverts to a blank Primordial slate.',
      },
    ],
  },
];

/**
 * Seven-Continent Historical Trajectories across all 4 Canonical Eras.
 * Preserves all 7 official continent names and all 52 constituent kingdom assignments.
 */
export const CONTINENT_CHRONICLES = [
  {
    continentId: 'solaria',
    name: 'Zarathune',
    archetype: 'The Imperial Crownland',
    ancientCivilization: 'Sun-Quartz Temple Tribes & Early Valerius Principality',
    keyKingdomIds: ['k-sol-1', 'k-sol-2', 'k-sol-3', 'k-sol-4', 'k-sol-5', 'k-sol-6', 'k-sol-7', 'k-sol-8'],
    rivalContinents: ['Vulkrath (Industrial Siege Borders)', 'Noxmourn (Covert Court Infiltration)'],
    eraSnapshots: {
      primordial: 'Solar plains crystallized from upper stratospheric fallout of The First Sun Arch-Ascendant (Lv 168); earliest tribes forged quartz lenses.',
      empire: 'House Valerius erected Aethelgard and led the Solar side of the War of Three Thrones, while Veritas Free Republic carved democratic charters.',
      rune: 'Pioneered Sol-Rune precision rifles under Emperor Valerius Caesar (Lv 97) and Kaelen Valerius (Lv 93), defending the Aegis Wall at Veritas.',
      ascension: 'Prophesied test of Solar succession: whether Valerius bloodline fractures under 5th Continental War attrition or unites free & imperial realms.',
    },
  },
  {
    continentId: 'kaelros',
    name: 'Frosthollow',
    archetype: 'The Frozen Frostfang',
    ancientCivilization: 'Geothermal Rib-Carving Clans of Mount Kael',
    keyKingdomIds: ['k-kael-1', 'k-kael-2', 'k-kael-3', 'k-kael-4', 'k-kael-5', 'k-kael-6', 'k-kael-7', 'k-kael-8'],
    rivalContinents: ['Zarathune (Northern Raids)', 'Aetherion (Aerial Airway Disputes)'],
    eraSnapshots: {
      primordial: 'Frozen trenches locked around dormant Saint-Tier Ymir-Vane (Lv 360); clans inscribed ancestral laws along mountain ribs mistaken for stone.',
      empire: 'Twenty warring frost-clans fought brutal fjord wars until unifiers built Frostspire Hold and deep frost-iron vault halls.',
      rune: 'High-King Thorgar (Lv 96) & Queen Lyra (Lv 89) wield pneumatic cryo mines, dread-longships, and leviathan-oil geothermal furnaces in 1492 AE.',
      ascension: 'Volcanic vent destabilization could disturb Ymir-Vane’s millennia-long slumber, threatening hemispheric deep-freeze anomalies.',
    },
  },
  {
    continentId: 'virendra',
    name: 'Thornwyld',
    archetype: 'The Verdant Canopy',
    ancientCivilization: 'Primeval Root-Spires of Yggdrasis & Druidic Herds',
    keyKingdomIds: ['k-vir-1', 'k-vir-2', 'k-vir-3', 'k-vir-4', 'k-vir-5', 'k-vir-6', 'k-vir-7', 'k-vir-8'],
    rivalContinents: ['Vulkrath (Industrial Defoliation & Slag)'],
    eraSnapshots: {
      primordial: 'Germinated directly from mantle taproots of Demigod-Tier Silveth-Aer (Lv 580), raising four-kilometer living world-trees.',
      empire: 'Arch-Druidic Conclaves and Sylva Thorn monarchs guarded emerald canopies through isolationism and medicinal herb monopolies.',
      rune: 'Rowan Wildhart fused rune circuits with living plant DNA while Elora Leafwhisper (Lv 94) and Ranger General Sylvia (Lv 80) resist Vulkrath ironclads.',
      ascension: 'Industrial slag poisoning near Yggdrasis roots threatens biosphere backlash or dormant awakening of Silveth-Aer.',
    },
  },
  {
    continentId: 'ashenfell',
    name: 'Vulkrath',
    archetype: 'The Forge of Steel & Fire',
    ancientCivilization: 'Basalt Caldera Smiths & Crater Quarry Guilds',
    keyKingdomIds: ['k-ash-1', 'k-ash-2', 'k-ash-3', 'k-ash-4', 'k-ash-5', 'k-ash-6', 'k-ash-7', 'k-ash-8'],
    rivalContinents: ['Thornwyld (Canopy Frontier)', 'Zarathune (Sunken Trench)'],
    eraSnapshots: {
      primordial: 'Volcanic crust hardened above God-Tier Ignis-Khor (Lv 780), sealing hyper-dense mineral ores inside caldera basins.',
      empire: 'Militarized foundry barons forged siege bastions during the War of Three Thrones, surviving through relentless basalt fortification.',
      rune: 'Rifled rune-barrels, Vulkan-7 warships, 40-league rail guns, and Vorak the Undying (Lv 99) propelled Vulkrath into 1492 AE total mobilization.',
      ascension: 'Oracle telemetry warns deep borehole tapping into Ignis-Khor’s geothermal chamber risks mantle rupture across southern hemispheres.',
    },
  },
  {
    continentId: 'nadirah',
    name: 'Aetherion',
    archetype: 'The Floating Cloud-Realm',
    ancientCivilization: 'High-Altitude Glider Monks & Sky-Isle Navigators',
    keyKingdomIds: ['k-nad-1', 'k-nad-2', 'k-nad-3', 'k-nad-4', 'k-nad-5', 'k-nad-6', 'k-nad-7'],
    rivalContinents: ['Frosthollow (Airway Clashes)', 'Zarathune (Corsair Flagship Hijackings)'],
    eraSnapshots: {
      primordial: 'Sky archipelagos tore skyward inside anti-gravity eddies sustained by living Emperor-Tier wyrm Zephyros (Lv 245).',
      empire: 'Isolated cloud city-states traded via wind-gliders until Nimbus ports and Altair courts formalized sky-lane navigation codes.',
      rune: 'Shed wyrm scales fueled Tariq Al-Nadir’s 300+ sky-dreadnoughts (Lv 95) and Orion Starfire’s Hover-Spire gravity technology in 1492 AE.',
      ascension: 'Stratospheric watchers at Cloud-Crest warn dimensional void fissures could sever anti-gravity currents sustaining the floating islands.',
    },
  },
  {
    continentId: 'umbralis',
    name: 'Noxmourn',
    archetype: 'The Abyssal Trenchlands',
    ancientCivilization: 'Cavern Shadow-Scribes & Abyssal Seal Keepers',
    keyKingdomIds: ['k-umb-1', 'k-umb-2', 'k-umb-3', 'k-umb-4', 'k-umb-5', 'k-umb-6', 'k-umb-7'],
    rivalContinents: ['Astraveth (Abyssal Straits)', 'Zarathune (Shadow Diplomacy)'],
    eraSnapshots: {
      primordial: 'Abyssal trenches formed around Sealed Emperor-Tier Primordial Void Leviathan (Lv 135), mutating cavern vaults into veil-magic sanctums.',
      empire: 'Shadow Conclaves carved Nox-Eternal and sealed the 60-foot Primordial Gateway, preserving censored First Era betrayal records.',
      rune: 'Vespera Nightshade (Lv 98), Dreadlord Malakor (Lv 92), and Zarek Nightstalker (Lv 87) dominate espionage while monitoring glowing gateway cracks in 1492 AE.',
      ascension: 'Gateway self-rewrite threatens either release of sealed abyssal entities or forced disclosure of lost First Era truths.',
    },
  },
  {
    continentId: 'aethelheim',
    name: 'Astraveth',
    archetype: 'The Sanctuary of Celestial Pillars',
    ancientCivilization: 'Monastic Ring-Builders & Primordial Tablet Custodians',
    keyKingdomIds: ['k-aeth-1', 'k-aeth-2', 'k-aeth-3', 'k-aeth-4', 'k-aeth-5', 'k-aeth-6'],
    rivalContinents: ['Noxmourn (Astral Straits)', 'Vulkrath (Treaty Restraint Enforcement)'],
    eraSnapshots: {
      primordial: 'Prismatic plateaus rose directly atop Ouroboros’s planetary core axis (Lv 990), stabilizing early continental rifts.',
      empire: 'Raised the levitating Starlight Rings and Halo Monolith academies, hosting the earliest 49 Supremes Assemblies.',
      rune: 'Zenith Sovereign (Lv 100 Mortal Apex), Dormant Oracle Morrgath (Lv 90), and Lady Celestia (Lv 88) enforce the 860 AE treaty order through 1492 AE.',
      ascension: 'Centerpiece of prophecy: must balance failing reality anchors, Morrgath’s final warnings, and the Trial of Ouroboros.',
    },
  },
];

export function getEraById(eraId) {
  return ERAS_DATA.find((e) => e.id === eraId) || ERAS_DATA[2];
}
