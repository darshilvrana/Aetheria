import { VOLUME_ONE_SERIES_BIBLE } from './novel/seriesBible.js';
import { VOLUME_ONE_ROADMAP, TOTAL_PLANNED_VOLUME_CHAPTERS } from './novel/roadmap.js';

export function extractChapterSections(paragraphs = []) {
  const sections = [];
  paragraphs.forEach((p, idx) => {
    if (typeof p === 'string' && /^Section\s+[IVXLC]+\s+[—-]/i.test(p.trim())) {
      sections.push({
        id: `sec-${idx}`,
        paragraphIndex: idx,
        title: p.trim(),
      });
    }
  });
  return sections;
}

export const VOLUME_METADATA = {
  title: VOLUME_ONE_SERIES_BIBLE.volumeTitle,
  subtitle: '1,000+ Chapter Continuous Progression Saga • 3,000–5,000+ Words Per Chapter',
  protagonistName: VOLUME_ONE_SERIES_BIBLE.protagonist.name,
  protagonistId: VOLUME_ONE_SERIES_BIBLE.protagonist.entityId,
  startingLevel: 1,
  targetMortalApexGoal: 999,
  ultimateBoundary: 1000,
  finalThreatName: VOLUME_ONE_SERIES_BIBLE.antagonistForce.name,
  finalThreatId: VOLUME_ONE_SERIES_BIBLE.antagonistForce.entityId,
  plannedTotalChapters: TOTAL_PLANNED_VOLUME_CHAPTERS,
  totalArcs: VOLUME_ONE_ROADMAP.length,
};

// Lightweight metadata catalog (with bidirectional artifactIds); full prose streams from PostgreSQL via /api/chapters.
export const CHAPTERS_DATA = [
  {
    "id": 1,
    "slug": "chapter-1",
    "arcId": "arc-1",
    "arcTitle": "Arc I — The Fall Beyond Ascension",
    "status": "published",
    "chapterLabel": "Chapter 1",
    "title": "Chapter 1: The Fracture Above Nine-Nine-Nine",
    "subtitle": "1492 AE • Zero-Horizon Fracture & Halo Monolithic Commonwealth (Astraveth)",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 1,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "November 28, 2026",
    "continentIds": [
      "aethelheim",
      "solaria",
      "ashenfell"
    ],
    "kingdomIds": [
      "k-aeth-4",
      "k-aeth-1"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-aeth-4",
      "hid-3"
    ],
    "runeIds": [
      "lux-celestia",
      "ignis-prime",
      "zephyr-tempest",
      "terra-monolith",
      "umbra-abyss",
      "cryo-frostfang"
    ],
    "warIds": [
      "war-ascension-convergence",
      "war-5th-continental"
    ],
    "frontlineIds": [],
    "artifactNames": [
      "Zero-Tablet (Subterranean Halo Slate)",
      "Halo Survey Mana-Caliper & Brass Compass",
      "Nullified Ignis-Primer Carbine"
    ],
    "precedingEventIds": [
      "era3-present-1492ae"
    ],
    "summary": "Attempting to cross from Level 999 into Level 1000, Aetherion-Zero encounters an ancient counter-script sealed with the Serpent’s Ring—casting his immortal Source down into a fragile Level 1 mortal body beneath Halo Monolithic Commonwealth in 1492 AE.",
    "wordCount": 3509,
    "readTime": "16 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — The Silent Horizon Beyond Nine-Nine-Nine"
      },
      {
        "id": "sec-16",
        "paragraphIndex": 16,
        "title": "Section II — The Refusal of the Axiom"
      },
      {
        "id": "sec-30",
        "paragraphIndex": 30,
        "title": "Section III — Breath in Cold Limestone"
      },
      {
        "id": "sec-64",
        "paragraphIndex": 64,
        "title": "Section IV — The Cost of Knowing Without Strength"
      },
      {
        "id": "sec-104",
        "paragraphIndex": 104,
        "title": "Section V — The First Ledger of Mortality"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-enh-zero-compass",
      "art-enh-nullified-carbine",
      "art-ldr-hid-3",
      "art-prim-ch1-zero-tablet",
      "art-prim-zero-horizon-seal"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 2,
    "slug": "chapter-2",
    "arcId": "arc-1",
    "arcTitle": "Arc I — The Fall Beyond Ascension",
    "status": "published",
    "chapterLabel": "Chapter 2",
    "title": "Chapter 2: The Iron Price of Breath",
    "subtitle": "1492 AE • Halo Artisans’ Quarter & Bram’s Remedies (Astraveth)",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 1,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "November 28, 2026",
    "continentIds": [
      "aethelheim"
    ],
    "kingdomIds": [
      "k-aeth-4",
      "k-aeth-2",
      "k-aeth-5"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-aeth-4"
    ],
    "runeIds": [
      "lux-celestia",
      "ignis-prime",
      "terra-monolith"
    ],
    "warIds": [
      "war-5th-continental"
    ],
    "frontlineIds": [],
    "artifactNames": [
      "Recalibrated Copper Lux-Filament Lamp",
      "Willow-Bark Poultice & Rib Linen",
      "Halo Academy Ink-Scribe Pass"
    ],
    "precedingEventIds": [
      "era3-vane-engine"
    ],
    "summary": "Nursing cracked ribs across Halo’s lower streets, Aetherion-Zero repairs an imbalanced copper Lux-lamp coil by pure mechanical precision—exposing a hidden refraction flaw in Vane’s 500 BCE schematics and earning covert entry to Annex Seven through Apprentice Lyra Vance.",
    "wordCount": 3410,
    "readTime": "16 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — The Arithmetic of Copper and Bone"
      },
      {
        "id": "sec-18",
        "paragraphIndex": 18,
        "title": "Section II — The Flaw in Vane's Copper Circle"
      },
      {
        "id": "sec-41",
        "paragraphIndex": 41,
        "title": "Section III — Patrol Boots on Rainy Cobbles"
      },
      {
        "id": "sec-67",
        "paragraphIndex": 67,
        "title": "Section IV — An Unlikely Bargain Beneath the Stairs"
      },
      {
        "id": "sec-86",
        "paragraphIndex": 86,
        "title": "Section V — Stepping Into the Mist of Halo"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-enh-lux-filament-lamp",
      "art-enh-nullified-carbine",
      "art-ldr-hid-3",
      "art-prim-zero-horizon-seal"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 3,
    "slug": "chapter-3",
    "arcId": "arc-1",
    "arcTitle": "Arc I — The Fall Beyond Ascension",
    "status": "published",
    "chapterLabel": "Chapter 3",
    "title": "Chapter 3: Margins of the Broken Slate",
    "subtitle": "1492 AE • Archive Annex Seven & Sub-Foundry Ledges (Astraveth)",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 2,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "November 28, 2026",
    "continentIds": [
      "aethelheim",
      "solaria",
      "ashenfell",
      "umbralis"
    ],
    "kingdomIds": [
      "k-aeth-4",
      "k-aeth-2",
      "k-sol-1"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-aeth-4"
    ],
    "runeIds": [
      "lux-celestia",
      "terra-monolith"
    ],
    "warIds": [
      "war-5th-continental",
      "war-ascension-convergence"
    ],
    "frontlineIds": [],
    "artifactNames": [
      "Pre-Genesis Meridian Tuning Ratio Bevel",
      "Annex Seven Charcoal Rubbing"
    ],
    "precedingEventIds": [
      "era3-present-1492ae"
    ],
    "summary": "Infiltrating Archive Annex Seven beneath High Scholar Aurelia Sunforge’s nose, Aetherion-Zero decodes the Pre-Genesis Meridian Tuning Ratio along Vault Three’s bevel—safely advancing to Level 2 Trained Mortal before spotting Null-quartz smugglers below.",
    "wordCount": 3081,
    "readTime": "14 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — White Marble and Stolen Shadows"
      },
      {
        "id": "sec-19",
        "paragraphIndex": 19,
        "title": "Section II — Reading the Second Edge"
      },
      {
        "id": "sec-47",
        "paragraphIndex": 47,
        "title": "Section III — The First Breath Beyond Dust"
      },
      {
        "id": "sec-69",
        "paragraphIndex": 69,
        "title": "Section IV — Footsteps on the West Stair"
      },
      {
        "id": "sec-82",
        "paragraphIndex": 82,
        "title": "Section V — Wind Along the Sub-Foundry Ledges"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-enh-lux-filament-lamp",
      "art-sov-aurelia-lux-staff",
      "art-ldr-hid-3",
      "art-prim-ch1-zero-tablet"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 4,
    "slug": "chapter-4",
    "arcId": "arc-1",
    "arcTitle": "Arc I — The Fall Beyond Ascension",
    "status": "published",
    "chapterLabel": "Chapter 4",
    "title": "Chapter 4: Wait Beneath the Copper Arc",
    "subtitle": "1492 AE • Sub-Chute Four & Clocktower Print-Cellar (Astraveth)",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 2,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "November 28, 2026",
    "continentIds": [
      "aethelheim"
    ],
    "kingdomIds": [
      "k-aeth-4",
      "k-aeth-1",
      "k-aeth-2"
    ],
    "characterIds": [
      "tr-aeth-1",
      "hid-3"
    ],
    "runeIds": [
      "cryo-frostfang",
      "umbra-abyss",
      "lux-celestia"
    ],
    "warIds": [
      "war-ascension-convergence"
    ],
    "frontlineIds": [],
    "artifactNames": [
      "Black Wax Double-Arc Courier Seal",
      "Sub-Chute Four Fracture-Quartz Splinter",
      "Severed 340 PSI Cryo-Return Collar"
    ],
    "precedingEventIds": [
      "era4-ouroboros-judgment"
    ],
    "summary": "Rupturing a 340 PSI Cryo coolant manifold in Sub-Chute Four, Aetherion-Zero neutralizes three smugglers and captures a black wax coil-seal—revealing that a Prism factor predicted his exact 40-fathom fall three nights before it happened.",
    "wordCount": 3113,
    "readTime": "14 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Descent Into the Sub-Foundry Trench"
      },
      {
        "id": "sec-18",
        "paragraphIndex": 18,
        "title": "Section II — Cold Vapor and Acoustic Geometry"
      },
      {
        "id": "sec-38",
        "paragraphIndex": 38,
        "title": "Section III — The Coil Inside the Wax Seal"
      },
      {
        "id": "sec-61",
        "paragraphIndex": 61,
        "title": "Section IV — Sounding the Alarm Before Dusk"
      },
      {
        "id": "sec-79",
        "paragraphIndex": 79,
        "title": "Section V — A Spark Under Midnight Glass"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-enh-halo-cryo-collar"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 5,
    "slug": "chapter-5",
    "arcId": "arc-1",
    "arcTitle": "Arc I — The Fall Beyond Ascension",
    "status": "published",
    "chapterLabel": "Chapter 5",
    "title": "Chapter 5: The Ledger of Three Continents",
    "subtitle": "1492 AE • Halo Telegraph Plazas & East Pylon Approach (Astraveth)",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 2,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "November 28, 2026",
    "continentIds": [
      "aethelheim",
      "solaria",
      "umbralis",
      "ashenfell",
      "nadirah"
    ],
    "kingdomIds": [
      "k-aeth-4",
      "k-aeth-5",
      "k-sol-1"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-aeth-4"
    ],
    "runeIds": [
      "lux-celestia",
      "ignis-prime",
      "zephyr-tempest"
    ],
    "warIds": [
      "war-5th-continental",
      "war-ascension-convergence"
    ],
    "frontlineIds": [],
    "artifactNames": [
      "Pre-Engine Apocrypha Double-Arc Envelopes",
      "Proctor Korr’s Noon Freight Authorization"
    ],
    "precedingEventIds": [
      "era3-present-1492ae"
    ],
    "summary": "Matching three continental anchors on Vault Three rubbings, Aetherion-Zero learns the Sub-Chute Four smugglers were silenced in custody before dawn—and accompanies Lyra Vance onto East Cableway Pylon Four to intercept Proctor Korr.",
    "wordCount": 3099,
    "readTime": "14 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Silence in the Print-Cellar"
      },
      {
        "id": "sec-26",
        "paragraphIndex": 26,
        "title": "Section II — Debt Settled in Silver Copper"
      },
      {
        "id": "sec-49",
        "paragraphIndex": 49,
        "title": "Section III — Ash Over the Telegraph Lines"
      },
      {
        "id": "sec-65",
        "paragraphIndex": 65,
        "title": "Section IV — Bargaining With a Mortar Cart"
      },
      {
        "id": "sec-80",
        "paragraphIndex": 80,
        "title": "Section V — Wind Before the Noon Bell"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 6,
    "slug": "chapter-6",
    "arcId": "arc-1",
    "arcTitle": "Arc I — The Fall Beyond Ascension",
    "status": "published",
    "chapterLabel": "Chapter 6",
    "title": "Chapter 6: Ash on the Tramway Cables",
    "subtitle": "1492 AE • East Suspension Cableway Pylon Four (Astraveth)",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 3,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "November 28, 2026",
    "continentIds": [
      "aethelheim",
      "nadirah"
    ],
    "kingdomIds": [
      "k-aeth-4",
      "k-aeth-5",
      "k-aeth-2"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-aeth-4"
    ],
    "runeIds": [
      "ignis-prime",
      "zephyr-tempest",
      "lux-celestia"
    ],
    "warIds": [
      "war-ascension-convergence"
    ],
    "frontlineIds": [],
    "artifactNames": [
      "Rescued Oilcloth Salvage Manifest Ledger",
      "Silver Winged-Prism Key",
      "Nimbus Passage Slip"
    ],
    "precedingEventIds": [
      "era3-skyfleet-era"
    ],
    "summary": "Turning Pylon Four’s suspension cable tension against Level 14 and Level 18 Prism enforcers, Aetherion-Zero recovers Korr’s manifest ledger linking Vault Three shards to an Astral Prism account and ascends to Level 3 Trained Mortal.",
    "wordCount": 3136,
    "readTime": "14 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Steel Cables Over Five Miles of Sky"
      },
      {
        "id": "sec-20",
        "paragraphIndex": 20,
        "title": "Section II — The Scythe of Tension"
      },
      {
        "id": "sec-50",
        "paragraphIndex": 50,
        "title": "Section III — Pursuit Up the Hanging Steps"
      },
      {
        "id": "sec-73",
        "paragraphIndex": 73,
        "title": "Section IV — The Third Notch Beneath Noon"
      },
      {
        "id": "sec-93",
        "paragraphIndex": 93,
        "title": "Section V — Shadows Behind the Noon Bells"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-saint-pier9-prism-key"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 7,
    "slug": "chapter-7",
    "arcId": "arc-1",
    "arcTitle": "Arc I — The Fall Beyond Ascension",
    "status": "published",
    "chapterLabel": "Chapter 7",
    "title": "Chapter 7: What Sunforge Refused to Ink",
    "subtitle": "1492 AE • Halo Southern Gondola Moorings & Cloud Sea Descent",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 3,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "November 28, 2026",
    "continentIds": [
      "aethelheim",
      "nadirah",
      "solaria"
    ],
    "kingdomIds": [
      "k-aeth-4",
      "k-aeth-6",
      "k-nad-1"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-aeth-6",
      "ldr-aeth-4"
    ],
    "runeIds": [
      "zephyr-tempest",
      "lux-celestia"
    ],
    "warIds": [
      "war-5th-continental",
      "war-ascension-convergence"
    ],
    "frontlineIds": [],
    "artifactNames": [
      "Freighter Amber Wind",
      "Five-Line Zephyr Rotor Shunt Schematic"
    ],
    "precedingEventIds": [
      "era3-present-1492ae"
    ],
    "summary": "Cornered by a Level 22 Elite Mortal tracker of Ethereal Anchor Sovereign Watch, Aetherion-Zero suffers a blade slash and escapes through boiler-gas flash—boarding Captain Marek’s southbound sky-freighter Amber Wind.",
    "wordCount": 3068,
    "readTime": "14 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Eyes Along the Sky-Walks"
      },
      {
        "id": "sec-21",
        "paragraphIndex": 21,
        "title": "Section II — The Gulf of Level Twenty-Two"
      },
      {
        "id": "sec-44",
        "paragraphIndex": 44,
        "title": "Section III — Blind White Between Iron Arches"
      },
      {
        "id": "sec-62",
        "paragraphIndex": 62,
        "title": "Section IV — Timber Cargo and Five-Line Coin"
      },
      {
        "id": "sec-84",
        "paragraphIndex": 84,
        "title": "Section V — Beneath the Cloud Sea"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 8,
    "slug": "chapter-8",
    "arcId": "arc-1",
    "arcTitle": "Arc I — The Fall Beyond Ascension",
    "status": "published",
    "chapterLabel": "Chapter 8",
    "title": "Chapter 8: Below the Cloud-Crest Beams",
    "subtitle": "1492 AE • Cloud-Crest Watch Checkpoint (Aetherion–Astraveth Descent)",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 3,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "November 28, 2026",
    "continentIds": [
      "aethelheim",
      "nadirah"
    ],
    "kingdomIds": [
      "k-nad-7",
      "k-aeth-4"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-nad-7"
    ],
    "runeIds": [
      "zephyr-tempest",
      "lux-celestia"
    ],
    "warIds": [
      "war-5th-continental"
    ],
    "frontlineIds": [],
    "artifactNames": [
      "Recalibrated Bilge Shunt",
      "Amber Wind Ballast Register"
    ],
    "precedingEventIds": [
      "era3-skyfleet-era"
    ],
    "summary": "Hidden inside Amber Wind’s timber hold during a midnight boarding by Commander Caelus Stratos’s Cloud-Crest Watch cutters, Aetherion-Zero resets an imbalanced ballast pump cleanly so the freighter slips beneath searchlights.",
    "wordCount": 4433,
    "readTime": "20 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Descent Into the Cloud-Crest Gate"
      },
      {
        "id": "sec-31",
        "paragraphIndex": 31,
        "title": "Section II — Boots on the Cedar Deck"
      },
      {
        "id": "sec-65",
        "paragraphIndex": 65,
        "title": "Section III — Pressure, Brass, and Silence"
      },
      {
        "id": "sec-109",
        "paragraphIndex": 109,
        "title": "Section IV — Beneath the Searchlight Grid"
      },
      {
        "id": "sec-131",
        "paragraphIndex": 131,
        "title": "Section V — The Wind-Sea Opens"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-ldr-ldr-nad-7"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 9,
    "slug": "chapter-9",
    "arcId": "arc-1",
    "arcTitle": "Arc I — The Fall Beyond Ascension",
    "status": "published",
    "chapterLabel": "Chapter 9",
    "title": "Chapter 9: The Bilge-Water Axiom",
    "subtitle": "1492 AE • Mid-Altitude Gale Lanes Above Cloud-Crest",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 3,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "November 28, 2026",
    "continentIds": [
      "aethelheim",
      "nadirah"
    ],
    "kingdomIds": [
      "k-nad-7",
      "k-aeth-5"
    ],
    "characterIds": [
      "tr-aeth-1"
    ],
    "runeIds": [
      "zephyr-tempest"
    ],
    "warIds": [
      "war-ascension-convergence"
    ],
    "frontlineIds": [],
    "artifactNames": [
      "Prism-Plateau Wax Mailbag Seal"
    ],
    "precedingEventIds": [
      "era3-skyfleet-era"
    ],
    "summary": "Discovering Prism-Plateau wax inside Marek’s diplomatic mailbag while fierce crosswinds batter Amber Wind’s patched rotor, Aetherion-Zero guides chain ballast redistribution through Nine-Step Zephyr control.",
    "wordCount": 4425,
    "readTime": "20 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — The Bilge-Water Axiom"
      },
      {
        "id": "sec-18",
        "paragraphIndex": 18,
        "title": "Section II — The Silver-Violet Seal"
      },
      {
        "id": "sec-48",
        "paragraphIndex": 48,
        "title": "Section III — Crosswind Shear Above Cloud-Crest"
      },
      {
        "id": "sec-78",
        "paragraphIndex": 78,
        "title": "Section IV — Chain Weight and Nine-Step Zephyr"
      },
      {
        "id": "sec-108",
        "paragraphIndex": 108,
        "title": "Section V — The Watch-Tower Horizon"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 10,
    "slug": "chapter-10",
    "arcId": "arc-1",
    "arcTitle": "Arc I — The Fall Beyond Ascension",
    "status": "published",
    "chapterLabel": "Chapter 10",
    "title": "Chapter 10: Corsair Clouds and Cold Brass",
    "subtitle": "1492 AE • Contested Mist Banks South of Astraveth",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 3,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "November 28, 2026",
    "continentIds": [
      "aethelheim",
      "nadirah",
      "kaelros"
    ],
    "kingdomIds": [
      "k-nad-6",
      "k-nad-7"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-nad-6"
    ],
    "runeIds": [
      "ignis-prime",
      "zephyr-tempest"
    ],
    "warIds": [
      "war-5th-continental"
    ],
    "frontlineIds": [],
    "artifactNames": [
      "Radiator Steam Bleed Valve"
    ],
    "precedingEventIds": [
      "era3-skyfleet-era"
    ],
    "summary": "When two unmarked corsair gliders grapple Amber Wind out of storm-fog, Aetherion-Zero jams the stern tension ratchet and blasts boiling Ignis radiator steam across their hooks to break clear without exposing his origin.",
    "wordCount": 4044,
    "readTime": "18 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — The Grey Shelf Between Beacons"
      },
      {
        "id": "sec-18",
        "paragraphIndex": 18,
        "title": "Section II — Frost-Charred Prows in the Fog"
      },
      {
        "id": "sec-39",
        "paragraphIndex": 39,
        "title": "Section III — Cold Brass and the Tension Ratchet"
      },
      {
        "id": "sec-63",
        "paragraphIndex": 63,
        "title": "Section IV — Boiling Steam and Snapped Iron"
      },
      {
        "id": "sec-88",
        "paragraphIndex": 88,
        "title": "Section V — Into the Lower Storm Cover"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-enh-zero-compass"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 11,
    "slug": "chapter-11",
    "arcId": "arc-1",
    "arcTitle": "Arc I — The Fall Beyond Ascension",
    "status": "published",
    "chapterLabel": "Chapter 11",
    "title": "Chapter 11: Forced Berth at Prism-Plateau",
    "subtitle": "1492 AE • Outer Freight Terrace, Prism-Plateau Holy Monarchy (k-aeth-5)",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 3,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "November 28, 2026",
    "continentIds": [
      "aethelheim",
      "nadirah"
    ],
    "kingdomIds": [
      "k-aeth-5",
      "k-aeth-6"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-aeth-5"
    ],
    "runeIds": [
      "lux-celestia",
      "zephyr-tempest"
    ],
    "warIds": [
      "war-5th-continental"
    ],
    "frontlineIds": [],
    "artifactNames": [
      "Silver Winged-Prism Key of Pier Nine"
    ],
    "precedingEventIds": [
      "era3-49-council-charter"
    ],
    "summary": "Cracked rotor struts force Amber Wind to limp eastward into storm-berths beneath Prism City—allowing Aetherion-Zero to slip ashore inside King Lucius Voidwalker’s domain wearing freight-runner disguise.",
    "wordCount": 5485,
    "readTime": "25 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — The Limping Rotor"
      },
      {
        "id": "sec-25",
        "paragraphIndex": 25,
        "title": "Section II — Echoes of the Anchor Bell"
      },
      {
        "id": "sec-56",
        "paragraphIndex": 56,
        "title": "Section III — Pier Nine Under Bonded Salvage"
      },
      {
        "id": "sec-86",
        "paragraphIndex": 86,
        "title": "Section IV — The Winged-Prism Toll"
      },
      {
        "id": "sec-136",
        "paragraphIndex": 136,
        "title": "Section V — Soil of the Prism-Plateau"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-saint-pier9-prism-key"
    ],
    "meetsExpanded5kStandard": true
  },
  {
    "id": 12,
    "slug": "chapter-12",
    "arcId": "arc-1",
    "arcTitle": "Arc I — The Fall Beyond Ascension",
    "status": "published",
    "chapterLabel": "Chapter 12",
    "title": "Chapter 12: Streets of Cut Glass",
    "subtitle": "1492 AE • Prism City Aqueducts (k-aeth-5)",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 3,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "November 28, 2026",
    "continentIds": [
      "aethelheim"
    ],
    "kingdomIds": [
      "k-aeth-5",
      "k-aeth-4"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-aeth-5"
    ],
    "runeIds": [
      "lux-celestia",
      "terra-monolith"
    ],
    "warIds": [
      "war-ascension-convergence"
    ],
    "frontlineIds": [],
    "artifactNames": [
      "Harmonic Tether Pylon Schematic"
    ],
    "precedingEventIds": [
      "era3-vane-engine"
    ],
    "summary": "Traversing Prism City’s mirrored upper walkways and soot-stained guild alleys, Aetherion-Zero detects the identical refraction-leak frequency heard inside Halo Vault Three along Prism-Plateau’s anchor pylons.",
    "wordCount": 4645,
    "readTime": "21 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Terraces of Refracted Gold"
      },
      {
        "id": "sec-24",
        "paragraphIndex": 24,
        "title": "Section II — Beneath the Beveled Seam"
      },
      {
        "id": "sec-60",
        "paragraphIndex": 60,
        "title": "Section III — The Singing Pylon"
      },
      {
        "id": "sec-93",
        "paragraphIndex": 93,
        "title": "Section IV — Tension on the Catwalk"
      },
      {
        "id": "sec-124",
        "paragraphIndex": 124,
        "title": "Section V — The Lattice Beneath the Crown"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 13,
    "slug": "chapter-13",
    "arcId": "arc-1",
    "arcTitle": "Arc I — The Fall Beyond Ascension",
    "status": "published",
    "chapterLabel": "Chapter 13",
    "title": "Chapter 13: The Cradles of Pier Nine",
    "subtitle": "1492 AE • Bonded Warehouses, Vault Pier Nine (k-aeth-5)",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 3,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "November 28, 2026",
    "continentIds": [
      "aethelheim"
    ],
    "kingdomIds": [
      "k-aeth-5",
      "k-aeth-4",
      "k-aeth-2"
    ],
    "characterIds": [
      "tr-aeth-1"
    ],
    "runeIds": [
      "umbra-abyss",
      "lux-celestia"
    ],
    "warIds": [
      "war-ascension-convergence"
    ],
    "frontlineIds": [],
    "artifactNames": [
      "Empty Lead Zero-Tablet Cradles",
      "Carbon Barges Routing Slip"
    ],
    "precedingEventIds": [
      "era4-gateway-telemetry"
    ],
    "summary": "Unlocking Pier Nine after curfew with Korr’s silver key, Aetherion-Zero discovers twelve cradles sized for Zero-Tablets and receipts proving stolen Vault Three quartz shipped straight back toward underground Halo labs before Nightwatch arrives.",
    "wordCount": 3940,
    "readTime": "18 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — The Salt-Fog Shelf of Pier Nine"
      },
      {
        "id": "sec-25",
        "paragraphIndex": 25,
        "title": "Section II — Twelve Lead-Lined Cradles"
      },
      {
        "id": "sec-57",
        "paragraphIndex": 57,
        "title": "Section III — Carbon Ghost in the Ash-Pan"
      },
      {
        "id": "sec-92",
        "paragraphIndex": 92,
        "title": "Section IV — The Cipher Index and the Double-Arc Spine"
      },
      {
        "id": "sec-125",
        "paragraphIndex": 125,
        "title": "Section V — Silver Cloaks on the Stone Gallery"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-prim-ch1-zero-tablet"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 14,
    "slug": "chapter-14",
    "arcId": "arc-1",
    "arcTitle": "Arc I — The Fall Beyond Ascension",
    "status": "published",
    "chapterLabel": "Chapter 14",
    "title": "Chapter 14: Refraction in the Mirror Store",
    "subtitle": "1492 AE • Pier Nine Lens Warehouse (k-aeth-5)",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 4,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "November 28, 2026",
    "continentIds": [
      "aethelheim"
    ],
    "kingdomIds": [
      "k-aeth-5"
    ],
    "characterIds": [
      "tr-aeth-1"
    ],
    "runeIds": [
      "lux-celestia"
    ],
    "warIds": [
      "war-ascension-convergence"
    ],
    "frontlineIds": [],
    "artifactNames": [
      "Parabolic Lux-Focusing Mirrors"
    ],
    "precedingEventIds": [
      "era3-present-1492ae"
    ],
    "summary": "Cornered among towering parabolic mirrors by Level 10 and Level 12 Pier Nightwatchmen, Aetherion-Zero weaponizes refracted glare and acoustic deception—expanding his Nine-Step channels into Level 4 Trained Mortal.",
    "wordCount": 4103,
    "readTime": "19 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Glass Beneath the Prism-Plateau"
      },
      {
        "id": "sec-36",
        "paragraphIndex": 36,
        "title": "Section II — The Geometry of a Narrow Hall"
      },
      {
        "id": "sec-61",
        "paragraphIndex": 61,
        "title": "Section III — Angles of Blind Light"
      },
      {
        "id": "sec-84",
        "paragraphIndex": 84,
        "title": "Section IV — Shattered Echoes and the Third Notch"
      },
      {
        "id": "sec-130",
        "paragraphIndex": 130,
        "title": "Section V — Clear of Pier Nine"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-emp-garin-lenses"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 15,
    "slug": "chapter-15",
    "arcId": "arc-1",
    "arcTitle": "Arc I — The Fall Beyond Ascension",
    "status": "published",
    "chapterLabel": "Chapter 15",
    "title": "Chapter 15: The Blind Grinder of Ash-Row",
    "subtitle": "1492 AE • Lower Lens-Grinders’ Quarter, Prism City",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 4,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "November 28, 2026",
    "continentIds": [
      "aethelheim"
    ],
    "kingdomIds": [
      "k-aeth-5",
      "k-aeth-2"
    ],
    "characterIds": [
      "tr-aeth-1"
    ],
    "runeIds": [
      "umbra-abyss",
      "lux-celestia"
    ],
    "warIds": [
      "war-ascension-convergence"
    ],
    "frontlineIds": [],
    "artifactNames": [
      "Master Garin’s Grinding Lenses"
    ],
    "precedingEventIds": [
      "era3-shadow-escalation"
    ],
    "summary": "Sheltering beneath curfew bells with Master Garin, a blind Level 19 lens-grinder scarred decades earlier by Astral Prism mirrors, Aetherion-Zero diagnoses lingering double-arc hex marks across the artisan’s eyes.",
    "wordCount": 5126,
    "readTime": "23 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Curfew Bells Below the Quartz Spires"
      },
      {
        "id": "sec-15",
        "paragraphIndex": 15,
        "title": "Section II — The Cellar of the Blind Grinder"
      },
      {
        "id": "sec-40",
        "paragraphIndex": 40,
        "title": "Section III — Rouge, Water-Baffles, and the Nine-Step Breath"
      },
      {
        "id": "sec-80",
        "paragraphIndex": 80,
        "title": "Section IV — Thirty Years Behind Amber Leather"
      },
      {
        "id": "sec-112",
        "paragraphIndex": 112,
        "title": "Section V — The Twin Arcs in Scarred Glass"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-emp-garin-lenses"
    ],
    "meetsExpanded5kStandard": true
  },
  {
    "id": 16,
    "slug": "chapter-16",
    "arcId": "arc-1",
    "arcTitle": "Arc I — The Fall Beyond Ascension",
    "status": "published",
    "chapterLabel": "Chapter 16",
    "title": "Chapter 16: Tables Altered in Secret",
    "subtitle": "1492 AE • Garin’s Grinding Cellar (Prism-Plateau)",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 4,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "November 28, 2026",
    "continentIds": [
      "aethelheim"
    ],
    "kingdomIds": [
      "k-aeth-5",
      "k-aeth-2",
      "k-aeth-4"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-aeth-2"
    ],
    "runeIds": [
      "lux-celestia",
      "umbra-abyss"
    ],
    "warIds": [
      "war-ascension-convergence"
    ],
    "frontlineIds": [],
    "artifactNames": [
      "Pre-Accord Optical Grinding Tables"
    ],
    "precedingEventIds": [
      "era3-49-council-charter"
    ],
    "summary": "Master Garin produces hidden pre-Accord optical tables proving senior Astral Sanctum prelates deliberately warped deep-bore viewing lenses away from Halo’s northern bedrock thirty years ago.",
    "wordCount": 4732,
    "readTime": "22 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Mortar, Emery, and the Sixth Bell"
      },
      {
        "id": "sec-25",
        "paragraphIndex": 25,
        "title": "Section II — Pine-Needle Steep and the Iron Floor-Box"
      },
      {
        "id": "sec-58",
        "paragraphIndex": 58,
        "title": "Section III — Four-Tenths of a Degree"
      },
      {
        "id": "sec-93",
        "paragraphIndex": 93,
        "title": "Section IV — Thirty Years Beneath Halo's Seam"
      },
      {
        "id": "sec-129",
        "paragraphIndex": 129,
        "title": "Section V — Brass Tally and the Upper Road"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-ldr-ldr-aeth-2",
      "art-emp-garin-lenses"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 17,
    "slug": "chapter-17",
    "arcId": "arc-1",
    "arcTitle": "Arc I — The Fall Beyond Ascension",
    "status": "published",
    "chapterLabel": "Chapter 17",
    "title": "Chapter 17: Aqueducts Beneath the Moon",
    "subtitle": "1492 AE • Prism City Upper Aqueducts (k-aeth-5)",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 4,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "November 28, 2026",
    "continentIds": [
      "aethelheim"
    ],
    "kingdomIds": [
      "k-aeth-5",
      "k-aeth-4"
    ],
    "characterIds": [
      "tr-aeth-1"
    ],
    "runeIds": [
      "zephyr-tempest",
      "umbra-abyss"
    ],
    "warIds": [
      "war-ascension-convergence"
    ],
    "frontlineIds": [],
    "artifactNames": [
      "Intercepted Brass Dispatch Tube"
    ],
    "precedingEventIds": [
      "era4-gateway-telemetry"
    ],
    "summary": "Shadowing a black-wax courier across moonlit Prism City aqueducts, Aetherion-Zero intercepts structural bore-coordinates targeting Monolith Academy’s eastern anchor pylon from underneath.",
    "wordCount": 4612,
    "readTime": "21 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — The Postern Above Pier Nine"
      },
      {
        "id": "sec-25",
        "paragraphIndex": 25,
        "title": "Section II — Spans of Moonlight and Mist"
      },
      {
        "id": "sec-47",
        "paragraphIndex": 47,
        "title": "Section III — Three Lances Under the Siphon Arch"
      },
      {
        "id": "sec-83",
        "paragraphIndex": 83,
        "title": "Section IV — The Falling Cylinder"
      },
      {
        "id": "sec-111",
        "paragraphIndex": 111,
        "title": "Section V — Coordinates Beneath the Monolith"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 18,
    "slug": "chapter-18",
    "arcId": "arc-1",
    "arcTitle": "Arc I — The Fall Beyond Ascension",
    "status": "published",
    "chapterLabel": "Chapter 18",
    "title": "Chapter 18: Curfew of the Glass Stair",
    "subtitle": "1492 AE • King Lucius Voidwalker’s Perimeter Sweep",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 4,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "November 28, 2026",
    "continentIds": [
      "aethelheim"
    ],
    "kingdomIds": [
      "k-aeth-5"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-aeth-5"
    ],
    "runeIds": [
      "terra-monolith",
      "zephyr-tempest"
    ],
    "warIds": [
      "war-5th-continental"
    ],
    "frontlineIds": [],
    "artifactNames": [
      "Aqueduct Climbing Crampons"
    ],
    "precedingEventIds": [
      "era3-present-1492ae"
    ],
    "summary": "As King Lucius Voidwalker’s royal guards lock down Prism City at dawn over Pier Nine’s breach, Aetherion-Zero scales forty feet of sheer limestone masonry unroped using Level 4 physical control and parts quietly from Garin.",
    "wordCount": 4452,
    "readTime": "20 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Dawn Alarm at the Customs Keep"
      },
      {
        "id": "sec-21",
        "paragraphIndex": 21,
        "title": "Section II — The Limestone Aqueduct"
      },
      {
        "id": "sec-39",
        "paragraphIndex": 39,
        "title": "Section III — Forty Feet Without Ropes"
      },
      {
        "id": "sec-67",
        "paragraphIndex": 67,
        "title": "Section IV — Past the Silver Captains"
      },
      {
        "id": "sec-99",
        "paragraphIndex": 99,
        "title": "Section V — Farewell Beneath the Foundry Buttress"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 19,
    "slug": "chapter-19",
    "arcId": "arc-1",
    "arcTitle": "Arc I — The Fall Beyond Ascension",
    "status": "published",
    "chapterLabel": "Chapter 19",
    "title": "Chapter 19: Eastward Wind to the Ring",
    "subtitle": "1492 AE • High Crystal-Ore Barge Bound Northeast",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 4,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "November 28, 2026",
    "continentIds": [
      "aethelheim",
      "solaria"
    ],
    "kingdomIds": [
      "k-aeth-5",
      "k-aeth-3"
    ],
    "characterIds": [
      "tr-aeth-1"
    ],
    "runeIds": [
      "zephyr-tempest",
      "terra-monolith"
    ],
    "warIds": [
      "war-5th-continental"
    ],
    "frontlineIds": [],
    "artifactNames": [
      "Crystal-Ore Barge Pass"
    ],
    "precedingEventIds": [
      "era3-present-1492ae"
    ],
    "summary": "Working deck-passage aboard a crystal-ore barge bound toward Starlight Ring Sanctuary, Aetherion-Zero completes healing his forearm cut and pieces together widening continental war reports across Zarathune.",
    "wordCount": 5117,
    "readTime": "23 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Iron Hull on the Northeast Shelf"
      },
      {
        "id": "sec-20",
        "paragraphIndex": 20,
        "title": "Section II — The Scar Under Nine-Step Breath"
      },
      {
        "id": "sec-49",
        "paragraphIndex": 49,
        "title": "Section III — Galley Smoke and Border Rumors"
      },
      {
        "id": "sec-84",
        "paragraphIndex": 84,
        "title": "Section IV — Friction on the Starboard Trunnion"
      },
      {
        "id": "sec-127",
        "paragraphIndex": 127,
        "title": "Section V — First Glimpse of the Starlight Ring"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-prim-zero-horizon-seal"
    ],
    "meetsExpanded5kStandard": true
  },
  {
    "id": 20,
    "slug": "chapter-20",
    "arcId": "arc-1",
    "arcTitle": "Arc I — The Fall Beyond Ascension",
    "status": "published",
    "chapterLabel": "Chapter 20",
    "title": "Chapter 20: Under Ring-Hold Alpha",
    "subtitle": "1492 AE • Starlight Ring Sanctuary Outer Berth (k-aeth-3)",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 4,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "November 28, 2026",
    "continentIds": [
      "aethelheim",
      "solaria"
    ],
    "kingdomIds": [
      "k-aeth-3",
      "k-aeth-1"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-aeth-3",
      "ldr-aeth-1"
    ],
    "runeIds": [
      "lux-celestia",
      "terra-monolith"
    ],
    "warIds": [
      "war-ascension-convergence"
    ],
    "frontlineIds": [],
    "artifactNames": [
      "Ring-Hold Alpha Tether Pylon Gauge"
    ],
    "precedingEventIds": [
      "era4-gateway-telemetry"
    ],
    "summary": "Docking briefly beneath Ring-Hold Alpha under Grand Lady Celestia Starling’s domain, Aetherion-Zero reads Zenith’s gravitational tether lines and confirms Halo’s eastern pylon anchors directly into continental stability.",
    "wordCount": 4697,
    "readTime": "21 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Marble Above the Cloud-Shelf"
      },
      {
        "id": "sec-22",
        "paragraphIndex": 22,
        "title": "Section II — Plumb-Lines Under the Crescent"
      },
      {
        "id": "sec-52",
        "paragraphIndex": 52,
        "title": "Section III — The Chord Across Three Realms"
      },
      {
        "id": "sec-81",
        "paragraphIndex": 81,
        "title": "Section IV — The Tap on the Plumb-Line"
      },
      {
        "id": "sec-114",
        "paragraphIndex": 114,
        "title": "Section V — Beneath the Sovereign Sky"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 21,
    "slug": "chapter-21",
    "arcId": "arc-1",
    "arcTitle": "Arc I — The Fall Beyond Ascension",
    "status": "published",
    "chapterLabel": "Chapter 21",
    "title": "Chapter 21: Whispers in Silver Mist",
    "subtitle": "1492 AE • Ring-Hold Artisan Arcade (k-aeth-3)",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 4,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "November 28, 2026",
    "continentIds": [
      "aethelheim"
    ],
    "kingdomIds": [
      "k-aeth-3",
      "k-aeth-2",
      "k-aeth-1"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-aeth-2",
      "ldr-aeth-1"
    ],
    "runeIds": [
      "lux-celestia",
      "umbra-abyss"
    ],
    "warIds": [
      "war-5th-continental",
      "war-ascension-convergence"
    ],
    "frontlineIds": [],
    "artifactNames": [
      "Astral Sanctum Closure Notice"
    ],
    "precedingEventIds": [
      "era3-present-1492ae"
    ],
    "summary": "Overhearing Astral Prism scribes inside Starlight Ring’s arcade, Aetherion-Zero learns Arch-Oracle Morrgath Voidlord has quietly sealed public observation domes at Astral Sanctum while Zenith remains silent.",
    "wordCount": 5203,
    "readTime": "24 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Basalt Deadweight Under Silver Mist"
      },
      {
        "id": "sec-24",
        "paragraphIndex": 24,
        "title": "Section II — The Arcade of Levitating Brass and Quiet Watchers"
      },
      {
        "id": "sec-44",
        "paragraphIndex": 44,
        "title": "Section III — Sealed Domes of Astral Sanctum"
      },
      {
        "id": "sec-79",
        "paragraphIndex": 79,
        "title": "Section IV — A Slip of Chalk and a Runepunk Counterweight"
      },
      {
        "id": "sec-114",
        "paragraphIndex": 114,
        "title": "Section V — Fractures Beneath the Cloud Spire"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-ldr-ldr-aeth-2",
      "art-ldr-ldr-aeth-1"
    ],
    "meetsExpanded5kStandard": true
  },
  {
    "id": 22,
    "slug": "chapter-22",
    "arcId": "arc-1",
    "arcTitle": "Arc I — The Fall Beyond Ascension",
    "status": "published",
    "chapterLabel": "Chapter 22",
    "title": "Chapter 22: Gears of the Pilgrim Hoist",
    "subtitle": "1492 AE • Tether Bridge Near Watch of the Pillars (k-aeth-6)",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 4,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "November 28, 2026",
    "continentIds": [
      "aethelheim"
    ],
    "kingdomIds": [
      "k-aeth-6",
      "k-aeth-4"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-aeth-6"
    ],
    "runeIds": [
      "terra-monolith",
      "zephyr-tempest"
    ],
    "warIds": [
      "war-ascension-convergence"
    ],
    "frontlineIds": [],
    "artifactNames": [
      "Pilgrim Hoist Ratchet Wedge"
    ],
    "precedingEventIds": [
      "era3-vane-engine"
    ],
    "summary": "Riding a maintenance rail-car past Watch of the Pillars, Aetherion-Zero clears a jammed hoist gear mid-air and maps Ethereal Anchor patrol intervals to slip unseen back up Halo’s western freight chutes.",
    "wordCount": 4956,
    "readTime": "23 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Beneath the Northern Tether Span"
      },
      {
        "id": "sec-20",
        "paragraphIndex": 20,
        "title": "Section II — Pillars in the Updraft"
      },
      {
        "id": "sec-43",
        "paragraphIndex": 43,
        "title": "Section III — The Jammed Ratchet Gear"
      },
      {
        "id": "sec-85",
        "paragraphIndex": 85,
        "title": "Section IV — Cadence of the Watch Bells"
      },
      {
        "id": "sec-115",
        "paragraphIndex": 115,
        "title": "Section V — Into the Western Chutes"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 23,
    "slug": "chapter-23",
    "arcId": "arc-1",
    "arcTitle": "Arc I — The Fall Beyond Ascension",
    "status": "published",
    "chapterLabel": "Chapter 23",
    "title": "Chapter 23: Three Sparks on Wet Basalt",
    "subtitle": "1492 AE • Halo Western Ore-Trestle Shadows",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 4,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "November 28, 2026",
    "continentIds": [
      "aethelheim"
    ],
    "kingdomIds": [
      "k-aeth-4",
      "k-aeth-5"
    ],
    "characterIds": [
      "tr-aeth-1"
    ],
    "runeIds": [
      "ignis-prime",
      "terra-monolith"
    ],
    "warIds": [
      "war-5th-continental"
    ],
    "frontlineIds": [],
    "artifactNames": [
      "Oiled Oak Cart-Spoke"
    ],
    "precedingEventIds": [
      "era3-present-1492ae"
    ],
    "summary": "Returning onto Halo’s western ore-trestle after midnight, Aetherion-Zero disables three rogue Lv 11–15 Prism mercenaries preying on cargo haulers in twenty seconds using spilled coal-oil and pure Level 4 timing.",
    "wordCount": 4470,
    "readTime": "20 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Fog Over the Western Ore-Trestle"
      },
      {
        "id": "sec-23",
        "paragraphIndex": 23,
        "title": "Section II — Three Sparks on the Fog Bridge"
      },
      {
        "id": "sec-56",
        "paragraphIndex": 56,
        "title": "Section III — Acoustic Geometry and Blunt Oak"
      },
      {
        "id": "sec-71",
        "paragraphIndex": 71,
        "title": "Section IV — Twenty Seconds"
      },
      {
        "id": "sec-111",
        "paragraphIndex": 111,
        "title": "Section V — Sand on Wet Basalt"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 24,
    "slug": "chapter-24",
    "arcId": "arc-1",
    "arcTitle": "Arc I — The Fall Beyond Ascension",
    "status": "published",
    "chapterLabel": "Chapter 24",
    "title": "Chapter 24: Return to the Clocktower",
    "subtitle": "1492 AE • Lyra Vance’s Print-Cellar, Halo (k-aeth-4)",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 4,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "November 28, 2026",
    "continentIds": [
      "aethelheim"
    ],
    "kingdomIds": [
      "k-aeth-4",
      "k-aeth-5"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-aeth-4"
    ],
    "runeIds": [
      "lux-celestia"
    ],
    "warIds": [
      "war-ascension-convergence"
    ],
    "frontlineIds": [],
    "artifactNames": [
      "Pier Nine Transport Cipher Copies"
    ],
    "precedingEventIds": [
      "era3-present-1492ae"
    ],
    "summary": "Reuniting before dawn with Lyra Vance and Old Bram inside the clocktower print-cellar, Aetherion-Zero shares his Pier Nine ledgers and learns Halo Academy sits paralyzed between honest researchers and Prism faction pressure.",
    "wordCount": 4755,
    "readTime": "22 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Pre-Dawn Descent Into the Clocktower Quarter"
      },
      {
        "id": "sec-19",
        "paragraphIndex": 19,
        "title": "Section II — Shocked Reunion Beneath the Press"
      },
      {
        "id": "sec-43",
        "paragraphIndex": 43,
        "title": "Section III — Ciphers of Pier Nine and the Bore-Coordinates"
      },
      {
        "id": "sec-70",
        "paragraphIndex": 70,
        "title": "Section IV — Factional Deadlock and Silence in the Inquiry Tower"
      },
      {
        "id": "sec-98",
        "paragraphIndex": 98,
        "title": "Section V — Tempering Before First Bell"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-saint-pier9-prism-key"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 25,
    "slug": "chapter-25",
    "arcId": "arc-1",
    "arcTitle": "Arc I — The Fall Beyond Ascension",
    "status": "published",
    "chapterLabel": "Chapter 25",
    "title": "Chapter 25: Coordinates Beneath the Desk",
    "subtitle": "1492 AE • Basement Mapping Night, Halo Monolithic Commonwealth",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 4,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "November 28, 2026",
    "continentIds": [
      "aethelheim"
    ],
    "kingdomIds": [
      "k-aeth-4"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-aeth-4"
    ],
    "runeIds": [
      "terra-monolith",
      "umbra-abyss"
    ],
    "warIds": [
      "war-ascension-convergence"
    ],
    "frontlineIds": [],
    "artifactNames": [
      "Municipal Quarry Sewer Blueprints"
    ],
    "precedingEventIds": [
      "era4-gateway-telemetry"
    ],
    "summary": "Overlaying Prism City bore-coordinates onto Halo’s ancient municipal quarry plans, Aetherion-Zero and Lyra pinpoint the target: Fathom Fifty directly beneath Lower Gallery Two and Halo’s primary eastern anchor pylon.",
    "wordCount": 4563,
    "readTime": "21 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Rain on the Clocktower Pane"
      },
      {
        "id": "sec-25",
        "paragraphIndex": 25,
        "title": "Section II — Three Centuries of Stained Vellum"
      },
      {
        "id": "sec-53",
        "paragraphIndex": 53,
        "title": "Section III — Fathom Fifty Beneath the Lecture Galleries"
      },
      {
        "id": "sec-83",
        "paragraphIndex": 83,
        "title": "Section IV — Ground-Loops Under the Press"
      },
      {
        "id": "sec-120",
        "paragraphIndex": 120,
        "title": "Section V — The Descent Before the Bell"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 26,
    "slug": "chapter-26",
    "arcId": "arc-1",
    "arcTitle": "Arc I — The Fall Beyond Ascension",
    "status": "published",
    "chapterLabel": "Chapter 26",
    "title": "Chapter 26: Down the Cold Geothermal Flues",
    "subtitle": "1492 AE • Disused Academy Steam Aqueducts (k-aeth-4)",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 4,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "November 28, 2026",
    "continentIds": [
      "aethelheim"
    ],
    "kingdomIds": [
      "k-aeth-4"
    ],
    "characterIds": [
      "tr-aeth-1"
    ],
    "runeIds": [
      "ignis-prime",
      "terra-monolith"
    ],
    "warIds": [
      "war-ascension-convergence"
    ],
    "frontlineIds": [],
    "artifactNames": [
      "Chalk Flue Schematic"
    ],
    "precedingEventIds": [
      "era3-vane-engine"
    ],
    "summary": "Descending fifty fathoms alone down abandoned two-century-old Academy heating flues, Aetherion-Zero tracks rhythmic sub-harmonic vibrations through limestone bedrock toward an unmapped basalt chamber.",
    "wordCount": 4378,
    "readTime": "20 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — The Chalk Blueprint Below the Frost-Line"
      },
      {
        "id": "sec-23",
        "paragraphIndex": 23,
        "title": "Section II — Fifty Fathoms Through Dead Limestone"
      },
      {
        "id": "sec-54",
        "paragraphIndex": 54,
        "title": "Section III — The Low-Frequency Hum in the Stone"
      },
      {
        "id": "sec-93",
        "paragraphIndex": 93,
        "title": "Section IV — Unmapped Basalt and Boiler-Light"
      },
      {
        "id": "sec-121",
        "paragraphIndex": 121,
        "title": "Section V — The Hidden Furnace Below the Citadel"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 27,
    "slug": "chapter-27",
    "arcId": "arc-1",
    "arcTitle": "Arc I — The Fall Beyond Ascension",
    "status": "published",
    "chapterLabel": "Chapter 27",
    "title": "Chapter 27: The Fifty-Fathom Bore",
    "subtitle": "1492 AE • Secret Subterranean Prism Bore Chamber (k-aeth-4)",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 4,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "November 28, 2026",
    "continentIds": [
      "aethelheim"
    ],
    "kingdomIds": [
      "k-aeth-4",
      "k-aeth-2"
    ],
    "characterIds": [
      "tr-aeth-1"
    ],
    "runeIds": [
      "ignis-prime",
      "umbra-abyss",
      "terra-monolith"
    ],
    "warIds": [
      "war-ascension-convergence"
    ],
    "frontlineIds": [],
    "artifactNames": [
      "Twelve Null-Quartz Tuning Prongs",
      "Stolen Triple Ignis-Boilers"
    ],
    "precedingEventIds": [
      "era4-gateway-telemetry"
    ],
    "summary": "Peering through narrow drainage slats, Aetherion-Zero discovers three stolen high-pressure Ignis boilers wired into twelve violet Null-quartz tuning prongs aimed straight at Halo’s eastern anchor pylon keystone.",
    "wordCount": 4525,
    "readTime": "21 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Fifty Fathoms Below East Pylon"
      },
      {
        "id": "sec-23",
        "paragraphIndex": 23,
        "title": "Section II — Behind the Drainage Slats"
      },
      {
        "id": "sec-45",
        "paragraphIndex": 45,
        "title": "Section III — Reading the Saboteurs' Ledger"
      },
      {
        "id": "sec-71",
        "paragraphIndex": 71,
        "title": "Section IV — Cold Water and Loose Cotter Pins"
      },
      {
        "id": "sec-110",
        "paragraphIndex": 110,
        "title": "Section V — The Quiet Extinguishment"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-enh-ignition-boilers",
      "art-saint-twelve-null-prongs",
      "art-ldr-hid-3"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 28,
    "slug": "chapter-28",
    "arcId": "arc-1",
    "arcTitle": "Arc I — The Fall Beyond Ascension",
    "status": "published",
    "chapterLabel": "Chapter 28",
    "title": "Chapter 28: Schedule of the Fracture",
    "subtitle": "1492 AE • Cavern Cistern Shadow (k-aeth-4)",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 4,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "November 28, 2026",
    "continentIds": [
      "aethelheim"
    ],
    "kingdomIds": [
      "k-aeth-4"
    ],
    "characterIds": [
      "tr-aeth-1"
    ],
    "runeIds": [
      "cryo-frostfang",
      "umbra-abyss"
    ],
    "warIds": [
      "war-ascension-convergence"
    ],
    "frontlineIds": [],
    "artifactNames": [
      "Bore Ignition Timetable Sheet"
    ],
    "precedingEventIds": [
      "era3-present-1492ae"
    ],
    "summary": "Capturing a solitary Level 8 contractor technician cleanly beside the outer steam cistern, Aetherion-Zero learns the Null-Frequency Bore is set to fire at midnight tomorrow—unless upper Academy audits trigger an early detonation.",
    "wordCount": 5130,
    "readTime": "23 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Condensation Beneath the Rim"
      },
      {
        "id": "sec-22",
        "paragraphIndex": 22,
        "title": "Section II — A Drop in the Manifold"
      },
      {
        "id": "sec-52",
        "paragraphIndex": 52,
        "title": "Section III — Brass Tolerances and Calm Arithmetic"
      },
      {
        "id": "sec-83",
        "paragraphIndex": 83,
        "title": "Section IV — Midnight Under Cloud Turbulence"
      },
      {
        "id": "sec-118",
        "paragraphIndex": 118,
        "title": "Section V — Steam Across the Ledger"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-enh-ignition-boilers"
    ],
    "meetsExpanded5kStandard": true
  },
  {
    "id": 29,
    "slug": "chapter-29",
    "arcId": "arc-1",
    "arcTitle": "Arc I — The Fall Beyond Ascension",
    "status": "published",
    "chapterLabel": "Chapter 29",
    "title": "Chapter 29: Conditioning in Limestone",
    "subtitle": "1492 AE • Deep Geothermal Alcove Beneath Halo",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 4,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "November 28, 2026",
    "continentIds": [
      "aethelheim"
    ],
    "kingdomIds": [
      "k-aeth-4"
    ],
    "characterIds": [
      "tr-aeth-1"
    ],
    "runeIds": [
      "terra-monolith",
      "ignis-prime",
      "lux-celestia"
    ],
    "warIds": [
      "war-ascension-convergence"
    ],
    "frontlineIds": [],
    "artifactNames": [
      "Nine-Step Subterranean Ground-Loop"
    ],
    "precedingEventIds": [
      "era3-vane-engine"
    ],
    "summary": "With less than twenty hours left before the bore fires, Aetherion-Zero channels rich geothermal warmth and stone resonance inside a deep fissure alcove to temper his Level 4 meridians to the verge of breakthrough.",
    "wordCount": 4254,
    "readTime": "19 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — The Arithmetic of Twenty Hours"
      },
      {
        "id": "sec-20",
        "paragraphIndex": 20,
        "title": "Section II — Thermal Draft and Cold Limestone"
      },
      {
        "id": "sec-49",
        "paragraphIndex": 49,
        "title": "Section III — Compressing Marrow and Clearing the Seam"
      },
      {
        "id": "sec-85",
        "paragraphIndex": 85,
        "title": "Section IV — Probes Above the Chimney"
      },
      {
        "id": "sec-120",
        "paragraphIndex": 120,
        "title": "Section V — Stone Settled, Clock Turning"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-saint-twelve-null-prongs"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 30,
    "slug": "chapter-30",
    "arcId": "arc-1",
    "arcTitle": "Arc I — The Fall Beyond Ascension",
    "status": "published",
    "chapterLabel": "Chapter 30",
    "title": "Chapter 30: Fifth Resonance Through Stone",
    "subtitle": "1492 AE • Lower Quarry Pipe-Breach (k-aeth-4)",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 5,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "November 28, 2026",
    "continentIds": [
      "aethelheim"
    ],
    "kingdomIds": [
      "k-aeth-4"
    ],
    "characterIds": [
      "tr-aeth-1"
    ],
    "runeIds": [
      "ignis-prime",
      "terra-monolith"
    ],
    "warIds": [
      "war-ascension-convergence"
    ],
    "frontlineIds": [],
    "artifactNames": [
      "Fractured Quarry Steam Manifold"
    ],
    "precedingEventIds": [
      "era3-vulkrath-forge-boom"
    ],
    "summary": "Stepping squarely into a sudden high-pressure Ignis steam rupture inside the lower quarry tunnel, Aetherion-Zero grounds scalding kinetic force cleanly through the Nine-Step loop—advancing to Level 5 Trained Mortal.",
    "wordCount": 4823,
    "readTime": "22 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Pressure Beneath the Quarry Ribs"
      },
      {
        "id": "sec-29",
        "paragraphIndex": 29,
        "title": "Section II — Hairline Fatigue in Cast Iron"
      },
      {
        "id": "sec-65",
        "paragraphIndex": 65,
        "title": "Section III — Stepping Into the White Cone"
      },
      {
        "id": "sec-99",
        "paragraphIndex": 99,
        "title": "Section IV — The Fifth Ring Seats in Marrow"
      },
      {
        "id": "sec-128",
        "paragraphIndex": 128,
        "title": "Section V — Cold Stone, Quiet Breath"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-enh-ignition-boilers"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 31,
    "slug": "chapter-31",
    "arcId": "arc-1",
    "arcTitle": "Arc I — The Fall Beyond Ascension",
    "status": "published",
    "chapterLabel": "Chapter 31",
    "title": "Chapter 31: Chalk Upon the Sovereign’s Hem",
    "subtitle": "1492 AE • Monolith Academy Main Courtyard (k-aeth-4)",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 5,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "November 28, 2026",
    "continentIds": [
      "aethelheim"
    ],
    "kingdomIds": [
      "k-aeth-4"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-aeth-4"
    ],
    "runeIds": [
      "lux-celestia"
    ],
    "warIds": [
      "war-ascension-convergence"
    ],
    "frontlineIds": [],
    "artifactNames": [
      "Anonymous Fifty-Fathom Bore Schematic"
    ],
    "precedingEventIds": [
      "era3-present-1492ae"
    ],
    "summary": "At dawn, Aetherion-Zero drafts a razor-sharp architectural schematic of the Fifty-Fathom Bore and plants it silently into High Scholar Aurelia Sunforge’s council robe pocket to test Halo’s Sovereign ruler.",
    "wordCount": 5701,
    "readTime": "26 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Pre-Dawn Slate in the Print-Cellar"
      },
      {
        "id": "sec-37",
        "paragraphIndex": 37,
        "title": "Section II — The Chalk Cipher at the Courtyard Gate"
      },
      {
        "id": "sec-69",
        "paragraphIndex": 69,
        "title": "Section III — Crowded Stone and Silver Thread"
      },
      {
        "id": "sec-113",
        "paragraphIndex": 113,
        "title": "Section IV — The Pocket and the Pause"
      },
      {
        "id": "sec-151",
        "paragraphIndex": 151,
        "title": "Section V — Chalk Dust in Sunlight"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-saint-twelve-null-prongs"
    ],
    "meetsExpanded5kStandard": true
  },
  {
    "id": 32,
    "slug": "chapter-32",
    "arcId": "arc-1",
    "arcTitle": "Arc I — The Fall Beyond Ascension",
    "status": "published",
    "chapterLabel": "Chapter 32",
    "title": "Chapter 32: Silence Inside the Council Hall",
    "subtitle": "1492 AE • Aurelia Sunforge’s Private Audit Study (k-aeth-4)",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 5,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "November 28, 2026",
    "continentIds": [
      "aethelheim"
    ],
    "kingdomIds": [
      "k-aeth-4",
      "k-aeth-2"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-aeth-4"
    ],
    "runeIds": [
      "lux-celestia",
      "terra-monolith"
    ],
    "warIds": [
      "war-ascension-convergence"
    ],
    "frontlineIds": [],
    "artifactNames": [
      "Sovereign Quiet Inspection Order"
    ],
    "precedingEventIds": [
      "era3-present-1492ae"
    ],
    "summary": "Observing Aurelia Sunforge dismiss her Astral Prism liaison quietly and dispatch trusted Level 40 Citadel mechanics toward the eastern pylon confirms she is clean—yet spooks corrupt Prism contractors below into panic.",
    "wordCount": 4435,
    "readTime": "20 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — High Slate Above the Council Wing"
      },
      {
        "id": "sec-24",
        "paragraphIndex": 24,
        "title": "Section II — The Audit Study and the Unwatermarked Sheet"
      },
      {
        "id": "sec-51",
        "paragraphIndex": 51,
        "title": "Section III — Quiet Dismissal of the Prism Liaison"
      },
      {
        "id": "sec-83",
        "paragraphIndex": 83,
        "title": "Section IV — Iron Mechanics to the Eastern Pylon"
      },
      {
        "id": "sec-121",
        "paragraphIndex": 121,
        "title": "Section V — The Quiet Ledger Beneath the Slate"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 33,
    "slug": "chapter-33",
    "arcId": "arc-1",
    "arcTitle": "Arc I — The Fall Beyond Ascension",
    "status": "published",
    "chapterLabel": "Chapter 33",
    "title": "Chapter 33: Twelve Hours Ahead of Midnight",
    "subtitle": "1492 AE • Lower Academy Galleries (k-aeth-4)",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 5,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "November 28, 2026",
    "continentIds": [
      "aethelheim"
    ],
    "kingdomIds": [
      "k-aeth-4"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-aeth-4"
    ],
    "runeIds": [
      "ignis-prime",
      "umbra-abyss"
    ],
    "warIds": [
      "war-ascension-convergence"
    ],
    "frontlineIds": [],
    "artifactNames": [
      "Gallery Two Inventory Ledgers"
    ],
    "precedingEventIds": [
      "era4-gateway-telemetry"
    ],
    "summary": "Panicked by Aurelia’s quiet audit sweep, the subterranean sabotage ring pulls bore ignition twelve hours early to late afternoon—directly beneath Lower Gallery Two where Lyra Vance and fifteen apprentices are working.",
    "wordCount": 4674,
    "readTime": "21 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Four Bells Beneath the Gallery Floor"
      },
      {
        "id": "sec-30",
        "paragraphIndex": 30,
        "title": "Section II — The Bypass Under Fathom Fifty"
      },
      {
        "id": "sec-58",
        "paragraphIndex": 58,
        "title": "Section III — The Spilled Carboy and the West Stair"
      },
      {
        "id": "sec-96",
        "paragraphIndex": 96,
        "title": "Section IV — Water, Iron, and the Blind Spark"
      },
      {
        "id": "sec-144",
        "paragraphIndex": 144,
        "title": "Section V — Cold Mountain Water and Distant Bells"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 34,
    "slug": "chapter-34",
    "arcId": "arc-1",
    "arcTitle": "Arc I — The Fall Beyond Ascension",
    "status": "published",
    "chapterLabel": "Chapter 34",
    "title": "Chapter 34: Dead Wires in Lower Gallery Two",
    "subtitle": "1492 AE • Eastern Vault Descent Stairs (k-aeth-4)",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 5,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "November 28, 2026",
    "continentIds": [
      "aethelheim"
    ],
    "kingdomIds": [
      "k-aeth-4"
    ],
    "characterIds": [
      "tr-aeth-1"
    ],
    "runeIds": [
      "terra-monolith",
      "zephyr-tempest"
    ],
    "warIds": [
      "war-ascension-convergence"
    ],
    "frontlineIds": [],
    "artifactNames": [
      "Cut Copper Bell-Pull Wire"
    ],
    "precedingEventIds": [
      "era4-gateway-telemetry"
    ],
    "summary": "Sensing pre-ignition tremor through cellar stone thirty seconds ahead of upper guards and realizing the alarm wires below were severed, Aetherion-Zero sprints full Level 5 speed down the service stairs into Lower Gallery Two.",
    "wordCount": 4817,
    "readTime": "22 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Iron Cages at Half-Speed"
      },
      {
        "id": "sec-25",
        "paragraphIndex": 25,
        "title": "Section II — Thirty Seconds Before the Stone Speaks"
      },
      {
        "id": "sec-64",
        "paragraphIndex": 64,
        "title": "Section III — The Forgotten Quarry Maintenance Stairs"
      },
      {
        "id": "sec-94",
        "paragraphIndex": 94,
        "title": "Section IV — Descent at Full Level Five Pace"
      },
      {
        "id": "sec-137",
        "paragraphIndex": 137,
        "title": "Section V — At the Threshold of Lower Gallery Two"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 35,
    "slug": "chapter-35",
    "arcId": "arc-1",
    "arcTitle": "Arc I — The Fall Beyond Ascension",
    "status": "published",
    "chapterLabel": "Chapter 35",
    "title": "Chapter 35: The Subterranean Prism Collapse",
    "subtitle": "1492 AE • Lower Gallery Two Vault Fracture (k-aeth-4)",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 5,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "November 28, 2026",
    "continentIds": [
      "aethelheim"
    ],
    "kingdomIds": [
      "k-aeth-4",
      "k-aeth-2"
    ],
    "characterIds": [
      "tr-aeth-1"
    ],
    "runeIds": [
      "umbra-abyss",
      "cryo-frostfang",
      "terra-monolith"
    ],
    "warIds": [
      "war-ascension-convergence"
    ],
    "frontlineIds": [],
    "artifactNames": [
      "Shattered Prism Gallery Pillars"
    ],
    "precedingEventIds": [
      "era4-gateway-telemetry"
    ],
    "summary": "The Null-Frequency Bore detonates through fifty fathoms of bedrock—splitting Lower Gallery Two’s marble pillars, rupturing Cryo coolant lines, and sealing sixteen Halo scholars beneath tons of falling stone.",
    "wordCount": 5700,
    "readTime": "26 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Tampered Survey Runes in Lower Gallery Two"
      },
      {
        "id": "sec-34",
        "paragraphIndex": 34,
        "title": "Section II — The Sideways Bore and the Splitting Stone"
      },
      {
        "id": "sec-79",
        "paragraphIndex": 79,
        "title": "Section III — Leverage Under the Marble Rib"
      },
      {
        "id": "sec-120",
        "paragraphIndex": 120,
        "title": "Section IV — The Heavy Cost of Five Rings"
      },
      {
        "id": "sec-161",
        "paragraphIndex": 161,
        "title": "Section V — The Cold Vent and the Ledger of Shadows"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-saint-twelve-null-prongs"
    ],
    "meetsExpanded5kStandard": true
  },
  {
    "id": 36,
    "slug": "chapter-36",
    "arcId": "arc-1",
    "arcTitle": "Arc I — The Fall Beyond Ascension",
    "status": "published",
    "chapterLabel": "Chapter 36",
    "title": "Chapter 36: Sixteen Breaths in the Dust",
    "subtitle": "1492 AE • Trapped Beneath Fractured Marble Arches",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 5,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "November 28, 2026",
    "continentIds": [
      "aethelheim"
    ],
    "kingdomIds": [
      "k-aeth-4"
    ],
    "characterIds": [
      "tr-aeth-1"
    ],
    "runeIds": [
      "terra-monolith",
      "lux-celestia"
    ],
    "warIds": [
      "war-ascension-convergence"
    ],
    "frontlineIds": [],
    "artifactNames": [
      "Flickering Green Emergency Tube",
      "Improvised Crate-Slat Splint"
    ],
    "precedingEventIds": [
      "era4-gateway-telemetry"
    ],
    "summary": "Inside pitch-black choking limestone dust, Aetherion-Zero halts panic with cold authority—bracing failing oak struts, splinting injuries, and organizing all sixteen apprentices in a haul-chain toward the western coal chimney.",
    "wordCount": 5276,
    "readTime": "24 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Sixteen Breaths in the Chalk Dark"
      },
      {
        "id": "sec-32",
        "paragraphIndex": 32,
        "title": "Section II — The Measure of Broken Marble"
      },
      {
        "id": "sec-64",
        "paragraphIndex": 64,
        "title": "Section III — Splints of Slate-Crate and Iron Leverage"
      },
      {
        "id": "sec-95",
        "paragraphIndex": 95,
        "title": "Section IV — The Human Haul-Chain"
      },
      {
        "id": "sec-144",
        "paragraphIndex": 144,
        "title": "Section V — Draft from the Upper Air"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-prim-zero-horizon-seal"
    ],
    "meetsExpanded5kStandard": true
  },
  {
    "id": 37,
    "slug": "chapter-37",
    "arcId": "arc-1",
    "arcTitle": "Arc I — The Fall Beyond Ascension",
    "status": "published",
    "chapterLabel": "Chapter 37",
    "title": "Chapter 37: The Final Fuse at the Chimney Mouth",
    "subtitle": "1492 AE • Fractured Sub-Vault Chimney Trench",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 5,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "November 28, 2026",
    "continentIds": [
      "aethelheim"
    ],
    "kingdomIds": [
      "k-aeth-4",
      "k-aeth-2"
    ],
    "characterIds": [
      "tr-aeth-1"
    ],
    "runeIds": [
      "ignis-prime",
      "terra-monolith"
    ],
    "warIds": [
      "war-ascension-convergence"
    ],
    "frontlineIds": [],
    "artifactNames": [
      "Primed Ignis Thermal Demolition Satchel"
    ],
    "precedingEventIds": [
      "era3-present-1492ae"
    ],
    "summary": "When a masked Level 17 Prism saboteur descends to plant a thermal Ignis bomb meant to bury survivors and evidence, Aetherion-Zero breaks his wrist amidst falling debris and hurls the live satchel down a flooded sump.",
    "wordCount": 4208,
    "readTime": "19 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Daylight at the Throat of the Trench"
      },
      {
        "id": "sec-27",
        "paragraphIndex": 27,
        "title": "Section II — The Masked Shadow and the Ignis-Satchel"
      },
      {
        "id": "sec-61",
        "paragraphIndex": 61,
        "title": "Section III — Dust, Falling Gravel, and Tendon Precision"
      },
      {
        "id": "sec-96",
        "paragraphIndex": 96,
        "title": "Section IV — Into the Flooded Sump Shaft"
      },
      {
        "id": "sec-126",
        "paragraphIndex": 126,
        "title": "Section V — Silence Under the Broken Grate"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-enh-ignition-boilers"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 38,
    "slug": "chapter-38",
    "arcId": "arc-1",
    "arcTitle": "Arc I — The Fall Beyond Ascension",
    "status": "published",
    "chapterLabel": "Chapter 38",
    "title": "Chapter 38: Structural Leverage Against the Mountain",
    "subtitle": "1492 AE • Collapsing Keystone Archway, Lower Gallery Two",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 5,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "November 28, 2026",
    "continentIds": [
      "aethelheim"
    ],
    "kingdomIds": [
      "k-aeth-4"
    ],
    "characterIds": [
      "tr-aeth-1"
    ],
    "runeIds": [
      "terra-monolith"
    ],
    "warIds": [
      "war-ascension-convergence"
    ],
    "frontlineIds": [],
    "artifactNames": [
      "Fractured Three-Ton Keystone Arch"
    ],
    "precedingEventIds": [
      "era4-gateway-telemetry"
    ],
    "summary": "Holding a falling three-ton limestone keystone clear by three inches using Nine-Step Terra-Geo ground leverage until Lyra Vance drags the last wounded apprentice out, Aetherion-Zero tears both shoulders and collapses beneath dust.",
    "wordCount": 4044,
    "readTime": "18 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — The Second Tremor in Lower Gallery Two"
      },
      {
        "id": "sec-27",
        "paragraphIndex": 27,
        "title": "Section II — Three Tons Above the Chimney Mouth"
      },
      {
        "id": "sec-51",
        "paragraphIndex": 51,
        "title": "Section III — Heels on the Terra-Geo Vein"
      },
      {
        "id": "sec-77",
        "paragraphIndex": 77,
        "title": "Section IV — Three Inches to the Threshold"
      },
      {
        "id": "sec-106",
        "paragraphIndex": 106,
        "title": "Section V — Marble Beside the Boots"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-saint-twelve-null-prongs"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 39,
    "slug": "chapter-39",
    "arcId": "arc-1",
    "arcTitle": "Arc I — The Fall Beyond Ascension",
    "status": "published",
    "chapterLabel": "Chapter 39",
    "title": "Chapter 39: Gold Light Through Broken Stone",
    "subtitle": "1492 AE • Ruined Eastern Vaults, Halo Monolithic Commonwealth",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 5,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "November 28, 2026",
    "continentIds": [
      "aethelheim"
    ],
    "kingdomIds": [
      "k-aeth-4"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-aeth-4"
    ],
    "runeIds": [
      "lux-celestia",
      "terra-monolith"
    ],
    "warIds": [
      "war-ascension-convergence"
    ],
    "frontlineIds": [],
    "artifactNames": [
      "High Scholar Aurelia’s Sovereign Lux-Staff"
    ],
    "precedingEventIds": [
      "era3-present-1492ae"
    ],
    "summary": "High Scholar Aurelia Sunforge (Lv 81) tears through twelve feet of collapsed marble in pale-gold radiance—stunned to find every apprentice alive, a disarmed thermal bomb, a bound saboteur, and one bruised Level 5 youth.",
    "wordCount": 4887,
    "readTime": "22 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Beneath Twelve Feet of Fallen Stone"
      },
      {
        "id": "sec-26",
        "paragraphIndex": 26,
        "title": "Section II — Pale-Gold Sovereign Radiance"
      },
      {
        "id": "sec-50",
        "paragraphIndex": 50,
        "title": "Section III — The Accounting of Iron and Bone"
      },
      {
        "id": "sec-86",
        "paragraphIndex": 86,
        "title": "Section IV — The Geometry of Survival"
      },
      {
        "id": "sec-117",
        "paragraphIndex": 117,
        "title": "Section V — Stepping Out of the Gold Light"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-sov-aurelia-lux-staff"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 40,
    "slug": "chapter-40",
    "arcId": "arc-1",
    "arcTitle": "Arc I — The Fall Beyond Ascension",
    "status": "published",
    "chapterLabel": "Chapter 40",
    "title": "Chapter 40: Questions Under Clinic Lanterns",
    "subtitle": "1492 AE • Citadel High Infirmary Wing (k-aeth-4)",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 5,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "November 28, 2026",
    "continentIds": [
      "aethelheim"
    ],
    "kingdomIds": [
      "k-aeth-4"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-aeth-4"
    ],
    "runeIds": [
      "lux-celestia"
    ],
    "warIds": [
      "war-ascension-convergence"
    ],
    "frontlineIds": [],
    "artifactNames": [
      "Stolen Brass Compass",
      "Vane Circuit Calculus Slip"
    ],
    "precedingEventIds": [
      "era3-present-1492ae"
    ],
    "summary": "Recovering inside Halo Citadel’s quiet top infirmary tower, Aetherion-Zero faces High Scholar Aurelia Sunforge alone across a lamp-lit tray holding his stolen brass compass, Korr’s ledger, and Bram’s lamp diagram.",
    "wordCount": 4964,
    "readTime": "23 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Silver Thread and Top-Tower Quiet"
      },
      {
        "id": "sec-33",
        "paragraphIndex": 33,
        "title": "Section II — Three Objects on Mahogany"
      },
      {
        "id": "sec-52",
        "paragraphIndex": 52,
        "title": "Section III — The Geometry of a Heatless Lamp"
      },
      {
        "id": "sec-79",
        "paragraphIndex": 79,
        "title": "Section IV — What Sovereign Eyes Cannot Measure"
      },
      {
        "id": "sec-115",
        "paragraphIndex": 115,
        "title": "Section V — The Compass Returned, and the Road Below the Clouds"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-enh-zero-compass"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 41,
    "slug": "chapter-41",
    "arcId": "arc-1",
    "arcTitle": "Arc I — The Fall Beyond Ascension",
    "status": "published",
    "chapterLabel": "Chapter 41",
    "title": "Chapter 41: What Sovereign Scales Weigh",
    "subtitle": "1492 AE • Upper Observatory Balcony, Monolith Academy",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 5,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "November 28, 2026",
    "continentIds": [
      "aethelheim"
    ],
    "kingdomIds": [
      "k-aeth-4",
      "k-aeth-6"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-aeth-4",
      "ldr-aeth-6"
    ],
    "runeIds": [
      "lux-celestia"
    ],
    "warIds": [
      "war-5th-continental"
    ],
    "frontlineIds": [],
    "artifactNames": [
      "Burned Citadel Arrest Warrant"
    ],
    "precedingEventIds": [
      "era3-present-1492ae"
    ],
    "summary": "Choosing mercy and civic truth over bureaucratic suspicion, High Scholar Aurelia silently burns the blank Vault Three fugitive arrest writ over her tea-burner rather than surrendering the boy to Ethereal Anchor hounds.",
    "wordCount": 5249,
    "readTime": "24 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Above the Chalk and the Brass"
      },
      {
        "id": "sec-26",
        "paragraphIndex": 26,
        "title": "Section II — The Ledger on the Slate Table"
      },
      {
        "id": "sec-52",
        "paragraphIndex": 52,
        "title": "Section III — What Three Inches of Timber Weigh"
      },
      {
        "id": "sec-88",
        "paragraphIndex": 88,
        "title": "Section IV — Ash Over the Tea-Burner"
      },
      {
        "id": "sec-115",
        "paragraphIndex": 115,
        "title": "Section V — The Unwritten Margin"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-ldr-ldr-aeth-6",
      "art-sov-aurelia-lux-staff"
    ],
    "meetsExpanded5kStandard": true
  },
  {
    "id": 42,
    "slug": "chapter-42",
    "arcId": "arc-1",
    "arcTitle": "Arc I — The Fall Beyond Ascension",
    "status": "published",
    "chapterLabel": "Chapter 42",
    "title": "Chapter 42: Mirrors Pointed South",
    "subtitle": "1492 AE • Halo High Observatory Mirror Room (k-aeth-4)",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 5,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "November 28, 2026",
    "continentIds": [
      "aethelheim",
      "solaria",
      "nadirah",
      "ashenfell"
    ],
    "kingdomIds": [
      "k-aeth-4",
      "k-sol-1",
      "k-nad-1"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-aeth-4",
      "ldr-aeth-1"
    ],
    "runeIds": [
      "lux-celestia",
      "zephyr-tempest"
    ],
    "warIds": [
      "war-5th-continental",
      "war-ascension-convergence"
    ],
    "frontlineIds": [
      "front-1",
      "front-2"
    ],
    "artifactNames": [
      "Optical War Relay Plates (Zarathune & Aetherion)"
    ],
    "precedingEventIds": [
      "era3-present-1492ae"
    ],
    "summary": "In Halo’s secret mirror room, Aurelia reveals optical war relays confirming Zarathune’s First Outer Rune-Pillar trembled and Aetherion sky-fleets are mobilizing—while Zenith’s spire keeps cold silence above the clouds.",
    "wordCount": 4402,
    "readTime": "20 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Stairs Above the Quarry Bell"
      },
      {
        "id": "sec-25",
        "paragraphIndex": 25,
        "title": "Section II — Cold Glass and Floating Basalt"
      },
      {
        "id": "sec-49",
        "paragraphIndex": 49,
        "title": "Section III — Cracked Stone at Aethelgard, Unchained Sails Below"
      },
      {
        "id": "sec-78",
        "paragraphIndex": 78,
        "title": "Section IV — The Blindness of Zenith"
      },
      {
        "id": "sec-108",
        "paragraphIndex": 108,
        "title": "Section V — Freedom to Trace the Storm"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-enh-war-relay-plates"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 43,
    "slug": "chapter-43",
    "arcId": "arc-1",
    "arcTitle": "Arc I — The Fall Beyond Ascension",
    "status": "published",
    "chapterLabel": "Chapter 43",
    "title": "Chapter 43: Ink for a Mortal Name",
    "subtitle": "1492 AE • Tier Three Market & Clocktower Farewell (k-aeth-4)",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 5,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "November 28, 2026",
    "continentIds": [
      "aethelheim"
    ],
    "kingdomIds": [
      "k-aeth-4"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-aeth-4"
    ],
    "runeIds": [
      "lux-celestia",
      "terra-monolith"
    ],
    "warIds": [
      "war-5th-continental"
    ],
    "frontlineIds": [],
    "artifactNames": [
      "Sealed Transit Pass (\"Zero, Guildless Cartographer\")",
      "Old Bram’s Brass-Shod Walking Dagger"
    ],
    "precedingEventIds": [
      "era3-present-1492ae"
    ],
    "summary": "Carrying formal transit papers sealed under the alias \"Zero, Guildless Cartographer,\" Aetherion-Zero bids farewell to newly appointed Research Fellow Lyra Vance and Old Bram ahead of dawn departure.",
    "wordCount": 5491,
    "readTime": "25 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Blue Wax at the Registry Desk"
      },
      {
        "id": "sec-24",
        "paragraphIndex": 24,
        "title": "Section II — Ash-Bread and Brass Before First Bell"
      },
      {
        "id": "sec-50",
        "paragraphIndex": 50,
        "title": "Section III — Willow-Paste and a Brass-Shod Edge"
      },
      {
        "id": "sec-87",
        "paragraphIndex": 87,
        "title": "Section IV — The Clocktower Print-Cellar"
      },
      {
        "id": "sec-126",
        "paragraphIndex": 126,
        "title": "Section V — Before the Dawn Bells Ring"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-mort-bram-dagger"
    ],
    "meetsExpanded5kStandard": true
  },
  {
    "id": 44,
    "slug": "chapter-44",
    "arcId": "arc-1",
    "arcTitle": "Arc I — The Fall Beyond Ascension",
    "status": "published",
    "chapterLabel": "Chapter 44",
    "title": "Chapter 44: Horizon From the South Rail",
    "subtitle": "1492 AE • Halo Southern Sky-Gondola Departure Terrace",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 5,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "November 28, 2026",
    "continentIds": [
      "aethelheim",
      "nadirah"
    ],
    "kingdomIds": [
      "k-aeth-4",
      "k-aeth-1"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-aeth-1"
    ],
    "runeIds": [
      "lux-celestia",
      "zephyr-tempest"
    ],
    "warIds": [
      "war-ascension-convergence"
    ],
    "frontlineIds": [],
    "artifactNames": [
      "Zero’s Survey Field Satchel"
    ],
    "precedingEventIds": [
      "era3-present-1492ae"
    ],
    "summary": "Standing at Halo’s sunlit southern rail with healed shoulders and Level 5 clarity, Aetherion-Zero measures the vast climb ahead from Trained Mortal back to Level 999—recognizing mortal stakes worth defending along the climb.",
    "wordCount": 4513,
    "readTime": "21 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Dawn Along the Limestone Balustrade"
      },
      {
        "id": "sec-25",
        "paragraphIndex": 25,
        "title": "Section II — The Brass Winch and a Clerk's Ink-Smudged Farewell"
      },
      {
        "id": "sec-69",
        "paragraphIndex": 69,
        "title": "Section III — Reading the Lead Toward Aetherion and Zarathune"
      },
      {
        "id": "sec-91",
        "paragraphIndex": 91,
        "title": "Section IV — The Arithmetic Between Five and Nine-Nine-Nine"
      },
      {
        "id": "sec-112",
        "paragraphIndex": 112,
        "title": "Section V — What Weighs Beside Cosmic Law"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-mort-zero-field-satchel",
      "art-mort-bram-dagger",
      "art-enh-zero-compass",
      "art-ldr-ldr-aeth-1",
      "art-prim-ch1-zero-tablet",
      "art-prim-zero-horizon-seal"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 45,
    "slug": "chapter-45",
    "arcId": "arc-1",
    "arcTitle": "Arc I — The Fall Beyond Ascension",
    "status": "published",
    "chapterLabel": "Chapter 45",
    "title": "Chapter 45: Down Into the Brass Wind",
    "subtitle": "1492 AE • Descent Cloud-Lane Toward Aero-Nadir (End of Arc I)",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 5,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "November 28, 2026",
    "continentIds": [
      "aethelheim",
      "nadirah"
    ],
    "kingdomIds": [
      "k-aeth-4",
      "k-nad-1",
      "k-nad-3"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-nad-1",
      "hid-3"
    ],
    "runeIds": [
      "zephyr-tempest",
      "lux-celestia"
    ],
    "warIds": [
      "war-5th-continental",
      "war-ascension-convergence"
    ],
    "frontlineIds": [
      "front-2"
    ],
    "artifactNames": [
      "Commercial Sky-Skiff Manifest"
    ],
    "precedingEventIds": [
      "era3-skyfleet-era"
    ],
    "summary": "Boarding a sealed commercial sky-skiff descending five vertical miles toward Aetherion’s roaring bronze harbors, Aetherion-Zero closes Arc I and enters the mortal world’s gathering storm.",
    "wordCount": 4376,
    "readTime": "20 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — The Morning Pier at Halo's Rim"
      },
      {
        "id": "sec-23",
        "paragraphIndex": 23,
        "title": "Section II — Slipping the Basalt Anchor"
      },
      {
        "id": "sec-49",
        "paragraphIndex": 49,
        "title": "Section III — Five Miles of Dazzling Cloud"
      },
      {
        "id": "sec-79",
        "paragraphIndex": 79,
        "title": "Section IV — Over the Azure Great Basin"
      },
      {
        "id": "sec-97",
        "paragraphIndex": 97,
        "title": "Section V — The Next Ring of the Ascent"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-mort-zero-field-satchel",
      "art-mort-bram-dagger",
      "art-enh-zero-compass",
      "art-ldr-ldr-nad-1",
      "art-ldr-hid-3"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 46,
    "slug": "chapter-46",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 46",
    "title": "Chapter 46: Brass Harbors of the Lower Sky",
    "subtitle": "1492 AE • Aero-Nadir Tier Four Brass Harbor & Nimbus Berth Four (Aetherion)",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 6,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "November 29, 2026",
    "continentIds": [
      "nadirah",
      "aethelheim"
    ],
    "kingdomIds": [
      "k-nad-1",
      "k-nad-4",
      "k-nad-3",
      "k-aeth-4"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-nad-1",
      "ldr-nad-4",
      "ldr-nad-7"
    ],
    "runeIds": [
      "zephyr-tempest",
      "lux-celestia"
    ],
    "warIds": [
      "war-5th-continental",
      "war-ascension-convergence"
    ],
    "frontlineIds": [
      "front-2"
    ],
    "artifactNames": [
      "Zero's Survey Field Satchel",
      "Old Bram's Brass-Shod Walking Dagger",
      "Halo Survey Mana-Caliper & Brass Compass",
      "Nimbus Harbor Valve Calibration Ledger"
    ],
    "precedingEventIds": [
      "era3-skyfleet-era",
      "era3-present-1492ae"
    ],
    "summary": "Docking at Aero-Nadir Tier Four Brass Harbor aboard the packet skiff Copper Lark, Aetherion-Zero clears port customs under High Scholar Aurelia Sunforge's transit seal, takes copper-bench ballast work under Foreman Maren Tide-Wrench, hears growing Stormhaven corsair rumors, and locks his sixth meridian ring into Level 6 Trained Mortal endurance.",
    "wordCount": 3893,
    "readTime": "18 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Mooring Chains of Aero-Nadir"
      },
      {
        "id": "sec-22",
        "paragraphIndex": 22,
        "title": "Section II — Dockside Salt and Graphite"
      },
      {
        "id": "sec-45",
        "paragraphIndex": 45,
        "title": "Section III — Low-Density Breathing"
      },
      {
        "id": "sec-66",
        "paragraphIndex": 66,
        "title": "Section IV — Rumors Along the Sky-Pier"
      },
      {
        "id": "sec-87",
        "paragraphIndex": 87,
        "title": "Section V — The Sixth Ring Locks Home"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-mort-zero-field-satchel",
      "art-mort-bram-dagger",
      "art-enh-zero-compass",
      "art-mort-k-nad-1-a",
      "art-mort-k-nad-4-a"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 47,
    "slug": "chapter-47",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 47",
    "title": "Chapter 47: The Governor Choke in Vane's Coil",
    "subtitle": "1492 AE • Nimbus Berth Twelve & Lower Brass Viaducts (Aetherion)",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 6,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "November 29, 2026",
    "continentIds": [
      "nadirah"
    ],
    "kingdomIds": [
      "k-nad-1",
      "k-nad-4",
      "k-nad-2"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-nad-1",
      "ldr-nad-2",
      "ldr-nad-4"
    ],
    "runeIds": [
      "zephyr-tempest",
      "lux-celestia",
      "ignis-prime"
    ],
    "warIds": [
      "war-5th-continental"
    ],
    "frontlineIds": [
      "front-2"
    ],
    "artifactNames": [
      "Nimbus Berth Twelve Lift-Capacitor",
      "Halo Survey Mana-Caliper & Brass Compass"
    ],
    "precedingEventIds": [
      "era3-vane-engine",
      "era3-skyfleet-era"
    ],
    "summary": "Inspecting Freight Crane Three's overheating Zephyr/Lux lift-capacitor at Nimbus Berth Twelve, Aetherion-Zero identifies the deliberate Era III harmonic governor choke inside Grand Scholar Vane's schematics, stabilizes full tonnage lift with twin thin mica shims, and declines an exclusive Guild indenture to guard his anonymity.",
    "wordCount": 3599,
    "readTime": "16 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Dawn Shift at Berth Twelve"
      },
      {
        "id": "sec-23",
        "paragraphIndex": 23,
        "title": "Section II — Fracture Lines in Copper and Mica"
      },
      {
        "id": "sec-49",
        "paragraphIndex": 49,
        "title": "Section III — Two Thin Mica Shims"
      },
      {
        "id": "sec-73",
        "paragraphIndex": 73,
        "title": "Section IV — The Guild Factor's Ledger"
      },
      {
        "id": "sec-92",
        "paragraphIndex": 92,
        "title": "Section V — Echoes Under the Cloud Shelf"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-enh-zero-compass",
      "art-mort-k-nad-4-a",
      "art-mort-k-nad-2-a"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 48,
    "slug": "chapter-48",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 48",
    "title": "Chapter 48: Tether Cranes of the Vertical Reach",
    "subtitle": "1492 AE • Aero-Nadir Northern Vertical Reach & Astraveth Tether Piers",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 6,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "November 29, 2026",
    "continentIds": [
      "nadirah",
      "aethelheim"
    ],
    "kingdomIds": [
      "k-nad-1",
      "k-nad-2",
      "k-aeth-5"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-nad-2",
      "ldr-aeth-5"
    ],
    "runeIds": [
      "terra-monolith",
      "zephyr-tempest"
    ],
    "warIds": [
      "war-5th-continental"
    ],
    "frontlineIds": [
      "front-2",
      "front-5"
    ],
    "artifactNames": [
      "Old Bram's Brass-Shod Walking Dagger",
      "Vertical Reach Capstan Hemp Snatch-Line"
    ],
    "precedingEventIds": [
      "era3-skyfleet-era"
    ],
    "summary": "Conditioning sinew and breath along Aero-Nadir's vertical tether crane piers linking Prism-Plateau buoys to Aetherion below, Aetherion-Zero halts a runaway three-and-a-half-ton Zephyr-crystal sling during a violent thermal squall using pure capstan leverage—saving three dock riggers without leaking cosmic law.",
    "wordCount": 3578,
    "readTime": "16 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Beneath Astraveth's Anchors"
      },
      {
        "id": "sec-18",
        "paragraphIndex": 18,
        "title": "Section II — Iron Work Without Shortcuts"
      },
      {
        "id": "sec-54",
        "paragraphIndex": 54,
        "title": "Section III — A Parted Hawser in Cross-Shear"
      },
      {
        "id": "sec-73",
        "paragraphIndex": 73,
        "title": "Section IV — Leverage Over Law"
      },
      {
        "id": "sec-106",
        "paragraphIndex": 106,
        "title": "Section V — Quiet Salt and Starlight"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-mort-bram-dagger",
      "art-mort-k-nad-1-a",
      "art-mort-k-nad-2-b"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 49,
    "slug": "chapter-49",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 49",
    "title": "Chapter 49: Twin Arcs on Nimbus Quay",
    "subtitle": "1492 AE • Nimbus Wind-Docks Free Republic & Foundry Row Vaults",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 7,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "November 29, 2026",
    "continentIds": [
      "nadirah",
      "aethelheim"
    ],
    "kingdomIds": [
      "k-nad-4",
      "k-nad-3",
      "k-nad-6",
      "k-aeth-2"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-nad-4",
      "ldr-nad-6",
      "ldr-aeth-2"
    ],
    "runeIds": [
      "zephyr-tempest",
      "umbra-abyss",
      "lux-celestia"
    ],
    "warIds": [
      "war-5th-continental",
      "war-ascension-convergence"
    ],
    "frontlineIds": [
      "front-2"
    ],
    "artifactNames": [
      "Stripped Anti-Grav Capacitor Core",
      "Broken Gull Courier Pennant"
    ],
    "precedingEventIds": [
      "era3-present-1492ae",
      "era3-skyfleet-era"
    ],
    "summary": "Meeting veteran sky-barge captain Tessa Vance-Rye on Nimbus Quay, Aetherion-Zero spots the Serpent's Ring twin-arc emblem on an Astral Prism transfer crate, shadows masked smugglers transferring overloaded anti-grav capacitors bound for Stormhaven corsairs, and anchors his seventh meridian ring at Level 7 Trained Mortal.",
    "wordCount": 3939,
    "readTime": "18 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Salt-Glass & Cargo Berth Nine"
      },
      {
        "id": "sec-29",
        "paragraphIndex": 29,
        "title": "Section II — The Double-Arc Crate"
      },
      {
        "id": "sec-55",
        "paragraphIndex": 55,
        "title": "Section III — Alleyways Under Bronze Pipes"
      },
      {
        "id": "sec-72",
        "paragraphIndex": 72,
        "title": "Section IV — Overloaded Capacitors for Stormhaven"
      },
      {
        "id": "sec-101",
        "paragraphIndex": 101,
        "title": "Section V — The Seventh Meridian Turn"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-mort-zero-field-satchel",
      "art-prim-zero-horizon-seal",
      "art-mort-k-nad-6-a"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 50,
    "slug": "chapter-50",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 50",
    "title": "Chapter 50: Casting Off for Stormhaven",
    "subtitle": "1492 AE • Aero-Nadir Customs Wharf -> Eastbound Sky-Lanes Above the Azure Basin",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 7,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "November 29, 2026",
    "continentIds": [
      "nadirah",
      "solaria",
      "ashenfell"
    ],
    "kingdomIds": [
      "k-nad-1",
      "k-nad-3",
      "k-nad-4",
      "k-nad-7"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-nad-1",
      "ldr-nad-3",
      "ldr-nad-7"
    ],
    "runeIds": [
      "zephyr-tempest",
      "lux-celestia"
    ],
    "warIds": [
      "war-5th-continental"
    ],
    "frontlineIds": [
      "front-1",
      "front-2"
    ],
    "artifactNames": [
      "Gale-Marrow Ballast Trim Log",
      "Cloud-Crest Patrol Impound Dispatch"
    ],
    "precedingEventIds": [
      "era3-skyfleet-era",
      "era3-present-1492ae"
    ],
    "summary": "Signing aboard Captain Tessa Vance-Rye's cargo sky-barge Gale-Marrow bound east toward Strato-Haven Guild Fleetland, Aetherion-Zero draws a quiet harbor-ledger cross-check pointing toward Grand Admiral Tariq Al-Nadir's intelligence bureau while sailing straight into Stormhaven's corsair-haunted squall lines.",
    "wordCount": 4120,
    "readTime": "19 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Harbor Clearance & Admiral Watch"
      },
      {
        "id": "sec-29",
        "paragraphIndex": 29,
        "title": "Section II — The Hull of the Gale-Marrow"
      },
      {
        "id": "sec-59",
        "paragraphIndex": 59,
        "title": "Section III — Lifting Above the Thermal Basin"
      },
      {
        "id": "sec-85",
        "paragraphIndex": 85,
        "title": "Section IV — The Corsair Warning"
      },
      {
        "id": "sec-114",
        "paragraphIndex": 114,
        "title": "Section V — Toward the Wind-Lanes"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-mort-k-nad-3-a",
      "art-mort-k-nad-7-a",
      "art-ldr-ldr-nad-1",
      "art-enh-zero-compass"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 51,
    "slug": "chapter-51",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 51",
    "title": "Chapter 51: Into the Wind-Shear Lanes",
    "subtitle": "1492 AE • Stormhaven Outer Approaches & Mile-Buoy Fourteen (Aetherion)",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 7,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "November 29, 2026",
    "continentIds": [
      "nadirah"
    ],
    "kingdomIds": [
      "k-nad-3",
      "k-nad-7",
      "k-nad-6"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-nad-3",
      "ldr-nad-7"
    ],
    "runeIds": [
      "zephyr-tempest",
      "lux-celestia"
    ],
    "warIds": [
      "war-5th-continental"
    ],
    "frontlineIds": [
      "front-2"
    ],
    "artifactNames": [
      "Gale-Marrow Ballast Trim Log",
      "Stormhaven Reef Marker Chart"
    ],
    "precedingEventIds": [
      "era3-skyfleet-era"
    ],
    "summary": "Entering Stormhaven's outer thunderhead approaches aboard the cargo barge Gale-Marrow, Aetherion-Zero tunes twin graphite stabilizer loops against violent downdraft shear while sighting a stripped freighter hull and twin shadowing corsair craft.",
    "wordCount": 3734,
    "readTime": "17 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Beneath the Copper Thunderheads"
      },
      {
        "id": "sec-26",
        "paragraphIndex": 26,
        "title": "Section II — The Graphite Loop"
      },
      {
        "id": "sec-54",
        "paragraphIndex": 54,
        "title": "Section III — Marker Buoy Fourteen"
      },
      {
        "id": "sec-82",
        "paragraphIndex": 82,
        "title": "Section IV — Footing on the Bowsprit"
      },
      {
        "id": "sec-113",
        "paragraphIndex": 113,
        "title": "Section V — Shadows in the Purple Bank"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-mort-k-nad-3-a",
      "art-enh-zero-compass"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 52,
    "slug": "chapter-52",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 52",
    "title": "Chapter 52: Corsair Sirens at Mile Twelve",
    "subtitle": "1492 AE • Stormhaven Wind-Lanes Mile Twelve (Aetherion)",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 8,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "November 29, 2026",
    "continentIds": [
      "nadirah"
    ],
    "kingdomIds": [
      "k-nad-3",
      "k-nad-6",
      "k-nad-7"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-nad-7",
      "ldr-nad-6"
    ],
    "runeIds": [
      "zephyr-tempest",
      "lux-celestia"
    ],
    "warIds": [
      "war-5th-continental"
    ],
    "frontlineIds": [
      "front-2"
    ],
    "artifactNames": [
      "Severed Corsair Grapple Shackle",
      "Deck Crowbar Lever"
    ],
    "precedingEventIds": [
      "era3-skyfleet-era"
    ],
    "summary": "When two fast corsair pinnaces blast Vane bypass sirens and sink iron grapples onto Gale-Marrow's stern rail, Aetherion-Zero snaps their shackle free through hull-roll leverage before a Cloud-Crest flare scatters the raiders—locking his eighth meridian ring in cold rain.",
    "wordCount": 3525,
    "readTime": "16 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — The Bypass Sirens of Mile Twelve"
      },
      {
        "id": "sec-29",
        "paragraphIndex": 29,
        "title": "Section II — Dive Through Cloud Shear"
      },
      {
        "id": "sec-55",
        "paragraphIndex": 55,
        "title": "Section III — Iron Grapples on the Aft Rail"
      },
      {
        "id": "sec-80",
        "paragraphIndex": 80,
        "title": "Section IV — The North Flare of Cloud-Crest"
      },
      {
        "id": "sec-103",
        "paragraphIndex": 103,
        "title": "Section V — The Eighth Ring in Cold Rain"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-mort-k-nad-6-a",
      "art-mort-k-nad-7-a"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 53,
    "slug": "chapter-53",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 53",
    "title": "Chapter 53: Basalt Towers of Strato-Haven",
    "subtitle": "1492 AE • Strato-Haven Guild Fleetland Outer Quay (Aetherion)",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 8,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "November 29, 2026",
    "continentIds": [
      "nadirah",
      "solaria",
      "ashenfell"
    ],
    "kingdomIds": [
      "k-nad-3",
      "k-nad-1",
      "k-sol-4"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-nad-3",
      "ldr-nad-1"
    ],
    "runeIds": [
      "zephyr-tempest",
      "terra-monolith"
    ],
    "warIds": [
      "war-5th-continental"
    ],
    "frontlineIds": [
      "front-2",
      "front-1"
    ],
    "artifactNames": [
      "Strato-Haven Fleetland Harbor Ledger"
    ],
    "precedingEventIds": [
      "era3-skyfleet-era",
      "era3-present-1492ae"
    ],
    "summary": "Threading chain-bound basalt spires into Strato-Haven Guild Fleetland, Aetherion-Zero observes Commodore Evander Skyguard's armored bullion escorts and surging Zarathune-Vulkrath war tariffs while mapping convoy windows against missing Nimbus coils.",
    "wordCount": 4052,
    "readTime": "19 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — The Chain-Bound Basalt Spires"
      },
      {
        "id": "sec-20",
        "paragraphIndex": 20,
        "title": "Section II — War Tariffs Beneath the Frigate Berths"
      },
      {
        "id": "sec-45",
        "paragraphIndex": 45,
        "title": "Section III — Guild Exchange Pier Six"
      },
      {
        "id": "sec-71",
        "paragraphIndex": 71,
        "title": "Section IV — Double Brass Over Singing Copper"
      },
      {
        "id": "sec-96",
        "paragraphIndex": 96,
        "title": "Section V — The Parapet Above Haven Harbor"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-mort-k-nad-3-a",
      "art-mort-k-nad-3-b"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 54,
    "slug": "chapter-54",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 54",
    "title": "Chapter 54: Ballast Foundries Below Pier Six",
    "subtitle": "1492 AE • Submerged Ballast Foundries Beneath Pier Six (Strato-Haven)",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 8,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "November 29, 2026",
    "continentIds": [
      "nadirah"
    ],
    "kingdomIds": [
      "k-nad-3",
      "k-nad-7"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-nad-3"
    ],
    "runeIds": [
      "terra-monolith",
      "zephyr-tempest"
    ],
    "warIds": [
      "war-5th-continental"
    ],
    "frontlineIds": [
      "front-2"
    ],
    "artifactNames": [
      "Skyguard Cutter Intake Manifold",
      "Strato-Haven Pier Six Foundry Token"
    ],
    "precedingEventIds": [
      "era3-vane-engine"
    ],
    "summary": "Descending wet spiral stairs beneath Pier Six, Aetherion-Zero clears coked carbon rings and recalibrates a stalled Skyguard patrol cutter intake manifold for Quartermaster Brigg—earning silver coin, open foundry access, and whispers of irregular Astral Prism cargo.",
    "wordCount": 3831,
    "readTime": "18 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Descent Beneath Pier Six"
      },
      {
        "id": "sec-18",
        "paragraphIndex": 18,
        "title": "Section II — The Choked Cutter Manifold"
      },
      {
        "id": "sec-47",
        "paragraphIndex": 47,
        "title": "Section III — Carbon Rings and Bleed Vents"
      },
      {
        "id": "sec-78",
        "paragraphIndex": 78,
        "title": "Section IV — Silver Coin and Loose Tongue"
      },
      {
        "id": "sec-104",
        "paragraphIndex": 104,
        "title": "Section V — Bronze Wrenches at Dusk"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-mort-k-nad-3-b",
      "art-mort-k-nad-7-a"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 55,
    "slug": "chapter-55",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 55",
    "title": "Chapter 55: False Colors in Drydock Three",
    "subtitle": "1492 AE • Strato-Haven Eastern Repair Basin & Drydock Three",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 8,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "November 29, 2026",
    "continentIds": [
      "nadirah",
      "solaria",
      "aethelheim"
    ],
    "kingdomIds": [
      "k-nad-3",
      "k-nad-6",
      "k-sol-4",
      "k-aeth-2"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-nad-3",
      "ldr-aeth-2"
    ],
    "runeIds": [
      "zephyr-tempest",
      "umbra-abyss"
    ],
    "warIds": [
      "war-5th-continental",
      "war-ascension-convergence"
    ],
    "frontlineIds": [
      "front-2"
    ],
    "artifactNames": [
      "Forged Veritas Harbor Freight Tallies"
    ],
    "precedingEventIds": [
      "era3-present-1492ae"
    ],
    "summary": "Through salt-glass fog over Strato-Haven's eastern basin, Aetherion-Zero spots the Nimbus smuggler cutter Broken Gull refueling in Drydock Three under forged Veritas freight tallies while scoping the armored bullion wharf.",
    "wordCount": 5211,
    "readTime": "24 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Salt-Glass Fog Over the Outer Basin"
      },
      {
        "id": "sec-31",
        "paragraphIndex": 31,
        "title": "Section II — False Colors in Drydock Three"
      },
      {
        "id": "sec-59",
        "paragraphIndex": 59,
        "title": "Section III — From the Rope-Loft Rafters"
      },
      {
        "id": "sec-96",
        "paragraphIndex": 96,
        "title": "Section IV — Double-Stamped Ink at Meal Relief"
      },
      {
        "id": "sec-130",
        "paragraphIndex": 130,
        "title": "Section V — Sightlines Across the Suspension Bridges"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-mort-k-nad-6-a",
      "art-prim-zero-horizon-seal"
    ],
    "meetsExpanded5kStandard": true
  },
  {
    "id": 56,
    "slug": "chapter-56",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 56",
    "title": "Chapter 56: The Wind-Cisterns Under Pier Nine",
    "subtitle": "1492 AE • Strato-Haven Sub-Tidal Wind-Cisterns",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 8,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "November 29, 2026",
    "continentIds": [
      "nadirah",
      "aethelheim"
    ],
    "kingdomIds": [
      "k-nad-3",
      "k-nad-6",
      "k-aeth-2"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-aeth-2",
      "ldr-nad-6"
    ],
    "runeIds": [
      "zephyr-tempest",
      "umbra-abyss"
    ],
    "warIds": [
      "war-ascension-convergence"
    ],
    "frontlineIds": [
      "front-2"
    ],
    "artifactNames": [
      "Stripped Anti-Grav Capacitor Case"
    ],
    "precedingEventIds": [
      "era3-skyfleet-era"
    ],
    "summary": "Infiltrating basalt cistern ledges below Pier Nine by night, Aetherion-Zero uncovers twelve Serpent's Ring cases packed with stripped anti-grav capacitor banks and overhears masked brokers plotting a Stormhaven trap against a bullion convoy.",
    "wordCount": 3720,
    "readTime": "17 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Beneath the Reef Pilings"
      },
      {
        "id": "sec-26",
        "paragraphIndex": 26,
        "title": "Section II — Ledges Over the Cloud-Troughs"
      },
      {
        "id": "sec-49",
        "paragraphIndex": 49,
        "title": "Section III — Twelve Cases of the Double Arc"
      },
      {
        "id": "sec-76",
        "paragraphIndex": 76,
        "title": "Section IV — Factors in the Dark"
      },
      {
        "id": "sec-101",
        "paragraphIndex": 101,
        "title": "Section V — Outracing the Rising Draft"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-prim-zero-horizon-seal",
      "art-mort-k-nad-6-a"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 57,
    "slug": "chapter-57",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 57",
    "title": "Chapter 57: The Coded Brass Cylinder",
    "subtitle": "1492 AE • Drydock Three Sluiceway & Lime-Kiln Loft (Strato-Haven)",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 8,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "November 29, 2026",
    "continentIds": [
      "nadirah"
    ],
    "kingdomIds": [
      "k-nad-3",
      "k-nad-5",
      "k-nad-2"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-nad-5",
      "ldr-nad-2"
    ],
    "runeIds": [
      "zephyr-tempest",
      "lux-celestia"
    ],
    "warIds": [
      "war-5th-continental"
    ],
    "frontlineIds": [
      "front-2"
    ],
    "artifactNames": [
      "Coded Brass Dispatch Cylinder",
      "Three-Ring Cipher Key Notes"
    ],
    "precedingEventIds": [
      "era3-skyfleet-era"
    ],
    "summary": "Luring corsair sentries off Drydock Three's lower sluice with dropped iron spikes, Aetherion-Zero extracts a watertight brass dispatch cylinder from Broken Gull and cracks its rotating three-ring collar by touch—exposing smuggler relays through Hover-Spire and Altair.",
    "wordCount": 3816,
    "readTime": "17 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Sluice Shadow Below Drydock Three"
      },
      {
        "id": "sec-24",
        "paragraphIndex": 24,
        "title": "Section II — The Double Echo Across the Arches"
      },
      {
        "id": "sec-55",
        "paragraphIndex": 55,
        "title": "Section III — The Foundry Shaft and the Lime-Kiln Loft"
      },
      {
        "id": "sec-80",
        "paragraphIndex": 80,
        "title": "Section IV — Spring Tension and Fingernail Feel"
      },
      {
        "id": "sec-126",
        "paragraphIndex": 126,
        "title": "Section V — What Stays in the Satchel"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-mort-zero-field-satchel",
      "art-enh-zero-compass"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 58,
    "slug": "chapter-58",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 58",
    "title": "Chapter 58: Press-Gang at Soot-Gate Alley",
    "subtitle": "1492 AE • Strato-Haven Lower Soot-Gate Quarter",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 9,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "November 29, 2026",
    "continentIds": [
      "nadirah"
    ],
    "kingdomIds": [
      "k-nad-3",
      "k-nad-6"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-nad-3"
    ],
    "runeIds": [
      "terra-monolith",
      "zephyr-tempest"
    ],
    "warIds": [
      "war-5th-continental"
    ],
    "frontlineIds": [
      "front-2"
    ],
    "artifactNames": [
      "Old Bram's Brass-Shod Walking Dagger"
    ],
    "precedingEventIds": [
      "era3-present-1492ae"
    ],
    "summary": "Rescuing deck-rigger Pip from a four-man corsair press-gang inside rain-swept Soot-Gate Alley, Aetherion-Zero dismantles armed bruisers using clean joint leverage and bar physics before locking his ninth meridian ring beneath harbor thunder.",
    "wordCount": 5552,
    "readTime": "25 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Dusk Through the Soot Alleys"
      },
      {
        "id": "sec-26",
        "paragraphIndex": 26,
        "title": "Section II — Cornered Beneath the Brick Arch"
      },
      {
        "id": "sec-61",
        "paragraphIndex": 61,
        "title": "Section III — Timber Bar and Joint Torque"
      },
      {
        "id": "sec-96",
        "paragraphIndex": 96,
        "title": "Section IV — Narrow Steel in the Rain Mist"
      },
      {
        "id": "sec-130",
        "paragraphIndex": 130,
        "title": "Section V — The Ninth Ring Under Harbor Thunder"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-mort-bram-dagger",
      "art-mort-k-nad-3-a"
    ],
    "meetsExpanded5kStandard": true
  },
  {
    "id": 59,
    "slug": "chapter-59",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 59",
    "title": "Chapter 59: Drydock Timbers and Harbor Watches",
    "subtitle": "1492 AE • Timber Cradle Two & Customs House (Strato-Haven)",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 9,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "November 29, 2026",
    "continentIds": [
      "nadirah",
      "aethelheim"
    ],
    "kingdomIds": [
      "k-nad-3",
      "k-nad-5",
      "k-aeth-2"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-nad-3",
      "ldr-nad-5"
    ],
    "runeIds": [
      "zephyr-tempest",
      "lux-celestia"
    ],
    "warIds": [
      "war-5th-continental"
    ],
    "frontlineIds": [
      "front-2"
    ],
    "artifactNames": [
      "Hover-Spire & Altair Cipher Parchment"
    ],
    "precedingEventIds": [
      "era3-skyfleet-era"
    ],
    "summary": "While Gale-Marrow hauls onto Timber Cradle Two for three weeks of bronze keel-sheathing, Captain Tessa Vance-Rye drills emergency cutoffs and finds harbor officials oddly reluctant to inspect Astral Prism seals—prompting Zero's ascent to Hover-Spire.",
    "wordCount": 3944,
    "readTime": "18 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Salt, Ash, and Morning Light on the Stern-Deck"
      },
      {
        "id": "sec-23",
        "paragraphIndex": 23,
        "title": "Section II — Timber Cradle Two"
      },
      {
        "id": "sec-47",
        "paragraphIndex": 47,
        "title": "Section III — Brass Wickets and Nervous Wax"
      },
      {
        "id": "sec-73",
        "paragraphIndex": 73,
        "title": "Section IV — Ballast Valves and Foam Buckets"
      },
      {
        "id": "sec-102",
        "paragraphIndex": 102,
        "title": "Section V — Tallow Lamp and the Upward Road"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-mort-zero-field-satchel",
      "art-mort-k-nad-3-b"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 60,
    "slug": "chapter-60",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 60",
    "title": "Chapter 60: Ascending to Hover-Spire",
    "subtitle": "1492 AE • Strato-Haven Mail Tower -> Silver Plumb Dirigible -> Hover-Spire Ring",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 9,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "November 29, 2026",
    "continentIds": [
      "nadirah"
    ],
    "kingdomIds": [
      "k-nad-3",
      "k-nad-5"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-nad-5",
      "ldr-nad-3"
    ],
    "runeIds": [
      "zephyr-tempest",
      "lux-celestia"
    ],
    "warIds": [
      "war-5th-continental"
    ],
    "frontlineIds": [
      "front-2"
    ],
    "artifactNames": [
      "Strato-Haven Foundry Commendation Ledger",
      "Silver Plumb Transit Ticket"
    ],
    "precedingEventIds": [
      "era3-vane-engine",
      "era3-skyfleet-era"
    ],
    "summary": "Carrying Quartermaster Brigg's foundry recommendation up aboard the armored mail-dirigible Silver Plumb, Aetherion-Zero ascends above storm clouds onto the turning magnetic silver rings of Hover-Spire Anti-Grav Principality.",
    "wordCount": 3663,
    "readTime": "17 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Stamps at Strato-Haven Mail Tower"
      },
      {
        "id": "sec-31",
        "paragraphIndex": 31,
        "title": "Section II — Aboard the Silver Plumb"
      },
      {
        "id": "sec-53",
        "paragraphIndex": 53,
        "title": "Section III — Patents and Thirty-Five Percent"
      },
      {
        "id": "sec-89",
        "paragraphIndex": 89,
        "title": "Section IV — Rings Above the Thunderbank"
      },
      {
        "id": "sec-111",
        "paragraphIndex": 111,
        "title": "Section V — Golden Thin Air"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-mort-k-nad-5-a",
      "art-enh-zero-compass"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 61,
    "slug": "chapter-61",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 61",
    "title": "Chapter 61: Rings of Floating Silver",
    "subtitle": "1492 AE • Hover-Spire Magnetic Docking Rings & Turbine Spire Three",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 9,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "December 4, 2026",
    "continentIds": [
      "nadirah"
    ],
    "kingdomIds": [
      "k-nad-5"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-nad-5"
    ],
    "runeIds": [
      "zephyr-tempest",
      "lux-celestia"
    ],
    "warIds": [
      "war-5th-continental"
    ],
    "frontlineIds": [
      "front-2"
    ],
    "artifactNames": [
      "Hover-Spire Sanctum Ring Map"
    ],
    "precedingEventIds": [
      "era3-vane-engine"
    ],
    "summary": "Clearing Hover-Spire Berth Customs smoothly under foundry stamps, Aetherion-Zero adapts Level 9 lungs to razor-thin upper air, rents a quiet loft beside Turbine Spire Three, and detects Vane-style harmonic interference humming through buried stabilizer cables.",
    "wordCount": 3615,
    "readTime": "17 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Silver Magnetic Suspension Piers"
      },
      {
        "id": "sec-25",
        "paragraphIndex": 25,
        "title": "Section II — Thin Air Above the Storm-Floor"
      },
      {
        "id": "sec-46",
        "paragraphIndex": 46,
        "title": "Section III — Avenues of the Technocracy"
      },
      {
        "id": "sec-67",
        "paragraphIndex": 67,
        "title": "Section IV — Loft Above Turbine Spire Three"
      },
      {
        "id": "sec-89",
        "paragraphIndex": 89,
        "title": "Section V — Dusk Along Ring Walk Four"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-mort-k-nad-5-a",
      "art-mort-zero-field-satchel"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 62,
    "slug": "chapter-62",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 62",
    "title": "Chapter 62: The Outer Turbine Archives",
    "subtitle": "1492 AE • Hover-Spire Outer Patent Hall & Slate Stacks",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 9,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "December 4, 2026",
    "continentIds": [
      "nadirah",
      "aethelheim"
    ],
    "kingdomIds": [
      "k-nad-5",
      "k-aeth-2"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-nad-5",
      "ldr-aeth-2"
    ],
    "runeIds": [
      "lux-celestia",
      "zephyr-tempest"
    ],
    "warIds": [
      "war-ascension-convergence"
    ],
    "frontlineIds": [
      "front-2"
    ],
    "artifactNames": [
      "500 BCE Vane Copper Circuit Lithographs",
      "First Era Etched Cellar Survey Plates"
    ],
    "precedingEventIds": [
      "era3-vane-engine"
    ],
    "summary": "Gaining day-reader access to the Outer Patent Hall with junior archivist Sera Orlov, Aetherion-Zero compares Grand Scholar Vane's 500 BCE copper patents against salvaged First Era masonry plates—spotting restricted Astral Prism drawers checked by Auditor V. Krell.",
    "wordCount": 4044,
    "readTime": "18 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — White Basalt and Guildless Ink"
      },
      {
        "id": "sec-22",
        "paragraphIndex": 22,
        "title": "Section II — Condenser Smoke and a Jammed Crank"
      },
      {
        "id": "sec-54",
        "paragraphIndex": 54,
        "title": "Section III — Copper Folios of 500 BCE"
      },
      {
        "id": "sec-78",
        "paragraphIndex": 78,
        "title": "Section IV — The First Era Cellar Plates"
      },
      {
        "id": "sec-100",
        "paragraphIndex": 100,
        "title": "Section V — Restricted Drawers at Closing Bell"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-enh-zero-compass",
      "art-prim-zero-horizon-seal"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 63,
    "slug": "chapter-63",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 63",
    "title": "Chapter 63: Four Degrees Off True",
    "subtitle": "1492 AE • Turbine Spire Three Loft & Arrester Parapet (Hover-Spire)",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 10,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "December 4, 2026",
    "continentIds": [
      "nadirah"
    ],
    "kingdomIds": [
      "k-nad-5"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-nad-5"
    ],
    "runeIds": [
      "zephyr-tempest",
      "lux-celestia"
    ],
    "warIds": [
      "war-5th-continental"
    ],
    "frontlineIds": [
      "front-2"
    ],
    "artifactNames": [
      "First Era Charcoal Overlay Rubbings"
    ],
    "precedingEventIds": [
      "era3-vane-engine"
    ],
    "summary": "Proving mathematically from charcoal overlays that Vane shifted commercial copper return angles 4.5 degrees off true to cap mortal circuits below Elite thresholds, Zero grounds freezing parapet static cleanly to seat his tenth meridian ring (`Level 10 Trained Mortal`).",
    "wordCount": 3904,
    "readTime": "18 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Charcoal Overlays in Spire Three"
      },
      {
        "id": "sec-28",
        "paragraphIndex": 28,
        "title": "Section II — The Architecture of the Choke"
      },
      {
        "id": "sec-57",
        "paragraphIndex": 57,
        "title": "Section III — Breath at the Arrester Parapet"
      },
      {
        "id": "sec-79",
        "paragraphIndex": 79,
        "title": "Section IV — Grounded Iron and Widening Conduits"
      },
      {
        "id": "sec-109",
        "paragraphIndex": 109,
        "title": "Section V — The Tenth Ring Seats Home"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-mort-zero-field-satchel",
      "art-mort-k-nad-5-a"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 64,
    "slug": "chapter-64",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 64",
    "title": "Chapter 64: Frequency Tables of the Serpent's Ring",
    "subtitle": "1492 AE • Outer Patent Hall & Docking Spur Nine (Hover-Spire)",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 10,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "December 4, 2026",
    "continentIds": [
      "nadirah",
      "aethelheim"
    ],
    "kingdomIds": [
      "k-nad-5",
      "k-nad-2",
      "k-aeth-2"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-nad-5",
      "ldr-aeth-2"
    ],
    "runeIds": [
      "zephyr-tempest",
      "umbra-abyss"
    ],
    "warIds": [
      "war-5th-continental",
      "war-ascension-convergence"
    ],
    "frontlineIds": [
      "front-2"
    ],
    "artifactNames": [
      "Decoded Spur Nine Azimuth Notes"
    ],
    "precedingEventIds": [
      "era3-skyfleet-era"
    ],
    "summary": "Cross-mapping the Broken Gull cipher columns against Hover-Spire mail-cutter tables, Zero decodes the full illicit pipeline moving Astral Prism cores down Docking Spur Nine toward Altair and Stormhaven—and spots unflagged sling-boxes moving beneath midday cranes.",
    "wordCount": 3576,
    "readTime": "16 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Folio Tables in the Outer Turbine Archives"
      },
      {
        "id": "sec-32",
        "paragraphIndex": 32,
        "title": "Section II — Columns Against the Silver Rings"
      },
      {
        "id": "sec-65",
        "paragraphIndex": 65,
        "title": "Section III — The Hidden Shaft South"
      },
      {
        "id": "sec-93",
        "paragraphIndex": 93,
        "title": "Section IV — Midday Glare on Docking Spur Nine"
      },
      {
        "id": "sec-123",
        "paragraphIndex": 123,
        "title": "Section V — Cores Without Governors"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-prim-zero-horizon-seal",
      "art-mort-zero-field-satchel"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 65,
    "slug": "chapter-65",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 65",
    "title": "Chapter 65: Dual-Phase Flywheel on Bench Six",
    "subtitle": "1492 AE • Hover-Spire Ring-Foundry Vault Four",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 10,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "December 4, 2026",
    "continentIds": [
      "nadirah"
    ],
    "kingdomIds": [
      "k-nad-5"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-nad-5"
    ],
    "runeIds": [
      "zephyr-tempest",
      "lux-celestia"
    ],
    "warIds": [
      "war-5th-continental"
    ],
    "frontlineIds": [
      "front-2"
    ],
    "artifactNames": [
      "Technician Kaelen Wren's Dual-Phase Flywheel"
    ],
    "precedingEventIds": [
      "era3-vane-engine"
    ],
    "summary": "Helping workshop machinist Kaelen Wren diagnose bearing chatter inside Vault Four, Aetherion-Zero tames a rattling Zephyr/Lux dual-phase flywheel through pure counterweight balance and copper-leaf shims—hearing rumors of stripped salvage cores in the condemned rack.",
    "wordCount": 3651,
    "readTime": "17 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Grease and Frost Beneath Spur Nine"
      },
      {
        "id": "sec-21",
        "paragraphIndex": 21,
        "title": "Section II — The Four-Minute Seizure"
      },
      {
        "id": "sec-41",
        "paragraphIndex": 41,
        "title": "Section III — Weight, Chalk, and Vane's Stepped Teeth"
      },
      {
        "id": "sec-60",
        "paragraphIndex": 60,
        "title": "Section IV — Lathe Filings and Copper-Leaf Shims"
      },
      {
        "id": "sec-84",
        "paragraphIndex": 84,
        "title": "Section V — Tea Beside the Condemned Rack"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-mort-k-nad-5-a",
      "art-enh-zero-compass"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 66,
    "slug": "chapter-66",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 66",
    "title": "Chapter 66: Salvage From the Condemned Rack",
    "subtitle": "1492 AE • Vault Four Lower Condemned Rack Off Spur Nine (Hover-Spire)",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 10,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "December 4, 2026",
    "continentIds": [
      "nadirah",
      "aethelheim"
    ],
    "kingdomIds": [
      "k-nad-5",
      "k-aeth-2"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-aeth-2"
    ],
    "runeIds": [
      "umbra-abyss",
      "lux-celestia",
      "zephyr-tempest"
    ],
    "warIds": [
      "war-ascension-convergence"
    ],
    "frontlineIds": [
      "front-2"
    ],
    "artifactNames": [
      "Heat-Blued Double-Arc Salvage Core"
    ],
    "precedingEventIds": [
      "era3-vane-engine"
    ],
    "summary": "Inspecting Vault Four's condemned rack by night before syndicate carts arrive, Zero uncovers diamond-cut double-arc Serpent's Ring inscriptions inside heat-blued stabilization spheres—proving stripped cores are intentionally engineered as localized gravity weapons.",
    "wordCount": 3763,
    "readTime": "17 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Flicker Beneath the North Bulkhead"
      },
      {
        "id": "sec-27",
        "paragraphIndex": 27,
        "title": "Section II — Hairline Arcs in Heat-Blued Crystal"
      },
      {
        "id": "sec-62",
        "paragraphIndex": 62,
        "title": "Section III — The Mathematics of Inverted Collapse"
      },
      {
        "id": "sec-86",
        "paragraphIndex": 86,
        "title": "Section IV — Unflagged Carts in the Alley Mist"
      },
      {
        "id": "sec-119",
        "paragraphIndex": 119,
        "title": "Section V — Ink, Compass, and the Astral Prism Thread"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-prim-zero-horizon-seal",
      "art-mort-zero-field-satchel"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 67,
    "slug": "chapter-67",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 67",
    "title": "Chapter 67: Questions in the Silver Canteen",
    "subtitle": "1492 AE • Brass Ring Three Foundry Canteen & South Pier Seven (Hover-Spire)",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 10,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "December 4, 2026",
    "continentIds": [
      "nadirah",
      "aethelheim"
    ],
    "kingdomIds": [
      "k-nad-5",
      "k-aeth-5",
      "k-aeth-2"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-aeth-5"
    ],
    "runeIds": [
      "zephyr-tempest",
      "lux-celestia"
    ],
    "warIds": [
      "war-5th-continental"
    ],
    "frontlineIds": [
      "front-2",
      "front-5"
    ],
    "artifactNames": [
      "Kestrel Barge Berth Booking Receipt"
    ],
    "precedingEventIds": [
      "era3-present-1492ae"
    ],
    "summary": "Overhearing Prism-Plateau agents wearing Auditor Krell's violet signets question clerks about a Halo cartographer, Zero discreetly alerts Sera Orlov, books south passage aboard Kestrel Barge via South Pier Seven, and returns to settle bench rent in Vault Four.",
    "wordCount": 3389,
    "readTime": "16 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Spiced Lentil Stew on Brass Ring Three"
      },
      {
        "id": "sec-17",
        "paragraphIndex": 17,
        "title": "Section II — Pale Cloaks and the Halo Cartographer"
      },
      {
        "id": "sec-43",
        "paragraphIndex": 43,
        "title": "Section III — Tea, Violet Wax, and Trained Eyes"
      },
      {
        "id": "sec-67",
        "paragraphIndex": 67,
        "title": "Section IV — Dusk at the Outer Patent Hall"
      },
      {
        "id": "sec-102",
        "paragraphIndex": 102,
        "title": "Section V — Booking the South Pier Before Dusk"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-mort-zero-field-satchel",
      "art-mort-k-nad-5-a"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 68,
    "slug": "chapter-68",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 68",
    "title": "Chapter 68: Unchecked Surge in Vault Four",
    "subtitle": "1492 AE • Hover-Spire Vault Four After Curfew Bell",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 10,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "December 4, 2026",
    "continentIds": [
      "nadirah"
    ],
    "kingdomIds": [
      "k-nad-5"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-nad-5"
    ],
    "runeIds": [
      "zephyr-tempest",
      "lux-celestia",
      "ignis-prime"
    ],
    "warIds": [
      "war-5th-continental"
    ],
    "frontlineIds": [
      "front-2"
    ],
    "artifactNames": [
      "Insulated Copper Ground-Bars"
    ],
    "precedingEventIds": [
      "era3-vane-engine"
    ],
    "summary": "Returning to Vault Four past curfew to clear bench rent, Zero finds Kaelen Wren trapped beside an unsanctioned magnetic flywheel prototype ripping its fractured ceramic stator apart in strobe lightning—gripping insulated copper ground-bars to step into the arc.",
    "wordCount": 3448,
    "readTime": "16 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Descent After the Curfew Bell"
      },
      {
        "id": "sec-18",
        "paragraphIndex": 18,
        "title": "Section II — The Unsanctioned Prototype"
      },
      {
        "id": "sec-45",
        "paragraphIndex": 45,
        "title": "Section III — Resonance Lock and Shattered Ceramic"
      },
      {
        "id": "sec-68",
        "paragraphIndex": 68,
        "title": "Section IV — Jammed Brass and Splintered Oak"
      },
      {
        "id": "sec-89",
        "paragraphIndex": 89,
        "title": "Section V — Copper Ground-Bars in Strobe Lightning"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-mort-k-nad-5-a",
      "art-mort-bram-dagger"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 69,
    "slug": "chapter-69",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 69",
    "title": "Chapter 69: Grounding the Spinning Wheel",
    "subtitle": "1492 AE • Hover-Spire Vault Four Bedrock Earth-Bus",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 11,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "December 4, 2026",
    "continentIds": [
      "nadirah"
    ],
    "kingdomIds": [
      "k-nad-5"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-nad-5"
    ],
    "runeIds": [
      "zephyr-tempest",
      "lux-celestia"
    ],
    "warIds": [
      "war-5th-continental"
    ],
    "frontlineIds": [
      "front-2"
    ],
    "artifactNames": [
      "Waxed Leather Pulley Brake-Strap"
    ],
    "precedingEventIds": [
      "era3-vane-engine"
    ],
    "summary": "Driving copper ground spikes into Hover-Spire's bedrock bus and braking the howling flywheel hub by progressive leather friction without cosmic law, Zero saves Vault Four's load pillars and seals his eleventh meridian ring (`Level 11 Trained Mortal`) in dark static.",
    "wordCount": 3531,
    "readTime": "16 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Reading the Beat Between the Arcs"
      },
      {
        "id": "sec-25",
        "paragraphIndex": 25,
        "title": "Section II — Twin Spikes to the Bedrock Bus"
      },
      {
        "id": "sec-49",
        "paragraphIndex": 49,
        "title": "Section III — Leather Against Inertia"
      },
      {
        "id": "sec-71",
        "paragraphIndex": 71,
        "title": "Section IV — The Eleventh Ring in the Quiet Dark"
      },
      {
        "id": "sec-95",
        "paragraphIndex": 95,
        "title": "Section V — Downward Before the Bells"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-mort-k-nad-5-a",
      "art-enh-zero-compass"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 70,
    "slug": "chapter-70",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 70",
    "title": "Chapter 70: Slipping South Toward Altair",
    "subtitle": "1492 AE • South Ring-Gate -> Kestrel Barge Over Azure Basin -> Altair Approach",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 11,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "December 4, 2026",
    "continentIds": [
      "nadirah"
    ],
    "kingdomIds": [
      "k-nad-5",
      "k-nad-2"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-nad-2",
      "ldr-nad-5"
    ],
    "runeIds": [
      "zephyr-tempest",
      "lux-celestia"
    ],
    "warIds": [
      "war-5th-continental"
    ],
    "frontlineIds": [
      "front-2"
    ],
    "artifactNames": [
      "Old Bram's Willow-Salve Tin",
      "Bronze Relay Coil Manifest"
    ],
    "precedingEventIds": [
      "era3-skyfleet-era"
    ],
    "summary": "Slipping cleanly out Hover-Spire South Pier Seven aboard Kestrel Barge moments before Prism auditors lock ring gates, Zero heals blistered palms over southern cumulus plains while approaching Sky Princess Zephyrina Aeros's glittering citadel realm of Altair.",
    "wordCount": 3358,
    "readTime": "15 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Frost and Whistles at South Pier Seven"
      },
      {
        "id": "sec-25",
        "paragraphIndex": 25,
        "title": "Section II — Clearance Through the South Ring-Gate"
      },
      {
        "id": "sec-60",
        "paragraphIndex": 60,
        "title": "Section III — Willow-Salve Over the Azure Great Basin"
      },
      {
        "id": "sec-78",
        "paragraphIndex": 78,
        "title": "Section IV — Lanterns and Tampered Pouches"
      },
      {
        "id": "sec-101",
        "paragraphIndex": 101,
        "title": "Section V — Silver Banners Out of the Mist"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-mort-k-nad-2-a",
      "art-mort-zero-field-satchel"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 71,
    "slug": "chapter-71",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 71",
    "title": "Chapter 71: Spires of Pearl and Crystal",
    "subtitle": "1492 AE • Altair Lower Chain Quay & Cloud-Dancer Marketplaces",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 11,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "December 4, 2026",
    "continentIds": [
      "nadirah"
    ],
    "kingdomIds": [
      "k-nad-2"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-nad-2"
    ],
    "runeIds": [
      "lux-celestia",
      "zephyr-tempest"
    ],
    "warIds": [
      "war-5th-continental"
    ],
    "frontlineIds": [
      "front-2"
    ],
    "artifactNames": [
      "Harbor Storm-Lantern Fresnel Hood"
    ],
    "precedingEventIds": [
      "era3-skyfleet-era"
    ],
    "summary": "Clearing Altair Palace Guard customs along Lower Chain Quay, Aetherion-Zero takes storm-lantern calibration work under Harbor Master Corin, studies royal Flying Swan frigate sweeps, and notes dark cutters escorting Astraveth diplomatic sloops under hooded lamps.",
    "wordCount": 3837,
    "readTime": "18 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Chain Quay and the Silver Inspection"
      },
      {
        "id": "sec-32",
        "paragraphIndex": 32,
        "title": "Section II — Prisms Beneath the Harbor Master's Loupe"
      },
      {
        "id": "sec-58",
        "paragraphIndex": 58,
        "title": "Section III — Glasswork, Astrolabes, and the Cloud Dancer's Tariff"
      },
      {
        "id": "sec-79",
        "paragraphIndex": 79,
        "title": "Section IV — Cold Updrafts at the Sea-Wall Stair"
      },
      {
        "id": "sec-99",
        "paragraphIndex": 99,
        "title": "Section V — Dark Cutters Under Hooded Lights"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-mort-k-nad-2-a",
      "art-mort-k-nad-2-b"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 72,
    "slug": "chapter-72",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 72",
    "title": "Chapter 72: Chains Beneath the Crystal Reef",
    "subtitle": "1492 AE • Altair Lower Chain Anchor Stations Above Mile-Drop Mist",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 11,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "December 4, 2026",
    "continentIds": [
      "nadirah"
    ],
    "kingdomIds": [
      "k-nad-2"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-nad-2"
    ],
    "runeIds": [
      "lux-celestia",
      "zephyr-tempest",
      "terra-monolith"
    ],
    "warIds": [
      "war-5th-continental"
    ],
    "frontlineIds": [
      "front-2"
    ],
    "artifactNames": [
      "Hand-Filed Brass Fresnel Collar"
    ],
    "precedingEventIds": [
      "era3-skyfleet-era"
    ],
    "summary": "Working forty-knot suspended cradles across all seven Lower Chain lantern stations above Mile-Drop Mist, Zero tempers grip and visual tracking without flaring aura while catching quiet dock talk of diplomatic mail canisters slipping onto private maintenance hoists.",
    "wordCount": 3981,
    "readTime": "18 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Beneath the Crystal Anchor-Reef"
      },
      {
        "id": "sec-17",
        "paragraphIndex": 17,
        "title": "Section II — Forty-Knot Updrafts and Fresnel Glass"
      },
      {
        "id": "sec-35",
        "paragraphIndex": 35,
        "title": "Section III — Midday Talk on the Rigging Catwalk"
      },
      {
        "id": "sec-62",
        "paragraphIndex": 62,
        "title": "Section IV — Hand-File Fit at Station Four"
      },
      {
        "id": "sec-97",
        "paragraphIndex": 97,
        "title": "Section V — Breathing Above the Silent Clouds"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-mort-k-nad-2-b",
      "art-enh-zero-compass"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 73,
    "slug": "chapter-73",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 73",
    "title": "Chapter 73: Shavings on the Prism Collar",
    "subtitle": "1492 AE • Beacon Relay Station Four Beneath Altair Spire Four",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 12,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "December 4, 2026",
    "continentIds": [
      "nadirah",
      "aethelheim"
    ],
    "kingdomIds": [
      "k-nad-2",
      "k-aeth-2"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-nad-2"
    ],
    "runeIds": [
      "lux-celestia",
      "zephyr-tempest"
    ],
    "warIds": [
      "war-ascension-convergence"
    ],
    "frontlineIds": [
      "front-2"
    ],
    "artifactNames": [
      "Tampered Beacon Relay Mirror Hood"
    ],
    "precedingEventIds": [
      "era3-skyfleet-era"
    ],
    "summary": "Dismantling Beacon Relay Station Four beneath Spire Four, Zero catches silver file shavings and a hairline Serpent's Ring scratch broadcasting a secret sub-harmonic fog ping—and seats his twelfth meridian ring cleanly during dusk lightning discharge.",
    "wordCount": 3426,
    "readTime": "16 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Mist Beneath Spire Four"
      },
      {
        "id": "sec-17",
        "paragraphIndex": 17,
        "title": "Section II — Shavings on the Prism Collar"
      },
      {
        "id": "sec-37",
        "paragraphIndex": 37,
        "title": "Section III — The Quarter-Hour Shadow Ping"
      },
      {
        "id": "sec-55",
        "paragraphIndex": 55,
        "title": "Section IV — Lightning on the Copper Anchor-Mast"
      },
      {
        "id": "sec-74",
        "paragraphIndex": 74,
        "title": "Section V — The Twelfth Meridian Ring"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-mort-k-nad-2-a",
      "art-prim-zero-horizon-seal"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 74,
    "slug": "chapter-74",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 74",
    "title": "Chapter 74: Counterfeit Stones in Diplomatic Ink",
    "subtitle": "1492 AE • Altair Berth Six & Gale Messenger Inspection",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 12,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "December 4, 2026",
    "continentIds": [
      "nadirah",
      "aethelheim"
    ],
    "kingdomIds": [
      "k-nad-2",
      "k-aeth-4",
      "k-aeth-2"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-nad-2"
    ],
    "runeIds": [
      "lux-celestia",
      "umbra-abyss"
    ],
    "warIds": [
      "war-5th-continental",
      "war-ascension-convergence"
    ],
    "frontlineIds": [
      "front-2",
      "front-5"
    ],
    "artifactNames": [
      "Counterfeit Royal Beacon Quartz Stones"
    ],
    "precedingEventIds": [
      "era3-present-1492ae"
    ],
    "summary": "Inspecting scorched ballast coils aboard diplomatic courier *Gale Messenger*, Zero uncovers counterfeit quartz relay stones wired inside sealed Astraveth pouches mimicking royal frequencies and steers incorruptible guild auditor Magister Fenn toward midnight inventory in Chain Gallery Seven.",
    "wordCount": 4011,
    "readTime": "18 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Dawn Signal Over Berth Six"
      },
      {
        "id": "sec-31",
        "paragraphIndex": 31,
        "title": "Section II — Before the Damage Release"
      },
      {
        "id": "sec-58",
        "paragraphIndex": 58,
        "title": "Section III — Signatures Behind the Rack"
      },
      {
        "id": "sec-90",
        "paragraphIndex": 90,
        "title": "Section IV — Stray Interference on the Ledger"
      },
      {
        "id": "sec-128",
        "paragraphIndex": 128,
        "title": "Section V — Dusk Before Chain Gallery Seven"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-prim-zero-horizon-seal",
      "art-mort-k-nad-2-b"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 75,
    "slug": "chapter-75",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 75",
    "title": "Chapter 75: Descent Into Chain Gallery Seven",
    "subtitle": "1492 AE • Altair Lower Anchor Buttresses & Chain Gallery Seven",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 12,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "December 4, 2026",
    "continentIds": [
      "nadirah"
    ],
    "kingdomIds": [
      "k-nad-2",
      "k-nad-6"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-nad-2"
    ],
    "runeIds": [
      "umbra-abyss",
      "lux-celestia"
    ],
    "warIds": [
      "war-5th-continental"
    ],
    "frontlineIds": [
      "front-2"
    ],
    "artifactNames": [
      "Pocket Calibration Fresnel Mirror",
      "Forged Counterweight Lock-Bolt"
    ],
    "precedingEventIds": [
      "era3-present-1492ae"
    ],
    "summary": "Descending frozen granite ribs at ten bells to guard Magister Fenn's solo audit in foggy Chain Gallery Seven, Zero spots two dark-cloaked syndicate killers scaling the crane chains, wedges the hoist latch with an iron bolt, and meets steel at the threshold.",
    "wordCount": 4062,
    "readTime": "19 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Ten Bells Beneath the Ribs"
      },
      {
        "id": "sec-20",
        "paragraphIndex": 20,
        "title": "Section II — Echoes of Chain Gallery Seven"
      },
      {
        "id": "sec-40",
        "paragraphIndex": 40,
        "title": "Section III — Wax, Copper, and Stubborn Ink"
      },
      {
        "id": "sec-71",
        "paragraphIndex": 71,
        "title": "Section IV — Shadows on the Wet Crane-Chain"
      },
      {
        "id": "sec-102",
        "paragraphIndex": 102,
        "title": "Section V — Iron Bolt at the Threshold"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-mort-bram-dagger",
      "art-mort-k-nad-2-a"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 76,
    "slug": "chapter-76",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 76",
    "title": "Chapter 76: Steel in the Chain-Gallery Mist",
    "subtitle": "1492 AE • Fog-Bound Chain Gallery Seven Manifest Booth",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 13,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "December 4, 2026",
    "continentIds": [
      "nadirah"
    ],
    "kingdomIds": [
      "k-nad-2",
      "k-nad-6"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-nad-2"
    ],
    "runeIds": [
      "lux-celestia",
      "terra-monolith",
      "zephyr-tempest"
    ],
    "warIds": [
      "war-5th-continental"
    ],
    "frontlineIds": [
      "front-2"
    ],
    "artifactNames": [
      "Old Bram's Brass-Shod Walking Dagger",
      "Pocket Fresnel Glare Mirror"
    ],
    "precedingEventIds": [
      "era3-present-1492ae"
    ],
    "summary": "Disarming two Level 16–17 syndicate blades in blind Chain Gallery mist through pocket-mirror glare, ankle-chain hooks, and hoist counterweight momentum, Zero leaves both ambushers bound alive for Magister Fenn and unlocks his thirteenth meridian ring (`Level 13 Trained Mortal`).",
    "wordCount": 3826,
    "readTime": "18 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Crescent Steel on Wet Iron"
      },
      {
        "id": "sec-33",
        "paragraphIndex": 33,
        "title": "Section II — Refracted Lux-Sol"
      },
      {
        "id": "sec-56",
        "paragraphIndex": 56,
        "title": "Section III — Bronze Counterweights and Anchor Chains"
      },
      {
        "id": "sec-87",
        "paragraphIndex": 87,
        "title": "Section IV — The Flare Whistle and the Manifest Crate"
      },
      {
        "id": "sec-112",
        "paragraphIndex": 112,
        "title": "Section V — The Thirteenth Ring"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-mort-bram-dagger",
      "art-mort-k-nad-2-b"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 77,
    "slug": "chapter-77",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 77",
    "title": "Chapter 77: Sweep of the Palace Sabres",
    "subtitle": "1492 AE • Lower Chain Quay Drain-Shafts & Beacon Cradle Two (Altair)",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 13,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "December 5, 2026",
    "continentIds": [
      "nadirah",
      "aethelheim"
    ],
    "kingdomIds": [
      "k-nad-2",
      "k-aeth-2"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-nad-2"
    ],
    "runeIds": [
      "zephyr-tempest",
      "lux-celestia"
    ],
    "warIds": [
      "war-5th-continental",
      "war-ascension-convergence"
    ],
    "frontlineIds": [
      "front-2"
    ],
    "artifactNames": [
      "Altair Master Lamp Calibrator Stamp"
    ],
    "precedingEventIds": [
      "era3-skyfleet-era"
    ],
    "summary": "Slipping quietly down soot drain-shafts before Captain Varnell's thirty Palace Sabres cordon Chain Gallery Seven, Zero blends back into daytime boiler crews, sees Magister Fenn promoted over royal audits, and spots fleeing dark corsair cutters turning northwest toward Strato-Haven.",
    "wordCount": 3264,
    "readTime": "15 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Below the Iron Grate Before First Whistle"
      },
      {
        "id": "sec-13",
        "paragraphIndex": 13,
        "title": "Section II — Sabres at the Royal Chain Gate"
      },
      {
        "id": "sec-29",
        "paragraphIndex": 29,
        "title": "Section III — Midday Rumors in the Chandlery"
      },
      {
        "id": "sec-48",
        "paragraphIndex": 48,
        "title": "Section IV — Beacon Cradle Two and Coastal Sightlines"
      },
      {
        "id": "sec-65",
        "paragraphIndex": 65,
        "title": "Section V — Ledger of an Unnoticed Departure"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-mort-k-nad-2-a",
      "art-mort-k-nad-2-b"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 78,
    "slug": "chapter-78",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 78",
    "title": "Chapter 78: Broken Chains on the Western Reefs",
    "subtitle": "1492 AE • Altair Harbor Chandlery -> West Quay Aboard Cloud-Runner",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 13,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "December 5, 2026",
    "continentIds": [
      "nadirah"
    ],
    "kingdomIds": [
      "k-nad-2",
      "k-nad-3",
      "k-nad-6"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-nad-2",
      "ldr-nad-3"
    ],
    "runeIds": [
      "zephyr-tempest",
      "lux-celestia"
    ],
    "warIds": [
      "war-5th-continental"
    ],
    "frontlineIds": [
      "front-2"
    ],
    "artifactNames": [
      "Anonymous Beacon Four Salt-Paper Schematic"
    ],
    "precedingEventIds": [
      "era3-skyfleet-era"
    ],
    "summary": "Leaving Harbor Master Corin an anonymous salt-paper note sealing the Beacon Four frequency notch permanently, Zero learns smugglers fled Altair for Stormhaven's outer caves and sails northwest toward Strato-Haven aboard grain-schooner Cloud-Runner.",
    "wordCount": 5196,
    "readTime": "24 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Salted Porridge at Lower Chain Quay"
      },
      {
        "id": "sec-32",
        "paragraphIndex": 32,
        "title": "Section II — Reef Whispers in the Dockside Chandlery"
      },
      {
        "id": "sec-61",
        "paragraphIndex": 61,
        "title": "Section III — A Note on Blank Salt-Paper"
      },
      {
        "id": "sec-87",
        "paragraphIndex": 87,
        "title": "Section IV — Passage Aboard the *Cloud-Runner*"
      },
      {
        "id": "sec-109",
        "paragraphIndex": 109,
        "title": "Section V — Sunset Off the Western Reefs"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-mort-zero-field-satchel",
      "art-enh-zero-compass"
    ],
    "meetsExpanded5kStandard": true
  },
  {
    "id": 79,
    "slug": "chapter-79",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 79",
    "title": "Chapter 79: Triangle Arrays Over White Foam",
    "subtitle": "1492 AE • Cloud-Runner Trade Current Crossing Azure Great Basin",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 13,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "December 5, 2026",
    "continentIds": [
      "nadirah",
      "solaria"
    ],
    "kingdomIds": [
      "k-nad-2",
      "k-nad-3",
      "k-nad-1",
      "k-sol-4"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-nad-1",
      "ldr-nad-3"
    ],
    "runeIds": [
      "zephyr-tempest",
      "lux-celestia",
      "terra-monolith"
    ],
    "warIds": [
      "war-5th-continental"
    ],
    "frontlineIds": [
      "front-2",
      "front-1"
    ],
    "artifactNames": [
      "Soft-Iron Compass Neutralizing Balls",
      "Triangle Array Field-Book Diagrams"
    ],
    "precedingEventIds": [
      "era3-skyfleet-era"
    ],
    "summary": "Balancing rattling compass needles aboard *Cloud-Runner* across storm swells, Zero works out by candlelight how three stripped Astral Prism cores arranged in triangle formation amplify surge collapse—and hears of Zarathune war tariffs tightening Aero-Nadir patrols.",
    "wordCount": 5613,
    "readTime": "25 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Reef-Sails Through White Foam"
      },
      {
        "id": "sec-31",
        "paragraphIndex": 31,
        "title": "Section II — Soft Iron Beside the Wheel"
      },
      {
        "id": "sec-70",
        "paragraphIndex": 70,
        "title": "Section III — Triangle Arrays by Candlelight"
      },
      {
        "id": "sec-116",
        "paragraphIndex": 116,
        "title": "Section IV — Salt Pork, Brass Cartridges, and Empty Lanes"
      },
      {
        "id": "sec-149",
        "paragraphIndex": 149,
        "title": "Section V — Beacons Through the Basalt Mist"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-enh-zero-compass",
      "art-mort-zero-field-satchel"
    ],
    "meetsExpanded5kStandard": true
  },
  {
    "id": 80,
    "slug": "chapter-80",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 80",
    "title": "Chapter 80: Bronze Keel on the Slipway",
    "subtitle": "1492 AE • Strato-Haven Pier Eight & Timber Cradle Two",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 13,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "December 5, 2026",
    "continentIds": [
      "nadirah"
    ],
    "kingdomIds": [
      "k-nad-3",
      "k-nad-7"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-nad-3",
      "ldr-nad-7"
    ],
    "runeIds": [
      "zephyr-tempest",
      "lux-celestia"
    ],
    "warIds": [
      "war-5th-continental"
    ],
    "frontlineIds": [
      "front-2"
    ],
    "artifactNames": [
      "Gale-Marrow Bronze Sheathed Keel",
      "Strato-Haven Bullion Convoy Charter"
    ],
    "precedingEventIds": [
      "era3-skyfleet-era"
    ],
    "summary": "Rejoining Captain Tessa Vance-Rye, Brak, and stronger young Pip beside Gale-Marrow's fresh bronze keel at Timber Cradle Two, Zero inspects repaired thrust coils with Quartermaster Brigg as Commodore Evander Skyguard charters the barge into a stormy Stormhaven convoy.",
    "wordCount": 5421,
    "readTime": "25 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Dawn Anchor at Pier Eight"
      },
      {
        "id": "sec-18",
        "paragraphIndex": 18,
        "title": "Section II — The Bronze-Sheathed Keel"
      },
      {
        "id": "sec-45",
        "paragraphIndex": 45,
        "title": "Section III — Convoy Briefs and the Flank Wing"
      },
      {
        "id": "sec-79",
        "paragraphIndex": 79,
        "title": "Section IV — Thrust Coils with Quartermaster Brigg"
      },
      {
        "id": "sec-118",
        "paragraphIndex": 118,
        "title": "Section V — Sunset Bells and Cloud-Crest Dispatches"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-mort-k-nad-3-a",
      "art-mort-k-nad-3-b"
    ],
    "meetsExpanded5kStandard": true
  },
  {
    "id": 81,
    "slug": "chapter-81",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 81",
    "title": "Chapter 81: Copper Shunts on the Bronze Keel",
    "subtitle": "1492 AE • Strato-Haven Wet Berths & Pier Eight Catwalks",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 13,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "December 5, 2026",
    "continentIds": [
      "nadirah"
    ],
    "kingdomIds": [
      "k-nad-3",
      "k-nad-7",
      "k-nad-6"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-nad-3",
      "ldr-nad-7"
    ],
    "runeIds": [
      "zephyr-tempest",
      "lux-celestia"
    ],
    "warIds": [
      "war-5th-continental"
    ],
    "frontlineIds": [
      "front-2"
    ],
    "artifactNames": [
      "Starboard Ballast Copper Bypass Shunts"
    ],
    "precedingEventIds": [
      "era3-vane-engine"
    ],
    "summary": "Fitting discreet copper bypass shunts onto Gale-Marrow's starboard ballast manifold on Strato-Haven's wet berths, Zero drills Brak and Pip through emergency cutoff valves while Commander Caelus Stratos's patrol cutters tighten sweeps toward Corsair Eyrie.",
    "wordCount": 3973,
    "readTime": "18 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Morning Tide on the Wet Berths"
      },
      {
        "id": "sec-28",
        "paragraphIndex": 28,
        "title": "Section II — Auxiliary Bypass Shunts on the Starboard Ballast"
      },
      {
        "id": "sec-51",
        "paragraphIndex": 51,
        "title": "Section III — Pier Eight Drills: Valves, Pins, and Gusts"
      },
      {
        "id": "sec-80",
        "paragraphIndex": 80,
        "title": "Section IV — The Copper Bollard Brief"
      },
      {
        "id": "sec-109",
        "paragraphIndex": 109,
        "title": "Section V — Rain-Slick Iron Above Corsair Eyrie"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-mort-k-nad-3-a",
      "art-mort-k-nad-7-a"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 82,
    "slug": "chapter-82",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 82",
    "title": "Chapter 82: Shakedown Off Reef Three",
    "subtitle": "1492 AE • Azure Great Basin Boundary & Reef Three Channels",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 13,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "December 5, 2026",
    "continentIds": [
      "nadirah"
    ],
    "kingdomIds": [
      "k-nad-3",
      "k-nad-7",
      "k-nad-6"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-nad-7",
      "ldr-nad-6"
    ],
    "runeIds": [
      "zephyr-tempest",
      "lux-celestia"
    ],
    "warIds": [
      "war-5th-continental"
    ],
    "frontlineIds": [
      "front-2"
    ],
    "artifactNames": [
      "Starboard Bypass Shunt Manifold"
    ],
    "precedingEventIds": [
      "era3-skyfleet-era"
    ],
    "summary": "Testing *Gale-Marrow*'s copper bypass shunts during pre-dawn dive-and-climb pressure runs out to mist-wrapped Reef Three, Zero catches optical shimmer through fog banks revealing two dark corsair scout cutters pacing merchant hull speeds outside patrol range.",
    "wordCount": 4082,
    "readTime": "19 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Pre-Dawn Slip from the Wet Berths"
      },
      {
        "id": "sec-22",
        "paragraphIndex": 22,
        "title": "Section II — Dive-Pressure and Copper Shunts"
      },
      {
        "id": "sec-49",
        "paragraphIndex": 49,
        "title": "Section III — Mist-Wrapped Reef Three and the Scarred Beacon"
      },
      {
        "id": "sec-71",
        "paragraphIndex": 71,
        "title": "Section IV — Optical Shimmer Toward Corsair Eyrie"
      },
      {
        "id": "sec-95",
        "paragraphIndex": 95,
        "title": "Section V — Double Watch-Bells and Grapple Axes"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-mort-k-nad-3-a",
      "art-enh-zero-compass"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 83,
    "slug": "chapter-83",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 83",
    "title": "Chapter 83: Skirmish in the Lee of Mist Reef",
    "subtitle": "1492 AE • Mist Reef Basalt Chimneys (Strato-Haven Border)",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 14,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "December 5, 2026",
    "continentIds": [
      "nadirah"
    ],
    "kingdomIds": [
      "k-nad-3",
      "k-nad-6"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-nad-6",
      "ldr-nad-3"
    ],
    "runeIds": [
      "zephyr-tempest",
      "terra-monolith"
    ],
    "warIds": [
      "war-5th-continental"
    ],
    "frontlineIds": [
      "front-2"
    ],
    "artifactNames": [
      "Iron Scatter-Shot Swivel",
      "Old Bram's Brass-Shod Walking Dagger"
    ],
    "precedingEventIds": [
      "era3-skyfleet-era"
    ],
    "summary": "Ambush by three agile corsair outrigger skiffs off Mist Reef! Dropping a 60-lb pulley block, clearing boarders off the port rail, and snapping a pursuing bowsprit across a basalt chimney via shunt drop, Zero seals his fourteenth meridian ring (`Level 14 Trained Mortal`).",
    "wordCount": 3552,
    "readTime": "16 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Blind Updrafts Off Mist Reef"
      },
      {
        "id": "sec-23",
        "paragraphIndex": 23,
        "title": "Section II — Hard Into Wind Shear"
      },
      {
        "id": "sec-46",
        "paragraphIndex": 46,
        "title": "Section III — Claws on the Port Rail"
      },
      {
        "id": "sec-79",
        "paragraphIndex": 79,
        "title": "Section IV — Bleed and Chimney"
      },
      {
        "id": "sec-116",
        "paragraphIndex": 116,
        "title": "Section V — Midnight Rain and the Fourteenth Ring"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-mort-bram-dagger",
      "art-mort-k-nad-6-a"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 84,
    "slug": "chapter-84",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 84",
    "title": "Chapter 84: Clamps From a Broken Pinnace",
    "subtitle": "1492 AE • Strato-Haven Inspection Shed Two & Wet Berth Three",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 14,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "December 5, 2026",
    "continentIds": [
      "nadirah",
      "aethelheim"
    ],
    "kingdomIds": [
      "k-nad-3",
      "k-nad-6",
      "k-nad-5",
      "k-aeth-2"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-nad-6",
      "ldr-nad-3"
    ],
    "runeIds": [
      "zephyr-tempest",
      "umbra-abyss"
    ],
    "warIds": [
      "war-5th-continental",
      "war-ascension-convergence"
    ],
    "frontlineIds": [
      "front-2"
    ],
    "artifactNames": [
      "Severed Bronze Corsair Grapple-Shackle",
      "Faraday Bronze Continuity Sketches"
    ],
    "precedingEventIds": [
      "era3-present-1492ae"
    ],
    "summary": "Tracing Spur Nine foundry marks and double-arc Serpent's Ring scratches on severed corsair clamps inside Inspection Shed Two, Zero and Sergeant Bramm expose rogue Captain Vargo splitting from Captain Vivienne Du Pont's main corsair command.",
    "wordCount": 4041,
    "readTime": "18 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Dawn Tow Past the Breakwater Booms"
      },
      {
        "id": "sec-24",
        "paragraphIndex": 24,
        "title": "Section II — Beneath the Forge-Lamps of Inspection Shed Two"
      },
      {
        "id": "sec-50",
        "paragraphIndex": 50,
        "title": "Section III — Lot Stamps and Double-Arc Scratches"
      },
      {
        "id": "sec-77",
        "paragraphIndex": 77,
        "title": "Section IV — The Corsair Split: Vivienne Du Pont and Captain Vargo"
      },
      {
        "id": "sec-98",
        "paragraphIndex": 98,
        "title": "Section V — Afternoon Quiet and Structural Shield Schematics"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-mort-k-nad-6-a",
      "art-prim-zero-horizon-seal"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 85,
    "slug": "chapter-85",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 85",
    "title": "Chapter 85: Twin Dampers on the Spine",
    "subtitle": "1492 AE • Strato-Haven Pier Six Foundry Lathe & Gale-Marrow Spine",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 14,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "December 5, 2026",
    "continentIds": [
      "nadirah"
    ],
    "kingdomIds": [
      "k-nad-3",
      "k-nad-4"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-nad-3"
    ],
    "runeIds": [
      "zephyr-tempest",
      "lux-celestia",
      "terra-monolith"
    ],
    "warIds": [
      "war-5th-continental"
    ],
    "frontlineIds": [
      "front-2"
    ],
    "artifactNames": [
      "Fore & Aft Dual-Phase Grounding Dampers"
    ],
    "precedingEventIds": [
      "era3-vane-engine"
    ],
    "summary": "Turning copper ribbon coils, mica dielectric leaves, and ceramic sleeves on Quartermaster Brigg's Pier Six lathe, Zero builds two dual-phase grounding dampers and bolts them fore and aft along *Gale-Marrow*'s spine to bleed gravity-pulse interference overboard.",
    "wordCount": 3770,
    "readTime": "17 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Spiral Iron Down to Pier Six"
      },
      {
        "id": "sec-27",
        "paragraphIndex": 27,
        "title": "Section II — The Lathe, the Anvil, and Dual-Phase Copper"
      },
      {
        "id": "sec-53",
        "paragraphIndex": 53,
        "title": "Section III — Induction Pulses on the Test Bench"
      },
      {
        "id": "sec-88",
        "paragraphIndex": 88,
        "title": "Section IV — Fore and Aft Along the Bronzed Spine"
      },
      {
        "id": "sec-119",
        "paragraphIndex": 119,
        "title": "Section V — Dusk on the Wet Bollards: Level 14 Hands"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-mort-k-nad-3-b",
      "art-enh-zero-compass"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 86,
    "slug": "chapter-86",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 86",
    "title": "Chapter 86: Under the Watch of Stratos",
    "subtitle": "1492 AE • Strato-Haven High Bullion Quay Staging Buoys",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 14,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "December 5, 2026",
    "continentIds": [
      "nadirah",
      "solaria"
    ],
    "kingdomIds": [
      "k-nad-3",
      "k-nad-7",
      "k-nad-1",
      "k-sol-4"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-nad-7",
      "ldr-nad-3",
      "ldr-nad-1"
    ],
    "runeIds": [
      "zephyr-tempest",
      "lux-celestia"
    ],
    "warIds": [
      "war-5th-continental"
    ],
    "frontlineIds": [
      "front-2",
      "front-1"
    ],
    "artifactNames": [
      "Chamfered Iron Ballast-Dump Pins",
      "Kiln-Steamed Ash Splinting Spars"
    ],
    "precedingEventIds": [
      "era3-skyfleet-era"
    ],
    "summary": "Keeping low in grease overalls on Gale-Marrow's foredeck as Commander Caelus Stratos confers with Commodore Evander Skyguard, Zero confirms patrol frigates must peel north mid-channel due to Aero-Nadir recalls—prepping spars and ballast pins for an unescorted ambush.",
    "wordCount": 4052,
    "readTime": "19 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Amber Lamps on the High Bullion Quay"
      },
      {
        "id": "sec-15",
        "paragraphIndex": 15,
        "title": "Section II — Canvas Overalls and Fourteen Silent Rings"
      },
      {
        "id": "sec-35",
        "paragraphIndex": 35,
        "title": "Section III — The Recall Toward Aero-Nadir"
      },
      {
        "id": "sec-61",
        "paragraphIndex": 61,
        "title": "Section IV — The Blind Gap Below Stormhaven's Trough"
      },
      {
        "id": "sec-86",
        "paragraphIndex": 86,
        "title": "Section V — Midday Muster: Provisions, Ballast Pins, and Timber Spars"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-mort-k-nad-7-a",
      "art-mort-k-nad-3-a"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 87,
    "slug": "chapter-87",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 87",
    "title": "Chapter 87: The Splinter Banner of Black Gale",
    "subtitle": "1492 AE • Exchange Tavern & Strato-Haven Bullion Wharf",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 14,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "December 5, 2026",
    "continentIds": [
      "nadirah"
    ],
    "kingdomIds": [
      "k-nad-3",
      "k-nad-6"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-nad-6",
      "ldr-nad-3"
    ],
    "runeIds": [
      "zephyr-tempest",
      "umbra-abyss"
    ],
    "warIds": [
      "war-5th-continental"
    ],
    "frontlineIds": [
      "front-2"
    ],
    "artifactNames": [
      "Captured Corsair Dispatch Ledger"
    ],
    "precedingEventIds": [
      "era3-present-1492ae"
    ],
    "summary": "Learning from Exchange Tavern intelligence that Captain Vivienne Du Pont banned her corsair captains from touching Astral Prism cores, Zero maps rebel Captain Vargo's motive to ambush bullion barges Iron Crown and Sea-Vane inside Stormhaven's southern squall trough.",
    "wordCount": 3988,
    "readTime": "18 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Rain-Wet Lanterns Over the Exchange Tavern"
      },
      {
        "id": "sec-20",
        "paragraphIndex": 20,
        "title": "Section II — The Splinter Banner of Black Gale"
      },
      {
        "id": "sec-42",
        "paragraphIndex": 42,
        "title": "Section III — Mutton, Barley Broth, and the Calculus of Greed"
      },
      {
        "id": "sec-71",
        "paragraphIndex": 71,
        "title": "Section IV — Iron Crown and Sea-Vane Under Ninth-Bell Rain"
      },
      {
        "id": "sec-97",
        "paragraphIndex": 97,
        "title": "Section V — Twin Dampers and Falling Barometer"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-mort-k-nad-6-a",
      "art-mort-k-nad-3-a"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 88,
    "slug": "chapter-88",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 88",
    "title": "Chapter 88: Hail Over the Azure Great Basin",
    "subtitle": "1492 AE • Strato-Haven Bullion Berths Under Polar Squall",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 14,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "December 5, 2026",
    "continentIds": [
      "nadirah",
      "solaria"
    ],
    "kingdomIds": [
      "k-nad-3",
      "k-nad-2",
      "k-sol-4"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-nad-3"
    ],
    "runeIds": [
      "cryo-frostfang",
      "zephyr-tempest"
    ],
    "warIds": [
      "war-5th-continental"
    ],
    "frontlineIds": [
      "front-2"
    ],
    "artifactNames": [
      "Emergency Cold-Rigging Tackle Kit"
    ],
    "precedingEventIds": [
      "era3-skyfleet-era"
    ],
    "summary": "Forty-knot polar hail hammers Strato-Haven while final Altair bullion coffers and Veritas medical crates swing aboard. Catching a snapped crane hawser cleanly round a bollard before cargo smashes *Sea-Vane*, Zero drills Brak and Pip as double crimson departure flags rise.",
    "wordCount": 4070,
    "readTime": "19 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Pewter Dawn Over the Azure Great Basin"
      },
      {
        "id": "sec-24",
        "paragraphIndex": 24,
        "title": "Section II — Bullion Iron and Veritas Glass on Slick Quay Planks"
      },
      {
        "id": "sec-47",
        "paragraphIndex": 47,
        "title": "Section III — Cold-Rigging Drills Under Driving Ice"
      },
      {
        "id": "sec-79",
        "paragraphIndex": 79,
        "title": "Section IV — The Snapped Sprit on Berth Three"
      },
      {
        "id": "sec-114",
        "paragraphIndex": 114,
        "title": "Section V — Double Crimson Pennants Before the Tide"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-mort-k-nad-3-b",
      "art-mort-k-nad-2-a"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 89,
    "slug": "chapter-89",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 89",
    "title": "Chapter 89: The Fifteenth Ring in Freezing Wind",
    "subtitle": "1492 AE • Gale-Marrow Iced Lightning Mast (Midnight Muster)",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 15,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "December 5, 2026",
    "continentIds": [
      "nadirah"
    ],
    "kingdomIds": [
      "k-nad-3"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-nad-3"
    ],
    "runeIds": [
      "cryo-frostfang",
      "zephyr-tempest",
      "lux-celestia"
    ],
    "warIds": [
      "war-5th-continental"
    ],
    "frontlineIds": [
      "front-2"
    ],
    "artifactNames": [
      "Iced Storm-Stay Swivel Pin",
      "Old Bram's Brass-Shod Walking Dagger"
    ],
    "precedingEventIds": [
      "era3-skyfleet-era"
    ],
    "summary": "Climbing *Gale-Marrow*'s ice-glazed thirty-foot mast in fifty-knot cyclone sleet to free a seized storm-stay swivel pin by palm friction and pommel blow, Zero absorbs a grounded lightning pulse straight into his fifteenth meridian ring (`Level 15 Trained Mortal`).",
    "wordCount": 3665,
    "readTime": "17 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Fifty Knots Across the Outer Moorings"
      },
      {
        "id": "sec-21",
        "paragraphIndex": 21,
        "title": "Section II — The Frozen Pin Thirty Feet Aloft"
      },
      {
        "id": "sec-45",
        "paragraphIndex": 45,
        "title": "Section III — Bare Palms, Kinetic Warmth, and Bram's Pommel"
      },
      {
        "id": "sec-82",
        "paragraphIndex": 82,
        "title": "Section IV — Grounded Lightning and the Fifteenth Ring"
      },
      {
        "id": "sec-112",
        "paragraphIndex": 112,
        "title": "Section V — Midnight Muster Beneath Hail"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-mort-bram-dagger",
      "art-mort-k-nad-3-a"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 90,
    "slug": "chapter-90",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 90",
    "title": "Chapter 90: Three Barges in the Gale",
    "subtitle": "1492 AE • Azure Great Basin -> Buoy Six -> Stormhaven Wind-Lanes",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 15,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "December 5, 2026",
    "continentIds": [
      "nadirah"
    ],
    "kingdomIds": [
      "k-nad-3",
      "k-nad-7",
      "k-nad-6"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-nad-3",
      "ldr-nad-7",
      "ldr-nad-6"
    ],
    "runeIds": [
      "zephyr-tempest",
      "lux-celestia"
    ],
    "warIds": [
      "war-5th-continental"
    ],
    "frontlineIds": [
      "front-2"
    ],
    "artifactNames": [
      "Twin Spine Grounding Dampers",
      "Iron Scatter-Shot Swivel"
    ],
    "precedingEventIds": [
      "era3-skyfleet-era"
    ],
    "summary": "Sailing out behind *Iron Crown* and *Sea-Vane* into howling silver-gray cyclone clouds, *Gale-Marrow* watches Cloud-Crest patrol cutters peel north at Buoy Six while blinded light-buoys flicker dead—announcing three dark *Black Gale* corsair warships emerging straight ahead.",
    "wordCount": 3638,
    "readTime": "17 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Pre-Dawn Muster at the Outer Gate Chains"
      },
      {
        "id": "sec-23",
        "paragraphIndex": 23,
        "title": "Section II — Into the Silver-Gray Cyclones"
      },
      {
        "id": "sec-45",
        "paragraphIndex": 45,
        "title": "Section III — Signal Flags at Wind-Marker Buoy Six"
      },
      {
        "id": "sec-69",
        "paragraphIndex": 69,
        "title": "Section IV — Blinded Beacons in the Squall Trough"
      },
      {
        "id": "sec-99",
        "paragraphIndex": 99,
        "title": "Section V — Noon Twilight and the Black Gale"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-mort-k-nad-3-a",
      "art-mort-k-nad-7-a"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 91,
    "slug": "chapter-91",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 91",
    "title": "Chapter 91: The Triangle Trap Closes",
    "subtitle": "1492 AE • Stormhaven Wind-Lanes Southern Squall Trough",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 15,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "December 5, 2026",
    "continentIds": [
      "nadirah",
      "aethelheim"
    ],
    "kingdomIds": [
      "k-nad-3",
      "k-nad-6",
      "k-aeth-2"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-nad-6",
      "ldr-nad-3"
    ],
    "runeIds": [
      "zephyr-tempest",
      "umbra-abyss",
      "lux-celestia"
    ],
    "warIds": [
      "war-5th-continental",
      "war-ascension-convergence"
    ],
    "frontlineIds": [
      "front-2"
    ],
    "artifactNames": [
      "Drifting Anti-Grav Capacitor Buoys",
      "Pier Six Dual-Phase Grounding Dampers"
    ],
    "precedingEventIds": [
      "era3-skyfleet-era"
    ],
    "summary": "Igniting overloaded Astral Prism capacitor beacons off drifting iron buoys, *Black Gale*, *Grey Kite*, and *Iron Petrel* throw *Iron Crown* and *Sea-Vane* out of trim toward razor reefs—while Zero's Pier Six dampers shield *Gale-Marrow* cleanly to mount a rescue pass.",
    "wordCount": 3573,
    "readTime": "16 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — The Corsair Fan and Twin Ignition Flares"
      },
      {
        "id": "sec-25",
        "paragraphIndex": 25,
        "title": "Section II — Vane Coils Screaming Out of Phase"
      },
      {
        "id": "sec-50",
        "paragraphIndex": 50,
        "title": "Section III — Plum-Warm Dampers and Bronze Spine Cables"
      },
      {
        "id": "sec-82",
        "paragraphIndex": 82,
        "title": "Section IV — Threading the Razor Stone Chimney"
      },
      {
        "id": "sec-114",
        "paragraphIndex": 114,
        "title": "Section V — Closing Pincer Lanterns and the Stern Tow-Hawser"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-prim-zero-horizon-seal",
      "art-mort-k-nad-3-a"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 92,
    "slug": "chapter-92",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 92",
    "title": "Chapter 92: Hawsers Over Basalt Teeth",
    "subtitle": "1492 AE • Stormhaven Wind-Lanes Near Razor Reef Spire",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 15,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "December 5, 2026",
    "continentIds": [
      "nadirah",
      "solaria"
    ],
    "kingdomIds": [
      "k-nad-3",
      "k-nad-6",
      "k-sol-4"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-nad-3"
    ],
    "runeIds": [
      "zephyr-tempest",
      "terra-monolith"
    ],
    "warIds": [
      "war-5th-continental"
    ],
    "frontlineIds": [
      "front-2"
    ],
    "artifactNames": [
      "Weighted Brass Line-Thrower & Tow-Hawser",
      "Emergency Iron Ballast Pins"
    ],
    "precedingEventIds": [
      "era3-skyfleet-era"
    ],
    "summary": "Vaulting across whipping wet tow-lines onto thirty-two-degree listing medical barge *Sea-Vane* beneath enemy swivel-shot, Zero drops two port lead ballast pins and hauls the crippled hull ten breathless yards clear of Razor Reef Spire before sheltering in Cloud-Trough Eddy.",
    "wordCount": 3731,
    "readTime": "17 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Eighty Yards from Razor Reef Spire"
      },
      {
        "id": "sec-26",
        "paragraphIndex": 26,
        "title": "Section II — Brass Line-Thrower Under Swivel-Shot"
      },
      {
        "id": "sec-59",
        "paragraphIndex": 59,
        "title": "Section III — Walking the Whipping Hemp"
      },
      {
        "id": "sec-89",
        "paragraphIndex": 89,
        "title": "Section IV — Eighteen Degrees and Ten Breathless Yards"
      },
      {
        "id": "sec-130",
        "paragraphIndex": 130,
        "title": "Section V — Into the Cloud-Trough Eddy"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-mort-k-nad-3-b",
      "art-mort-k-nad-3-a"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 93,
    "slug": "chapter-93",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 93",
    "title": "Chapter 93: Night Watch in the Cloud Eddy",
    "subtitle": "1492 AE • Stormhaven Two-Mile Cloud-Trough Eddy",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 16,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "December 5, 2026",
    "continentIds": [
      "nadirah"
    ],
    "kingdomIds": [
      "k-nad-3",
      "k-nad-6"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-nad-3"
    ],
    "runeIds": [
      "zephyr-tempest",
      "lux-celestia"
    ],
    "warIds": [
      "war-5th-continental"
    ],
    "frontlineIds": [
      "front-2"
    ],
    "artifactNames": [
      "Replacement Copper Damper Bridge-Straps",
      "Spliced Telegraph Light Line"
    ],
    "precedingEventIds": [
      "era3-vane-engine"
    ],
    "summary": "Replacing scorched mica strips and copper bridge-straps inside *Gale-Marrow*'s spine dampers under storm eddy lash, Zero climbs forty feet up the stern signal-spar to splice a sheared telegraph cable and anchors his sixteenth meridian ring (`Level 16 Trained Mortal`).",
    "wordCount": 3485,
    "readTime": "16 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Triangular Mooring in the Eddy Walls"
      },
      {
        "id": "sec-20",
        "paragraphIndex": 20,
        "title": "Section II — Mica Scoring and Bridge-Straps Below Decks"
      },
      {
        "id": "sec-41",
        "paragraphIndex": 41,
        "title": "Section III — Forty Feet Up the Signal-Spar"
      },
      {
        "id": "sec-65",
        "paragraphIndex": 65,
        "title": "Section IV — Violet Branch Lightning and the Sixteenth Ring"
      },
      {
        "id": "sec-91",
        "paragraphIndex": 91,
        "title": "Section V — Quiet Descent and Red Hull Lanterns"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-mort-k-nad-3-a",
      "art-enh-zero-compass"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 94,
    "slug": "chapter-94",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 94",
    "title": "Chapter 94: Dawn Ram on Iron Crown",
    "subtitle": "1492 AE • Eastern Eddy Lip -> Stormhaven Battle Channel",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 16,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "December 5, 2026",
    "continentIds": [
      "nadirah"
    ],
    "kingdomIds": [
      "k-nad-3",
      "k-nad-6"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-nad-3",
      "ldr-nad-6"
    ],
    "runeIds": [
      "zephyr-tempest",
      "ignis-prime",
      "umbra-abyss"
    ],
    "warIds": [
      "war-5th-continental"
    ],
    "frontlineIds": [
      "front-2"
    ],
    "artifactNames": [
      "Forged Iron Marlinspikes & Linen Grip Wraps"
    ],
    "precedingEventIds": [
      "era3-skyfleet-era"
    ],
    "summary": "At sulfur-gray dawn, Captain Vargo's *Black Gale* rams *Iron Crown* behind an amplified prow anti-grav pulse while *Iron Petrel* sinks five grappling claws into *Gale-Marrow*'s gunwale—sending eight armed corsair boarders rushing across wet oak toward Zero's waist watch.",
    "wordCount": 3782,
    "readTime": "17 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Dawn Tears the Eddy Lip"
      },
      {
        "id": "sec-23",
        "paragraphIndex": 23,
        "title": "Section II — Orin Torvald's Swivel Guns"
      },
      {
        "id": "sec-48",
        "paragraphIndex": 48,
        "title": "Section III — Impact and the Prow Pulse"
      },
      {
        "id": "sec-77",
        "paragraphIndex": 77,
        "title": "Section IV — The Sloop Turns Port and the Sash"
      },
      {
        "id": "sec-99",
        "paragraphIndex": 99,
        "title": "Section V — One Spoke Down and Eight on the Rail"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-mort-bram-dagger",
      "art-mort-k-nad-6-a"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 95,
    "slug": "chapter-95",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 95",
    "title": "Chapter 95: Steel on Wet Oak",
    "subtitle": "1492 AE • Port Waist Deck of Gale-Marrow (Stormhaven Channel)",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 16,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "December 5, 2026",
    "continentIds": [
      "nadirah"
    ],
    "kingdomIds": [
      "k-nad-3",
      "k-nad-6"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-nad-3"
    ],
    "runeIds": [
      "zephyr-tempest",
      "ignis-prime",
      "terra-monolith"
    ],
    "warIds": [
      "war-5th-continental"
    ],
    "frontlineIds": [
      "front-2"
    ],
    "artifactNames": [
      "Double-Barrel Deck Carbine",
      "Old Bram's Brass-Shod Walking Dagger"
    ],
    "precedingEventIds": [
      "era3-skyfleet-era"
    ],
    "summary": "Holding the wet port waist beside Tessa and Brak, Zero drops armed raiders through rolling deck leverage, deflects First Mate Rurik's Ignis-primed trench hatchet into a taut backstay, and frees *Gale-Marrow* just as a violet flare reveals an overloaded main core on *Black Gale*.",
    "wordCount": 3680,
    "readTime": "17 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Iron Hooks on the Listing Waist"
      },
      {
        "id": "sec-21",
        "paragraphIndex": 21,
        "title": "Section II — Poise Without Axiom"
      },
      {
        "id": "sec-39",
        "paragraphIndex": 39,
        "title": "Section III — Wrists Over the Belaying Rail"
      },
      {
        "id": "sec-68",
        "paragraphIndex": 68,
        "title": "Section IV — The Ignis Hatchet and the Backstay"
      },
      {
        "id": "sec-97",
        "paragraphIndex": 97,
        "title": "Section V — The Violet Flare Across the Channel"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-mort-bram-dagger",
      "art-mort-k-nad-3-a"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 96,
    "slug": "chapter-96",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 96",
    "title": "Chapter 96: Cradle of the Violet Scream",
    "subtitle": "1492 AE • Stormhaven Three-Hull Channel Clash",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 16,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "December 5, 2026",
    "continentIds": [
      "nadirah",
      "aethelheim"
    ],
    "kingdomIds": [
      "k-nad-3",
      "k-nad-6",
      "k-aeth-2"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-nad-3"
    ],
    "runeIds": [
      "zephyr-tempest",
      "umbra-abyss",
      "lux-celestia"
    ],
    "warIds": [
      "war-5th-continental",
      "war-ascension-convergence"
    ],
    "frontlineIds": [
      "front-2"
    ],
    "artifactNames": [
      "Copper Bridge-Straps & Brass Survey Caliper"
    ],
    "precedingEventIds": [
      "era3-vane-engine"
    ],
    "summary": "Recognizing Vargo's unchoked Serpent's Ring core minutes from shattering *Iron Crown*'s keel while *Grey Kite* dives to cut *Sea-Vane*'s tow-line, Zero passes shunt levers to Brak and Pip and sprints out along the wet hemp cable into storm thunder.",
    "wordCount": 3446,
    "readTime": "16 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Shield-Wall on the Splintered Bridge"
      },
      {
        "id": "sec-24",
        "paragraphIndex": 24,
        "title": "Section II — The Double-Arc Scream"
      },
      {
        "id": "sec-54",
        "paragraphIndex": 54,
        "title": "Section III — *Grey Kite* on the Tow-Hawser"
      },
      {
        "id": "sec-79",
        "paragraphIndex": 79,
        "title": "Section IV — Caliper, Copper, and the Sixteen-Ring Ledger"
      },
      {
        "id": "sec-97",
        "paragraphIndex": 97,
        "title": "Section V — Out Onto the Wet Hawser"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-enh-zero-compass",
      "art-prim-zero-horizon-seal"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 97,
    "slug": "chapter-97",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 97",
    "title": "Chapter 97: Cutting Loose the Grey Kite",
    "subtitle": "1492 AE • Sea-Vane Foredeck & Severed Hoist-Line",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 17,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "December 5, 2026",
    "continentIds": [
      "nadirah"
    ],
    "kingdomIds": [
      "k-nad-3",
      "k-nad-6"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-nad-3"
    ],
    "runeIds": [
      "zephyr-tempest",
      "terra-monolith"
    ],
    "warIds": [
      "war-5th-continental"
    ],
    "frontlineIds": [
      "front-2"
    ],
    "artifactNames": [
      "Oak Belaying Pins & Mooring Anchor Hook"
    ],
    "precedingEventIds": [
      "era3-skyfleet-era"
    ],
    "summary": "Defending *Sea-Vane*'s forward bollard against four axe-wielding line-cutters and fouling *Grey Kite*'s starboard anchor-shackle onto a storm drogue to crack its foremast off trim, Zero seals his seventeenth meridian ring (`Level 17`) before swinging east toward *Iron Crown*.",
    "wordCount": 3822,
    "readTime": "17 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Running the Whipping Cable"
      },
      {
        "id": "sec-26",
        "paragraphIndex": 26,
        "title": "Section II — Steel at the Forward Bollard"
      },
      {
        "id": "sec-62",
        "paragraphIndex": 62,
        "title": "Section III — Anchor-Shackle and Storm-Drogue"
      },
      {
        "id": "sec-94",
        "paragraphIndex": 94,
        "title": "Section IV — The Seventeenth Ring in Storm Surge"
      },
      {
        "id": "sec-117",
        "paragraphIndex": 117,
        "title": "Section V — The Severed Hoist-Line East"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-mort-bram-dagger",
      "art-mort-k-nad-3-b"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 98,
    "slug": "chapter-98",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 98",
    "title": "Chapter 98: Against Captain Vargo",
    "subtitle": "1492 AE • Flooded Foredeck of Corsair Flagship Black Gale",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 17,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "December 5, 2026",
    "continentIds": [
      "nadirah"
    ],
    "kingdomIds": [
      "k-nad-3",
      "k-nad-6"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-nad-6"
    ],
    "runeIds": [
      "zephyr-tempest",
      "terra-monolith",
      "ignis-prime"
    ],
    "warIds": [
      "war-5th-continental"
    ],
    "frontlineIds": [
      "front-2"
    ],
    "artifactNames": [
      "Captain Vargo's Spiked War-Mace",
      "Old Bram's Brass-Shod Walking Dagger"
    ],
    "precedingEventIds": [
      "era3-present-1492ae"
    ],
    "summary": "Dropping onto *Black Gale*'s flooded prow beneath blinding violet sparks, Level 17 Zero faces Level 24 Elite Mortal Captain Vargo directly—turning circular Nine-Step deflection, wet deck pitch, and a dagger cut to shoulder buckles into surgical momentum past Vargo's guard.",
    "wordCount": 3947,
    "readTime": "18 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Vaulting into the Violet Storm"
      },
      {
        "id": "sec-23",
        "paragraphIndex": 23,
        "title": "Section II — Laughing at Level Seventeen"
      },
      {
        "id": "sec-48",
        "paragraphIndex": 48,
        "title": "Section III — Momentum Past the Foremast"
      },
      {
        "id": "sec-75",
        "paragraphIndex": 75,
        "title": "Section IV — Buckles, Greave, and Strobe-Light"
      },
      {
        "id": "sec-106",
        "paragraphIndex": 106,
        "title": "Section V — The Singing Spheres in the Oak Cradle"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-mort-bram-dagger",
      "art-mort-k-nad-6-a"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 99,
    "slug": "chapter-99",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 99",
    "title": "Chapter 99: Inverting the Double Arc",
    "subtitle": "1492 AE • Black Gale Prow Gun-Cradle Under Violet Discharge",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 17,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "December 5, 2026",
    "continentIds": [
      "nadirah",
      "aethelheim"
    ],
    "kingdomIds": [
      "k-nad-6",
      "k-aeth-2"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-aeth-2"
    ],
    "runeIds": [
      "umbra-abyss",
      "lux-celestia",
      "zephyr-tempest"
    ],
    "warIds": [
      "war-5th-continental",
      "war-ascension-convergence"
    ],
    "frontlineIds": [
      "front-2"
    ],
    "artifactNames": [
      "Pier Six Copper Bridge-Strap",
      "Double-Arc Null-Quartz Core Cradle"
    ],
    "precedingEventIds": [
      "era3-vane-engine",
      "era3-present-1492ae"
    ],
    "summary": "Checking Vargo with thrown marlinspikes and mirror-plate glare beside the shrieking crystal cradle, Zero resists crushing magnetic repulsion to pry warped mica shims free, bridge the return bus, and twist the middle double-arc collar 180 degrees inward.",
    "wordCount": 3930,
    "readTime": "18 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Scorching Light Beside the Gun-Cradle"
      },
      {
        "id": "sec-23",
        "paragraphIndex": 23,
        "title": "Section II — Open Outward Phase"
      },
      {
        "id": "sec-49",
        "paragraphIndex": 49,
        "title": "Section III — Mirror Glare and Backward Iron"
      },
      {
        "id": "sec-82",
        "paragraphIndex": 82,
        "title": "Section IV — Surgical Bypass in Violet Fire"
      },
      {
        "id": "sec-123",
        "paragraphIndex": 123,
        "title": "Section V — Bent Sharply Inward"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-prim-zero-horizon-seal",
      "art-enh-zero-compass"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 100,
    "slug": "chapter-100",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 100",
    "title": "Chapter 100: The Localized Gravity Well",
    "subtitle": "1492 AE • Stormhaven Channel Climax & Clearing Dusk Stars",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 18,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "December 5, 2026",
    "continentIds": [
      "nadirah",
      "aethelheim"
    ],
    "kingdomIds": [
      "k-nad-3",
      "k-nad-6",
      "k-nad-1"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-nad-1",
      "ldr-nad-3"
    ],
    "runeIds": [
      "umbra-abyss",
      "zephyr-tempest",
      "terra-monolith"
    ],
    "warIds": [
      "war-5th-continental",
      "war-ascension-convergence"
    ],
    "frontlineIds": [
      "front-2"
    ],
    "artifactNames": [
      "Scorched Leather Dock Gloves",
      "Veritas Dry Medical Linen"
    ],
    "precedingEventIds": [
      "era3-skyfleet-era"
    ],
    "summary": "Snapping inward into a roaring ten-yard localized gravity well, Vargo's sabotaged flagship sinks harmlessly into cloud-troughs while *Iron Crown*, *Sea-Vane*, and *Gale-Marrow* break free—and Zero locks his eighteenth meridian ring (`Level 18`) with blistered palms aboard *Gale-Marrow*.",
    "wordCount": 4092,
    "readTime": "19 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — The Inverted Well Above Black Gale"
      },
      {
        "id": "sec-25",
        "paragraphIndex": 25,
        "title": "Section II — The Vault Across the Snapping Hawser"
      },
      {
        "id": "sec-47",
        "paragraphIndex": 47,
        "title": "Section III — The Flagship Drops Through Cloud"
      },
      {
        "id": "sec-67",
        "paragraphIndex": 67,
        "title": "Section IV — Crimson Palms on Iron Crown's Oak"
      },
      {
        "id": "sec-94",
        "paragraphIndex": 94,
        "title": "Section V — Eighteen Rings Beneath Clearing Stars"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-prim-zero-horizon-seal",
      "art-mort-zero-field-satchel"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 101,
    "slug": "chapter-101",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 101",
    "title": "Chapter 101: Limping Home on One Turbine",
    "subtitle": "1492 AE • Open Sky Westward Across Calming Azure Great Basin",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 18,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "December 5, 2026",
    "continentIds": [
      "nadirah",
      "solaria"
    ],
    "kingdomIds": [
      "k-nad-3",
      "k-nad-2",
      "k-sol-4"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-nad-3"
    ],
    "runeIds": [
      "zephyr-tempest",
      "lux-celestia"
    ],
    "warIds": [
      "war-5th-continental"
    ],
    "frontlineIds": [
      "front-2"
    ],
    "artifactNames": [
      "Old Bram's Green Willow-Salve Wrap",
      "Spare Mica Shunt Strips"
    ],
    "precedingEventIds": [
      "era3-skyfleet-era"
    ],
    "summary": "While Pip and Captain Tessa bandage his seared palms in willow-salve, Level 18 Zero coaches Brak by spoken clearance across scorched port relays on both *Gale-Marrow* and *Sea-Vane*, bringing all three bullion and medical hulls onto steady westward trim.",
    "wordCount": 3599,
    "readTime": "16 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Fresh Linen and Green Beeswax"
      },
      {
        "id": "sec-30",
        "paragraphIndex": 30,
        "title": "Section II — Sunlit Splintered Oak and the Scorched Port Shunt"
      },
      {
        "id": "sec-49",
        "paragraphIndex": 49,
        "title": "Section III — Boot-Braces, Spoken Clearances, and Charred Mica"
      },
      {
        "id": "sec-82",
        "paragraphIndex": 82,
        "title": "Section IV — Flags Across Calm Morning Air"
      },
      {
        "id": "sec-105",
        "paragraphIndex": 105,
        "title": "Section V — Dusk Ledger Beneath the Tin Lamp"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-mort-zero-field-satchel",
      "art-mort-k-nad-3-a"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 102,
    "slug": "chapter-102",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 102",
    "title": "Chapter 102: Signal Mirrors Off Reef Five",
    "subtitle": "1492 AE • Cloud-Crest Outer Perimeter Off Wind-Marker Reef Five",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 18,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "December 5, 2026",
    "continentIds": [
      "nadirah"
    ],
    "kingdomIds": [
      "k-nad-7",
      "k-nad-3",
      "k-nad-1"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-nad-7",
      "ldr-nad-1"
    ],
    "runeIds": [
      "zephyr-tempest",
      "lux-celestia"
    ],
    "warIds": [
      "war-5th-continental"
    ],
    "frontlineIds": [
      "front-2"
    ],
    "artifactNames": [
      "Reef Three Acoustic Telemetry Log"
    ],
    "precedingEventIds": [
      "era3-skyfleet-era"
    ],
    "summary": "Intercepted off Reef Five by stunned Cloud-Crest Lieutenant Torin Voss investigating a mysterious sub-harmonic gravity drop registered on patrol buoys, Orin Torvald and Tessa protect Zero's anonymity while Voss stamps Stormhaven telemetry urgent for Grand Admiral Tariq Al-Nadir.",
    "wordCount": 4089,
    "readTime": "19 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Dawn Mirrors Over Reef Five"
      },
      {
        "id": "sec-29",
        "paragraphIndex": 29,
        "title": "Section II — Echoes From Reef Three"
      },
      {
        "id": "sec-53",
        "paragraphIndex": 53,
        "title": "Section III — Quiet by the Starboard Winch"
      },
      {
        "id": "sec-71",
        "paragraphIndex": 71,
        "title": "Section IV — The Botched Condenser Story"
      },
      {
        "id": "sec-104",
        "paragraphIndex": 104,
        "title": "Section V — Sunset on the Basalt Towers"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-mort-k-nad-7-a",
      "art-ldr-ldr-nad-1"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 103,
    "slug": "chapter-103",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 103",
    "title": "Chapter 103: Cheers Along Pier Six",
    "subtitle": "1492 AE • Strato-Haven Chain-Gates & Pier Six Cranes",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 18,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "December 5, 2026",
    "continentIds": [
      "nadirah",
      "solaria"
    ],
    "kingdomIds": [
      "k-nad-3",
      "k-nad-1",
      "k-sol-4"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-nad-3",
      "ldr-nad-1"
    ],
    "runeIds": [
      "zephyr-tempest",
      "terra-monolith"
    ],
    "warIds": [
      "war-5th-continental"
    ],
    "frontlineIds": [
      "front-2"
    ],
    "artifactNames": [
      "Scorched Pier Six Grounding Dampers",
      "Strato-Haven Combat Salvage Share"
    ],
    "precedingEventIds": [
      "era3-skyfleet-era"
    ],
    "summary": "Limping home through cheering wharf crowds while Veritas apothecaries unload preserved cargo and Quartermaster Brigg marvels over the scorched Spine Dampers intact beneath the hull, Zero collects honest salvage silver as fast Aero-Nadir dispatch sloops moor nearby.",
    "wordCount": 4018,
    "readTime": "18 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Dawn Breeze Through the Chain-Gates"
      },
      {
        "id": "sec-25",
        "paragraphIndex": 25,
        "title": "Section II — Veritas Crates and Bullion Up the Viaduct"
      },
      {
        "id": "sec-48",
        "paragraphIndex": 48,
        "title": "Section III — Brigg's Oath Over Scorched Copper and Mica"
      },
      {
        "id": "sec-80",
        "paragraphIndex": 80,
        "title": "Section IV — Honest Coin and Skyguard's Summons"
      },
      {
        "id": "sec-108",
        "paragraphIndex": 108,
        "title": "Section V — Cold Harbor Stairs and Aero-Nadir Sloops"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-mort-k-nad-3-a",
      "art-mort-k-nad-3-b"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 104,
    "slug": "chapter-104",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 104",
    "title": "Chapter 104: Before the Commodore's Muster",
    "subtitle": "1492 AE • Exchange Wardens' Hall & Pier Nine Dry-Loft (Strato-Haven)",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 18,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "December 5, 2026",
    "continentIds": [
      "nadirah",
      "aethelheim"
    ],
    "kingdomIds": [
      "k-nad-3",
      "k-nad-1",
      "k-aeth-4"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-nad-3",
      "ldr-nad-1",
      "ldr-aeth-4"
    ],
    "runeIds": [
      "zephyr-tempest",
      "lux-celestia"
    ],
    "warIds": [
      "war-5th-continental"
    ],
    "frontlineIds": [
      "front-2"
    ],
    "artifactNames": [
      "Strato-Haven Master Marine Mechanic Stamp",
      "Halo Berth Registry 419-North Log"
    ],
    "precedingEventIds": [
      "era3-present-1492ae"
    ],
    "summary": "Summoned before Commodore Evander Skyguard (`Level 80`), Zero gives dry, plausible mechanical witness blaming frayed corsair ground-straps for Vargo's core collapse—yet spots Aero-Nadir liaison Clerk Halloway flagging Zero's Halo transit slip beside Stormhaven telemetry.",
    "wordCount": 4051,
    "readTime": "19 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Dusk Summons at Exchange Wardens' Hall"
      },
      {
        "id": "sec-19",
        "paragraphIndex": 19,
        "title": "Section II — Weight Without Crown or Glare"
      },
      {
        "id": "sec-41",
        "paragraphIndex": 41,
        "title": "Section III — Frayed Straps and Polite Geometry"
      },
      {
        "id": "sec-66",
        "paragraphIndex": 66,
        "title": "Section IV — The Guild Stamp and the Liaison's Pen"
      },
      {
        "id": "sec-89",
        "paragraphIndex": 89,
        "title": "Section V — Toward Pier Nine Before Dawn Bells"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-mort-k-nad-3-b",
      "art-ldr-ldr-nad-1"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 105,
    "slug": "chapter-105",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 105",
    "title": "Chapter 105: New Skin Over Copper Scars",
    "subtitle": "1492 AE • Pier Nine Stone Dry-Loft & Outer Breakwater Sea-Wall",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 19,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "December 5, 2026",
    "continentIds": [
      "nadirah",
      "solaria"
    ],
    "kingdomIds": [
      "k-nad-3",
      "k-sol-4"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-nad-3"
    ],
    "runeIds": [
      "zephyr-tempest",
      "terra-monolith"
    ],
    "warIds": [
      "war-5th-continental"
    ],
    "frontlineIds": [
      "front-2"
    ],
    "artifactNames": [
      "Old Bram's Green Willow-Salve",
      "Halo–Strato-Haven Travel Dossier"
    ],
    "precedingEventIds": [
      "era3-present-1492ae"
    ],
    "summary": "Tending toughening palm skin above Pier Nine while foredeck freighters load steel rails for Veritas Free Republic, Zero drills pure atmospheric breath cadence along midnight breakwater surf and seats his nineteenth meridian ring (`Level 19 Trained Mortal`).",
    "wordCount": 4027,
    "readTime": "18 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Pale Amber Beneath Slate Gables"
      },
      {
        "id": "sec-23",
        "paragraphIndex": 23,
        "title": "Section II — Willow-Salve and Brass Balance"
      },
      {
        "id": "sec-48",
        "paragraphIndex": 48,
        "title": "Section III — Breath Along the Breakwater"
      },
      {
        "id": "sec-73",
        "paragraphIndex": 73,
        "title": "Section IV — The Nineteenth Ring Closes Cleanly"
      },
      {
        "id": "sec-105",
        "paragraphIndex": 105,
        "title": "Section V — Freight Bound Eastward Toward Zarathune"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-enh-zero-compass",
      "art-mort-zero-field-satchel"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 106,
    "slug": "chapter-106",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 106",
    "title": "Chapter 106: Parting Along Pier Six",
    "subtitle": "1492 AE • Strato-Haven Berth Six & Ocean-Sky Freighter Tide-Strider",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 19,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "December 5, 2026",
    "continentIds": [
      "nadirah",
      "solaria"
    ],
    "kingdomIds": [
      "k-nad-3",
      "k-sol-4"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-nad-3"
    ],
    "runeIds": [
      "zephyr-tempest",
      "terra-monolith"
    ],
    "warIds": [
      "war-5th-continental"
    ],
    "frontlineIds": [
      "front-2",
      "front-1"
    ],
    "artifactNames": [
      "Spare Pocket Brass Vernier Caliper",
      "Hand-Drawn Copper Balancing Notes"
    ],
    "precedingEventIds": [
      "era3-skyfleet-era"
    ],
    "summary": "Leaving Pip a spare pocket brass caliper and balancing notes during an unhurried farewell beside *Gale-Marrow*, Zero boards the eastbound steel-carrier *Tide-Strider* and watches Aetherion's chain-bound spires vanish into sea mist.",
    "wordCount": 3784,
    "readTime": "17 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Salt Morning Above Pier Nine"
      },
      {
        "id": "sec-21",
        "paragraphIndex": 21,
        "title": "Section II — Ash Timber and Honest Farewell on Berth Six"
      },
      {
        "id": "sec-50",
        "paragraphIndex": 50,
        "title": "Section III — Pocket Brass and Clean Angles"
      },
      {
        "id": "sec-79",
        "paragraphIndex": 79,
        "title": "Section IV — Iron Girders and Brass Casings Aboard Tide-Strider"
      },
      {
        "id": "sec-103",
        "paragraphIndex": 103,
        "title": "Section V — Golden Dusk Beyond the Chain-Gates"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-mort-k-nad-3-a",
      "art-mort-zero-field-satchel"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 107,
    "slug": "chapter-107",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 107",
    "title": "Chapter 107: The Red Folio on Tariq's Desk",
    "subtitle": "1492 AE • Aero-Nadir Admiralty Command Spire (Aetherion)",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 19,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "December 5, 2026",
    "continentIds": [
      "nadirah",
      "aethelheim",
      "solaria",
      "ashenfell"
    ],
    "kingdomIds": [
      "k-nad-1",
      "k-nad-7",
      "k-nad-3",
      "k-nad-2",
      "k-aeth-4"
    ],
    "characterIds": [
      "ldr-nad-1",
      "ldr-nad-7",
      "ldr-nad-3",
      "ldr-aeth-4",
      "tr-aeth-1"
    ],
    "runeIds": [
      "zephyr-tempest",
      "lux-celestia",
      "umbra-abyss"
    ],
    "warIds": [
      "war-5th-continental",
      "war-ascension-convergence"
    ],
    "frontlineIds": [
      "front-2",
      "front-1"
    ],
    "artifactNames": [
      "Crimson-Tabbed Halo Wanderer Dossier",
      "Halo Slip 419-North Admiralty Copy"
    ],
    "precedingEventIds": [
      "era3-skyfleet-era",
      "era3-present-1492ae"
    ],
    "summary": "High inside Aero-Nadir's bronze Admiralty spire, Grand Admiral Tariq Al-Nadir (`Level 95`) pins Nimbus Berth Twelve, Halo Transit Slip 419-North, Altair Chain Gallery's anchor bolt, and Stormhaven's localized gravity-well telemetry onto one flagged dossier tracking an unidentified Halo wanderer moving east.",
    "wordCount": 4853,
    "readTime": "22 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Spiral Lifts of the Copper Spire"
      },
      {
        "id": "sec-18",
        "paragraphIndex": 18,
        "title": "Section II — The Marshal's Buoys and the Commodore's Silver"
      },
      {
        "id": "sec-49",
        "paragraphIndex": 49,
        "title": "Section III — Four Pins Across the Oak Chart"
      },
      {
        "id": "sec-87",
        "paragraphIndex": 87,
        "title": "Section IV — The Crimson Tab"
      },
      {
        "id": "sec-117",
        "paragraphIndex": 117,
        "title": "Section V — Eastward Over the Storm-Clouds"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-ldr-ldr-nad-1",
      "art-mort-k-nad-1-a"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 108,
    "slug": "chapter-108",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 108",
    "title": "Chapter 108: Rails, Brass, and Eastern Dispatches",
    "subtitle": "1492 AE • Ocean-Cloud Strait Eastbound Aboard Tide-Strider",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 19,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "December 5, 2026",
    "continentIds": [
      "nadirah",
      "solaria",
      "ashenfell"
    ],
    "kingdomIds": [
      "k-nad-3",
      "k-sol-4",
      "k-sol-2",
      "k-ash-1",
      "k-ash-2"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-sol-4",
      "ldr-sol-2"
    ],
    "runeIds": [
      "ignis-prime",
      "zephyr-tempest",
      "lux-celestia"
    ],
    "warIds": [
      "war-5th-continental",
      "war-aegis-flashpoints"
    ],
    "frontlineIds": [
      "front-1"
    ],
    "artifactNames": [
      "Olive-Banded Percussion Rifle Casing"
    ],
    "precedingEventIds": [
      "era3-present-1492ae"
    ],
    "summary": "Working steam-auxiliary watches beside Vulkrath pig-iron factors and Veritas ordnance clerks aboard *Tide-Strider*, Zero listens to grim border dispatches on Premier Cassian Blade and Margrave Kaelen Valerius while inspecting high-compression percussion rifle brass.",
    "wordCount": 4692,
    "readTime": "21 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Two Days Across the Open Strait"
      },
      {
        "id": "sec-21",
        "paragraphIndex": 21,
        "title": "Section II — Steam, Pig Iron, and Republican Ledgers"
      },
      {
        "id": "sec-45",
        "paragraphIndex": 45,
        "title": "Section III — Salt-Beef Stew and the Ash-Spine Wire"
      },
      {
        "id": "sec-73",
        "paragraphIndex": 73,
        "title": "Section IV — High-Compression Brass on the Bench"
      },
      {
        "id": "sec-111",
        "paragraphIndex": 111,
        "title": "Section V — Volcanic Haze and Earthen Wind"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-mort-bram-dagger",
      "art-enh-zero-compass"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 109,
    "slug": "chapter-109",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 109",
    "title": "Chapter 109: The Twentieth Ring in Open Channel",
    "subtitle": "1492 AE • Wind-Strait Midway Channel Aboard Tide-Strider",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 20,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "December 5, 2026",
    "continentIds": [
      "nadirah",
      "solaria"
    ],
    "kingdomIds": [
      "k-nad-3",
      "k-sol-4"
    ],
    "characterIds": [
      "tr-aeth-1"
    ],
    "runeIds": [
      "zephyr-tempest",
      "lux-celestia",
      "terra-monolith"
    ],
    "warIds": [
      "war-5th-continental"
    ],
    "frontlineIds": [
      "front-2",
      "front-1"
    ],
    "artifactNames": [
      "Emergency Rudder Turnbuckle Chain",
      "Copper Field-Book & Caliper"
    ],
    "precedingEventIds": [
      "era3-skyfleet-era"
    ],
    "summary": "Securing *Tide-Strider*'s sheared steering-quadrant chains through crashing channel spray before meditating beneath vault stars between continents, Zero compresses and locks his twentieth meridian ring (`Level 20` — standing cleanly at the threshold of Elite Mortal).",
    "wordCount": 4316,
    "readTime": "20 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Where Cold Cloud Meets Coastal Warmth"
      },
      {
        "id": "sec-21",
        "paragraphIndex": 21,
        "title": "Section II — Sheared Iron in the Rudder Alley"
      },
      {
        "id": "sec-51",
        "paragraphIndex": 51,
        "title": "Section III — Two Chain Links and Unbroken Leverage"
      },
      {
        "id": "sec-101",
        "paragraphIndex": 101,
        "title": "Section IV — Vault Stars Between Continents"
      },
      {
        "id": "sec-125",
        "paragraphIndex": 125,
        "title": "Section V — The Twentieth Meridian Ring Seats Home"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-mort-zero-field-satchel",
      "art-enh-zero-compass"
    ],
    "meetsExpanded5kStandard": false
  },
  {
    "id": 110,
    "slug": "chapter-110",
    "arcId": "arc-2",
    "arcTitle": "Arc II — Awakening in the Mortal Realm",
    "status": "published",
    "chapterLabel": "Chapter 110",
    "title": "Chapter 110: Solid Ground Under Iron Roads",
    "subtitle": "1492 AE • Veritas Free Republic Seaport & Heartland Railhead (End of Arc II)",
    "year": "1492 AE",
    "eraId": "rune",
    "protagonistLevel": 20,
    "canonStatus": "Volume One Canon • Published",
    "releaseDate": "December 5, 2026",
    "continentIds": [
      "solaria",
      "ashenfell",
      "nadirah",
      "aethelheim"
    ],
    "kingdomIds": [
      "k-sol-4",
      "k-sol-2",
      "k-ash-1",
      "k-nad-1"
    ],
    "characterIds": [
      "tr-aeth-1",
      "ldr-sol-4",
      "ldr-sol-2",
      "ldr-nad-1"
    ],
    "runeIds": [
      "terra-monolith",
      "ignis-prime",
      "zephyr-tempest",
      "lux-celestia"
    ],
    "warIds": [
      "war-5th-continental",
      "war-aegis-flashpoints",
      "war-ascension-convergence"
    ],
    "frontlineIds": [
      "front-1"
    ],
    "artifactNames": [
      "Zero's Survey Field Satchel",
      "Old Bram's Brass-Shod Walking Dagger",
      "Halo Survey Mana-Caliper & Brass Compass",
      "Copper-Bound Serpent's Ring Wax Seal"
    ],
    "precedingEventIds": [
      "era3-present-1492ae"
    ],
    "summary": "Disembarking *Tide-Strider* onto Veritas Free Republic's granite seawalls beneath roaring blast chimneys and clacking border telegraphs, Level 20 Aetherion-Zero feels continental bedrock steady beneath twenty complete rings—closing Arc II and stepping onto the iron roads of Zarathune.",
    "wordCount": 3926,
    "readTime": "18 min read",
    "sections": [
      {
        "id": "sec-0",
        "paragraphIndex": 0,
        "title": "Section I — Dawn Off the Slate Seawalls"
      },
      {
        "id": "sec-22",
        "paragraphIndex": 22,
        "title": "Section II — Iron Gangplanks and Twenty Rings on Bedrock"
      },
      {
        "id": "sec-47",
        "paragraphIndex": 47,
        "title": "Section III — Customs Slate and Percussion Rifles"
      },
      {
        "id": "sec-79",
        "paragraphIndex": 79,
        "title": "Section IV — Copper Wires Over Station Square"
      },
      {
        "id": "sec-105",
        "paragraphIndex": 105,
        "title": "Section V — Stepping Onto the Iron Roads"
      }
    ],
    "meetsMinimumWordCount": true,
    "artifactIds": [
      "art-mort-zero-field-satchel",
      "art-mort-bram-dagger",
      "art-enh-zero-compass",
      "art-prim-zero-horizon-seal"
    ],
    "meetsExpanded5kStandard": false
  }
];

export const TOTAL_WEBNOVEL_WORDS = CHAPTERS_DATA.reduce((sum, ch) => sum + (ch.wordCount || 0), 0);

export { VOLUME_ONE_SERIES_BIBLE, VOLUME_ONE_ROADMAP, TOTAL_PLANNED_VOLUME_CHAPTERS };
