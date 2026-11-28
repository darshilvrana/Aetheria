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
  }
];

export const TOTAL_WEBNOVEL_WORDS = CHAPTERS_DATA.reduce((sum, ch) => sum + (ch.wordCount || 0), 0);

export { VOLUME_ONE_SERIES_BIBLE, VOLUME_ONE_ROADMAP, TOTAL_PLANNED_VOLUME_CHAPTERS };
