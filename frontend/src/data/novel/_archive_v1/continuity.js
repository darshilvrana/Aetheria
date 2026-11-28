/**
 * AETHERIA: OFFICIAL WEBNOVEL CONTINUITY BIBLE & TIMELINE LEDGER
 * Tracks canonical chronology, character locations, knowledge states, injuries,
 * rune/artifact statuses, and active military movements across all published chapters.
 */

export const NOVEL_CONTINUITY_LEDGER = {
  currentHistoricalEraId: 'rune',
  currentCanonicalYear: '1492 AE',
  chronologyOrder: [
    {
      chapterId: 1,
      displayLabel: 'Prologue',
      title: 'Prologue: The Shattered Rune-Pillar',
      dateAnchor: '1492 AE — Nightfall & Midnight (Day 1)',
      location: 'Sky-Citadel of Aethelgard & Sunken Thrones Valley (Zarathune / k-sol-1)',
      characterStates: [
        {
          leaderId: 'ldr-sol-2',
          name: 'Margrave Kaelen Valerius',
          location: 'Aethelgard Outer Bastions (First Outer Rune-Pillar Ruin)',
          injuries: 'Minor quartz shrapnel temple crease above left brow',
          knowledgeAcquired: [
            'Unregistered Vulkrath dreadnoughts mounted forbidden Tier-5 Noxmourn Void matrices.',
            'Corruptive dark geometric void-splinters were pre-seeded inside Aethelgard Pillar bedrock prior to attack.',
            'Extracted a mysterious 3-inch dark crystalline seven-ray star cipher needle from the shattered foundation.'
          ],
          powerState: 'Lv 93 Legendary Mortal — depleted Lux/Ignis sniper reserve; intact Sun-Blade',
        },
        {
          leaderId: 'ldr-sol-1',
          name: 'Emperor Valerius Caesar',
          location: 'Solstice Citadel Tower, Aethelgard',
          injuries: 'Unharmed',
          knowledgeAcquired: [
            'Unchained First Sun Sanctuary Capacitor Vaults; repelled flagship Void beam with Lv 97 radiance.',
            'Suspects coordinated conspiracy between Noxmourn Void hardware, Vulkrath shells, and Zenith silence.'
          ],
          powerState: 'Lv 97 Legendary Mortal — publicly guarding broken barrier sky gap',
        },
        {
          leaderId: 'ldr-vir-5',
          name: 'Ranger General Sylvia Windrunner',
          location: 'Eastern Spur Viaduct, Sunken Thrones Valley',
          injuries: 'Light smoke inhalation; intact bow/squad',
          knowledgeAcquired: [
            'Decimated General Blastward advance steam-cannons with Zephyr Vanguard.',
            'Observed unnatural violet First-Era tectonic light bleeding upward from cracked valley mud.'
          ],
          powerState: 'Lv 80 Upper Sovereign — maintaining eastern ridge flank',
        },
        {
          leaderId: 'ldr-sol-6',
          name: 'Prince Alistair Crown',
          location: 'Departed Aethelgard Upper Moorings -> Aetherion Cloud Seas (23:55 hrs)',
          injuries: 'Healthy at departure',
          knowledgeAcquired: [
            'Ordered under urgent military dispatch aboard The Celestial Sabre toward Aero-Nadir.'
          ],
          powerState: 'Lv 71 Sovereign-Class Mortal',
        },
      ],
      plotConsequences: [
        '860 AE Supreme Assembly Deterrence Charter broken; 5th Continental War ignites globally.',
        'First Outer Rune-Pillar destroyed; northern barrier dome compromised; deep leyline tremors radiate southwest.',
        'Gideon Ironheart dispatched to compel Veritas Free Republic mobilization.'
      ],
    },
    {
      chapterId: 2,
      displayLabel: 'Chapter 1',
      title: 'Chapter 1: Whispers of the 49th Sovereign',
      dateAnchor: '1492 AE — Late Night (Day 1, ~1 hr post Pillar Fracture)',
      location: 'Nox-Eternal Inverted Galleries & Primordial Abyssal Gateway (Noxmourn / k-umb-1)',
      characterStates: [
        {
          leaderId: 'ldr-umb-1',
          name: 'Shadow Sovereign Vespera Nightshade',
          location: 'Ascending from Nox-Eternal via Brine-Shuttle -> Surface / Aetherion Transit',
          injuries: 'Transient neural nosebleed & residual frost-violet vein stress from Primordial memory download',
          knowledgeAcquired: [
            'Aethelgard beacon collapse triggered the Primordial Gateway autonomous matrix rewrite.',
            'Received compressed First Era witness memories of the 49 Supremes Schism & War of Three Thrones censorship.',
            'Recovered broken glowing 2-inch triangular Primordial Tablet fragment showing coordinates toward Solaria/Aetherion and the prophecy title: The Sovereign Slayer.',
            'Uncovered High Infiltrator Corvus Ravenshade conspiracy smuggling Tier-5 Void resonators disguised inside Baron Varian ore shipments.'
          ],
          powerState: 'Lv 98 Legendary Mortal — holding Primordial shard; concealed envoy departure',
        },
        {
          leaderId: 'ldr-umb-2',
          name: 'Dreadlord Malakor Shadowweaver',
          location: 'Terrace Ten Gate Chamber (Nox-Eternal Abyssal Drop)',
          injuries: 'Severe strain holding Lv 92 Gravity Wards over stirring Sleeper vibrations',
          knowledgeAcquired: [
            'Confirms The Primordial Void Leviathan (hid-1, Lv 135 Sealed) shifted deep beneath trench bedrock.',
            'Received Cabinet medical/monitoring reinforcement via Mistress Maeve Duskweaver.'
          ],
          powerState: 'Lv 92 Legendary Mortal — anchored continuously on Containment Post',
        },
        {
          leaderId: 'ldr-umb-3',
          name: 'Master Zarek Nightstalker',
          location: 'Eclipse Trench Free Syndicate Docks (k-umb-5) — Lockdown Sweep',
          injuries: 'Unharmed',
          knowledgeAcquired: [
            'Learned his 1475–1489 AE Three Regicides may have unintentionally served an older pruning design.',
            'Charged with arresting Corvus harbor captains and freezing unauthorized dark-ore exports.'
          ],
          powerState: 'Lv 87 Upper Sovereign — executing internal Cabinet purge',
        },
      ],
      plotConsequences: [
        'High Infiltrator Corvus fled Nox-Eternal via submersible after slipping Zenith calibration wax seals onto smuggled dreadnought resonators.',
        'Vespera left Maeve & Varian holding home security while traveling stealthily toward Aetherion Customs Pier 8.'
      ],
    },
    {
      chapterId: 3,
      displayLabel: 'Chapter 2',
      title: 'Chapter 2: The Dreadnought Fleet at Sunset',
      dateAnchor: '1492 AE — Sunset to Midnight (Day 2, ~24–30 hrs post Prologue)',
      location: 'Aetherion Cloud Seas & Aero-Nadir Apex Sky-Harbor (Aetherion / k-nad-1)',
      characterStates: [
        {
          leaderId: 'ldr-sol-6',
          name: 'Sky-Captain Prince Alistair Crown',
          location: 'Aero-Nadir Apex Wind-Observatory (k-nad-1)',
          injuries: 'Shotgun/pistol ballistics graze on left shoulder collar & bruised rib cage (wind-silk bandaged)',
          knowledgeAcquired: [
            'Captain Vivienne Du Pont (Lv 78) and Frosthollow Stormhaven harpoon sloops ambushed Zarathune convoy under artificial storm lures.',
            'Experienced direct terrifying combat reality of Lv 198 Emperor-Tier Tempest-Behemoth "Oculus Rex" (tr-nad-10).',
            'Learned Zenith-dust Void dampeners blinded Strato-Haven radar towers.',
            'Underwrote 11M solar bullion Aurumvale credit line to unleash 60 Aetherion Sky-Dreadnoughts.',
            'Learned Aethelgard Pillar broke AND Shadow Sovereign Vespera just docked below at Customs Pier 8.'
          ],
          powerState: 'Lv 71 Sovereign-Class Mortal — battle-seasoned; Celestial Sabre undergoing Slip Four capacitor refit',
        },
        {
          leaderId: 'ldr-nad-1',
          name: 'Grand Admiral Tariq Al-Nadir',
          location: 'Aero-Nadir Apex Admiralty',
          injuries: 'Unharmed',
          knowledgeAcquired: [
            'Confirmed Valerius Caesar official triple-seal war cipher and Aethelgard optical distress confirm.',
            'Mobilized First and Third Dreadnought Battle Squadrons under 860 AE mutual defense.',
            'Ordered controlled armed reception for Noxmourn envoy docking at Customs Eight.'
          ],
          powerState: 'Lv 95 Legendary Mortal — launching 60-vessel Armada mobilization',
        },
      ],
      plotConsequences: [
        '60 Aetherion Sky-Dreadnought Cruisers mobilized for Solaria defense alongside Princess Zephyrina (Lv 91) and Arch-Mechanist Orion Starfire (Lv 82).',
        'Vespera Nightshade arrives physically at Aero-Nadir Customs Pier Eight—placing Noxmourn, Aetherion, and Solaria (Alistair) in the same floating city at midnight.'
      ],
    },
    {
      chapterId: 4,
      displayLabel: 'Chapter 3',
      title: 'Chapter 3: The Midnight Parley of Aero-Nadir',
      dateAnchor: '1492 AE — Midnight to Dawn (Day 2–3)',
      location: 'Aero-Nadir Apex Wind-Observatory & Slip Four Drydocks (Aetherion / k-nad-1)',
      characterStates: [
        {
          leaderId: 'ldr-umb-1',
          name: 'Shadow Sovereign Vespera Nightshade',
          location: 'Departed Aero-Nadir aboard Silver Gale -> Astraveth',
          injuries: 'Unharmed',
          knowledgeAcquired: [
            'Confirmed her Primordial Tablet shard resonates with Kaelen Valerius’s 7-Ray Cipher Needle, projecting the 7 continental anchor-seals.',
            'Captured a Noxmourn sleeper agent wearing an Astraveth Astral Prism courier cuff.'
          ],
          powerState: 'Lv 98 Legendary Mortal — flying east with Sky Princess Zephyrina Aeros',
        },
        {
          leaderId: 'ldr-sol-6',
          name: 'Sky-Captain Prince Alistair Crown',
          location: 'Vanguard Point aboard repaired The Celestial Sabre -> Zarathune',
          injuries: 'Healing left shoulder graze',
          knowledgeAcquired: [
            'Saved Slip Four Sol-Salt fuel barges alongside Vespera and Zephyrina.',
            'Sailing south at dawn at the head of 60 Aetherion Sky-Dreadnought Cruisers.'
          ],
          powerState: 'Lv 71 Sovereign-Class Mortal',
        },
      ],
      plotConsequences: [
        '60 Aetherion Sky-Dreadnought Cruisers launch south toward Zarathune at dawn.',
        'Vespera Nightshade and Sky Princess Zephyrina Aeros fly east toward Astraveth to confront Zenith.'
      ],
    },
    {
      chapterId: 5,
      displayLabel: 'Chapter 4',
      title: 'Chapter 4: Iron & Ash at the Aegis Wall',
      dateAnchor: '1492 AE — Morning to Dusk (Day 3)',
      location: 'Aegis Fortress-Wall & Ash-Spine Gap (Zarathune / k-sol-8)',
      characterStates: [
        {
          leaderId: 'ldr-sol-2',
          name: 'Margrave Kaelen Valerius',
          location: 'Aegis Fortress-Wall Command Hall (k-sol-8)',
          injuries: 'Bruised ribs from Arch-Marshal Vorak duel; healing temple crease',
          knowledgeAcquired: [
            'Fought Arch-Marshal Vorak the Undying (Lv 99) in the breached gatehouse.',
            'Recovered a Noxmourn Void-relay housing from a destroyed Vulkrath crawler.'
          ],
          powerState: 'Lv 93 Legendary Mortal',
        },
        {
          leaderId: 'ldr-vir-1',
          name: 'Arch-Druidess Elora Leafwhisper',
          location: 'Ash-Spine Gap Eastern Ridge -> Aegis Wall (k-vir-1 / k-sol-8)',
          injuries: 'Unharmed',
          knowledgeAcquired: [
            'Committed Thornwyld’s Canopy Vanguard under the 860 AE defense covenant, immobilizing Emberfall’s Siege-Colossi.'
          ],
          powerState: 'Lv 94 Legendary Mortal',
        },
      ],
      plotConsequences: [
        'Premier Cassian Blade invokes Emergency Article Four to mobilize all Veritas Free Republic militias.',
        'Arch-Marshal Vorak withdraws two miles south after losing Siege-Colossus drive cores.'
      ],
    },
    {
      chapterId: 6,
      displayLabel: 'Chapter 5',
      title: 'Chapter 5: The Silent Spire of Zenith',
      dateAnchor: '1492 AE — Morning to Noon (Day 4)',
      location: 'Celestial Spire of Zenith & Astral Prism Rings (Astraveth / k-aeth-1)',
      characterStates: [
        {
          leaderId: 'ldr-aeth-1',
          name: 'Zenith Sovereign',
          location: 'Spire Crown Rotunda, Zenith (k-aeth-1)',
          injuries: 'Unharmed',
          knowledgeAcquired: [
            'Matched Zenith’s white-crystal First Era keystone against Vespera’s shard, revealing Frosthollow’s seal flickering.',
            'Ordered Prism Tribunal audit of Arch-Oracle Morrgath Voidlord and dispatched 20 Prism Cruisers to Altair.'
          ],
          powerState: 'Lv 100 Mortal Apex',
        },
        {
          leaderId: 'ldr-umb-5',
          name: 'High Infiltrator Corvus Ravenshade',
          location: 'Fugitive — escaped Astraveth via stolen blink-sigil',
          injuries: 'Unharmed',
          knowledgeAcquired: [
            'Attempted to assassinate Vespera and seize Zenith’s keystone for the 49th Sovereign.'
          ],
          powerState: 'Lv 74 Sovereign-Class Mortal — active fugitive',
        },
      ],
      plotConsequences: [
        'Grand Lady Celestia Starling assumes interim Prism oversight and leads 20 Astraveth Prism Cruisers to guard Altair against High-King Thorgar Ironbeard’s frost-fleet.',
        'Three First Era fragments (Aethelgard needle, Noxmourn shard, Zenith keystone) are now confirmed as keys to the seven continental seals.'
      ],
    },
  ],
};
