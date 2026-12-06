import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getAllIndexedIndividuals } from '../frontend/src/data/legendaryRosters.js';
import { CHAPTERS_DATA } from '../frontend/src/data/chapters.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');
const CHAR_IMAGES_DIR = path.join(REPO_ROOT, 'images', 'characters');
const MANIFEST_PATH = path.join(CHAR_IMAGES_DIR, 'character_manifest.json');
const STATUS_PATH = path.join(CHAR_IMAGES_DIR, 'generation_status.json');
const FRONTEND_MEDIA_PATH = path.join(REPO_ROOT, 'frontend', 'src', 'data', 'characterMedia.js');

const CATEGORIES = [
  'protagonist',
  'monarchs',
  'commanders',
  'legendary_beings',
  'saints',
  'demigods',
  'gods',
  'other_characters',
];

const COMMANDER_IDS = new Set([
  'ldr-sol-2',
  'ldr-sol-8',
  'ldr-kael-3',
  'ldr-kael-6',
  'ldr-vir-5',
  'ldr-ash-1',
  'ldr-ash-3',
  'ldr-ash-7',
  'ldr-nad-1',
  'ldr-nad-3',
  'ldr-nad-6',
  'ldr-nad-7',
  'ldr-umb-2',
  'ldr-aeth-6',
]);

const OTHER_POLITICAL_OR_SCHOLAR_IDS = new Set([
  'ldr-sol-4',
  'ldr-sol-5',
  'ldr-kael-5',
  'ldr-kael-8',
  'ldr-vir-3',
  'ldr-vir-8',
  'ldr-ash-4',
  'ldr-ash-5',
  'ldr-ash-8',
  'ldr-nad-4',
  'ldr-nad-5',
  'ldr-umb-3',
  'ldr-umb-5',
  'ldr-umb-6',
  'ldr-umb-7',
  'ldr-aeth-2',
  'ldr-aeth-4',
]);

const CONTINENT_VISUAL_SETTING = {
  solaria: 'sunlit marble battlements and golden solar banners of Zarathune',
  kaelros: 'frost-carved volcanic glacier fjords and howling blizzard crags of Frosthollow',
  virendra: 'colossal bioluminescent world-tree canopies and living vine citadels of Thornwyld',
  ashenfell: 'glowing basalt foundries, brass steam turbines, and magma sky-stacks of Vulkrath',
  nadirah: 'floating brass sky-ports and cloud-piercing anti-gravity dockyards of Aetherion',
  umbralis: 'obsidian subterranean caverns and violet abyssal rune lanterns of Noxmourn',
  aethelheim: 'mist-shrouded stepped crystal monoliths and twilight star-spires of Astraveth',
};

function resolveCategory(char) {
  if (char.id === 'tr-aeth-1') return 'protagonist';
  if (char.isHiddenExistence) {
    if (char.powerLevel >= 700) return 'gods';
    if (char.powerLevel >= 450) return 'demigods';
    if (char.powerLevel >= 250) return 'saints';
    return 'legendary_beings';
  }
  if (COMMANDER_IDS.has(char.id)) return 'commanders';
  if (OTHER_POLITICAL_OR_SCHOLAR_IDS.has(char.id)) return 'other_characters';
  return 'monarchs';
}

function buildSlug(char, usedSlugs) {
  if (char.id === 'tr-aeth-1') {
    usedSlugs.add('aetherion-zero');
    return 'aetherion-zero';
  }
  if (char.id === 'ldr-sol-2') {
    usedSlugs.add('kaelen-valerius');
    return 'kaelen-valerius';
  }
  if (char.id === 'ldr-umb-1') {
    usedSlugs.add('vespera-nightshade');
    return 'vespera-nightshade';
  }

  let base = char.name
    .toLowerCase()
    .replace(/^(emperor|king|queen|high-king|high jarl|prince|margrave|arch-marshal|arch-druidess|arch-oracle|arch-mechanist|grand admiral|grand duchess|grand lady|high scholar|high forgeking|high patriarch|high chancellor|high overseer|high elder|high infiltrator|high trader|premier|director|governor|master|mistress|lord warden|shadow envoy|shadow sovereign|dreadlord|captain|commodore|commander|warlord|ranger general|supreme engineer|chief|chieftain|matriarch|duchess|baron|sky princess|guildmaster|lady|general)\s+/i, '')
    .split(',')[0]
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

  if (!base) base = char.id;
  let candidate = base;
  if (usedSlugs.has(candidate)) {
    candidate = `${base}-${char.id}`;
  }
  usedSlugs.add(candidate);
  return candidate;
}

function findExistingAsset(subdir, category, slug, suffix) {
  const dir = path.join(CHAR_IMAGES_DIR, subdir, category);
  if (!fs.existsSync(dir)) return null;
  for (const ext of ['.png', '.jpg', '.jpeg', '.webp']) {
    const filename = `${slug}-${suffix}${ext}`;
    const fullPath = path.join(dir, filename);
    if (fs.existsSync(fullPath)) {
      return {
        relPath: `images/characters/${subdir}/${category}/${filename}`,
        urlPath: `/images/characters/${subdir}/${category}/${filename}`,
        bytes: fs.statSync(fullPath).size,
      };
    }
  }
  return null;
}

function inferVisualDiversitySignature(char, index, category) {
  const n = char.name || '';
  const femaleHint = /(queen|duchess|lady|princess|druidess|matriarch|mistress|valkyrie|mother|empress|maiden|seraphina|lyra|isolda|astrid|elora|aria|sylvia|freya|hilda|kira|zephyrina|vivienne|vespera|maeve|nyx|celestia|aurelia|helena|selene|nyxara|velvet|cassandra|iris|mirella|kalista|morgana|valeria|thalassa|solene|vesperis|ignatia)/i.test(
    `${n} ${char.title || ''}`
  );
  const continentHairPools = {
    solaria: ['cropped bronze-chestnut hair', 'burnished auburn waves', 'sun-bleached flaxen locks', 'dark raven hair pinned with golden pins', 'swept chestnut mane'],
    kaelros: ['braided iron-gray hair and beard', 'platinum ice-blonde braids', 'coarse frost-tipped raven locks', 'silver-streaked auburn warrior braids', 'ash-white braided mane'],
    virendra: ['cascading moss-green & silver hair', 'deep cedar-brown braided vines-woven hair', 'amber-streaked copper locks', 'emerald-tinted dark waves', 'floral-pinned ash-blonde hair'],
    ashenfell: ['close-cropped soot-black hair', 'shaved temples with braided dark scalp locks', 'ember-lit dark crimson hair', 'grizzled charcoal military cut', 'ash-gray tied-back forge hair'],
    nadirah: ['wind-swept midnight blue-black hair', 'storm-silver windblown hair', 'dark espresso short aviator cut', 'sky-blue streaked dark braid', 'sand-gold cropped hair'],
    umbralis: ['sleek jet-black bob threaded with silver', 'pale violet-white nocturnal hair', 'raven waist-length dark silk hair', 'ash-black undercut', 'shadow-indigo braided locks'],
    aethelheim: ['sleek platinum-silver swept hair', 'starlight-white long waves', 'obsidian-black tousled strands', 'cobalt-black ceremonial knot', 'pale champagne swept locks'],
  };
  const eyePools = {
    solaria: ['warm solar amber eyes', 'sharp bronze eyes', 'burnished hazel-gold eyes'],
    kaelros: ['piercing glacier-blue eyes', 'pale storm-gray eyes', 'icy cyan eyes'],
    virendra: ['luminous emerald-green eyes', 'moss-amber eyes', 'pale viridian eyes'],
    ashenfell: ['smoldering molten-amber eyes', 'steel-gray eyes', 'ash-crimson eyes'],
    nadirah: ['keen sky-cyan eyes', 'storm-gold eyes', 'sharp sapphire eyes'],
    umbralis: ['vivid amethyst-violet eyes', 'obsidian eclipse eyes', 'pale lavender eyes'],
    aethelheim: ['luminous celestial-cyan eyes', 'deep starlight-indigo eyes', 'obsidian eyes with faint gold iris rings'],
  };
  const bodyPools = {
    protagonist: ['lean athletic youthful frame (~19 vessel appearance)'],
    monarchs: ['tall commanding regal stature', 'stately poised aristocratic build', 'broad sovereign warrior physique'],
    commanders: ['disciplined agile battlefield physique', 'broad armor-hardened sentinel build', 'compact sinewy tactical fighter build'],
    other_characters: ['measured scholarly erect posture', 'sharp lean political strategist frame', 'weathered artisan workshop build'],
    legendary_beings: ['towering transcendent silhouette', 'otherworldly colossal ancient presence', 'monolithic spirit-forged frame'],
    saints: ['ascetic radiant saintly physique', 'ageless balanced immortal build'],
    demigods: ['mythic half-divine heroic stature', 'ethereal radiant towering form'],
    gods: ['cosmos-spanning primordial presence', 'incandescent divine archetype towering above mortals'],
  };

  const hairs = continentHairPools[char.continentId] || continentHairPools.aethelheim;
  const eyes = eyePools[char.continentId] || eyePools.aethelheim;
  const bodies = bodyPools[category] || bodyPools.monarchs;

  const isNonHuman = /wyrm|leviathan|titan|dragon|serpent|construct|spirit|elemental|golem|tree|celestial/i.test(
    char.species || ''
  );

  return {
    genderPresentation: isNonHuman ? `non-human ${char.species}` : femaleHint ? 'female' : 'male',
    hair: isNonHuman ? 'crowned by crystalline/elemental crests' : hairs[index % hairs.length],
    eyes: eyes[(index * 3 + 1) % eyes.length],
    body: bodies[index % bodies.length],
  };
}

function buildPrompts(char, category, index) {
  if (char.id === 'tr-aeth-1') {
    return {
      iconPrompt:
        '1:1 square tightly framed head-and-shoulders dark-fantasy runepunk icon of Aetherion-Zero (tr-aeth-1): pale lean young man (~19), windswept dark obsidian-black hair, calm unshakeable dark eyes with delicate pale-gold geometric iris rings, slate-gray wool Halo surveyor cloak collar over weathered off-white linen shirt, Astraveth twilight sky with turquoise Lux glow and warm gold rim light, painterly AAA realism, no text.',
      fullBodyPrompt:
        '2:3 vertical full-body dark-fantasy runepunk portrait of Aetherion-Zero (tr-aeth-1) on Halo Monolithic Commonwealth flagstones at twilight: lean pale 19-year-old vessel, windswept obsidian-black hair, slate-gray surveyor wool cloak, weathered pale linen shirt, dark coarse trousers, brown field boots, belt holding brass walking dagger, pocket compass, and turquoise Lux mana-caliper; raised right hand channeling hair-fine pale-gold geometric seal thread & six tiny elemental pinpoints before brass aqueducts and the distant Zenith Spire, no text.',
    };
  }

  const setting = CONTINENT_VISUAL_SETTING[char.continentId] || CONTINENT_VISUAL_SETTING.aethelheim;
  const element = char.elementalAffinity || 'Runic Energy';
  const weapon = char.weapon || 'Arcane Manifestation';
  const kingdomLabel = char.kingdom?.name || char.governmentAffiliation || 'Aetheria';
  const ability = char.abilities?.[0] || 'Sovereign Mastery';
  const statusNote = char.existenceStatusDetail || char.existenceStatus || 'Alive';
  const vis = inferVisualDiversitySignature(char, index, category);

  const roleDescriptor =
    category === 'monarchs'
      ? `regal sovereign monarch of ${kingdomLabel}`
      : category === 'commanders'
      ? `battle-tested military commander of ${kingdomLabel}`
      : category === 'gods'
      ? `awe-inspiring divine or primordial cosmic being (${char.species || 'Ancient Deity'})`
      : category === 'demigods'
      ? `transcendent demigod entity (${char.species || 'Demigod'})`
      : category === 'saints'
      ? `sacred saint-tier immortal champion (${char.species || 'Saint'})`
      : category === 'legendary_beings'
      ? `ancient legendary entity (${char.species || 'Transcendent'})`
      : `influential political strategist, guildmaster, or scholar of ${kingdomLabel}`;

  const iconBioHint = String(char.personality || char.biography || 'measured authority')
    .slice(0, 140)
    .replace(/\s+\S*$/, '')
    .replace(/[.,;:\s]+$/, '');

  const iconPrompt = [
    `1:1 square tightly framed head-and-shoulders dark-fantasy military-runepunk character icon of "${char.name}" (${char.title}), ${vis.genderPresentation}.`,
    `Identity & Appearance: ${roleDescriptor}, Lv ${char.powerLevel} (${char.powerInfo?.classification || category}), ${vis.hair}, ${vis.eyes}, distinct facial bone structure reflecting ${iconBioHint}, status: ${char.existenceStatus}.`,
    `Attire & Rim Lighting: authentic collar/pauldrons from ${kingdomLabel} accented by ${element} rim highlights.`,
    `Backdrop: ${setting}. High-detail 1024x1024 fantasy concept art realism, zero text, zero watermarks, zero generic cloned faces.`,
  ].join(' ');

  const fullBodyPrompt = [
    `2:3 vertical full-body dark-fantasy military-runepunk character illustration of "${char.name}" (${char.title}), full figure head to boots with zero cropped limbs.`,
    `Appearance & Role: ${vis.genderPresentation}, ${vis.body}, ${vis.hair}, ${vis.eyes}; ${roleDescriptor} (${char.species || 'Human'}) of ${kingdomLabel}.`,
    `Gear & Armament: wielding "${weapon}", ornate distinct cultural attire & armor unique to ${char.name} and ${char.continentName || char.continentId}.`,
    `Action & Aura: distinctive commanding combat stance channeling "${ability}" (${element}); ${statusNote.slice(0, 120)}.`,
    `Environment: ${setting}, cinematic directional lighting, intricate armor/leather/metal weave textures, no text or borders.`,
  ].join(' ');

  return { iconPrompt, fullBodyPrompt };
}

function main() {
  for (const cat of CATEGORIES) {
    fs.mkdirSync(path.join(CHAR_IMAGES_DIR, 'icons', cat), { recursive: true });
    fs.mkdirSync(path.join(CHAR_IMAGES_DIR, 'full-body', cat), { recursive: true });
  }

  let prevApproved = new Set();
  if (fs.existsSync(MANIFEST_PATH)) {
    try {
      const prev = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
      for (const entry of prev.characters || []) {
        if (entry.status?.approved) prevApproved.add(entry.characterId);
      }
    } catch {
      // Ignore corrupt prior manifest
    }
  }

  const chapterMap = new Map();
  for (const ch of CHAPTERS_DATA) {
    for (const cid of ch.characterIds || []) {
      if (!chapterMap.has(cid)) chapterMap.set(cid, []);
      chapterMap.get(cid).push(ch.id);
    }
  }

  const allCharacters = getAllIndexedIndividuals();
  const usedSlugs = new Set();
  const nowIso = new Date().toISOString();

  const categoryStats = Object.fromEntries(CATEGORIES.map((c) => [c, { total: 0, icons: 0, fullBody: 0, complete: 0 }]));
  const manifestEntries = [];
  const frontendMedia = {};

  for (let idx = 0; idx < allCharacters.length; idx++) {
    const char = allCharacters[idx];
    const category = resolveCategory(char);
    const slug = buildSlug(char, usedSlugs);

    const existingIcon = findExistingAsset('icons', category, slug, 'icon');
    const existingBody = findExistingAsset('full-body', category, slug, 'full-body');

    const defaultIconRel = `images/characters/icons/${category}/${slug}-icon.jpg`;
    const defaultBodyRel = `images/characters/full-body/${category}/${slug}-full-body.jpg`;

    const iconGenerated = Boolean(existingIcon);
    const fullBodyGenerated = Boolean(existingBody);

    categoryStats[category].total += 1;
    if (iconGenerated) categoryStats[category].icons += 1;
    if (fullBodyGenerated) categoryStats[category].fullBody += 1;
    if (iconGenerated && fullBodyGenerated) categoryStats[category].complete += 1;

    const entry = {
      characterId: char.id,
      slug,
      name: char.name,
      title: char.title,
      aliases: char.aliases || [],
      category,
      species: char.species || 'Human',
      powerLevel: char.powerLevel,
      classification: char.powerInfo?.classification || 'Mortal',
      rank: {
        scope: char.rankScope,
        globalRank: char.globalRank,
      },
      existenceStatus: char.existenceStatus || 'Alive',
      continentId: char.continentId,
      continentName: char.continentName,
      kingdomId: char.kingdomId || null,
      kingdomName: char.kingdom?.name || null,
      governmentAffiliation: char.governmentAffiliation || char.ancientFaction || null,
      weapon: char.weapon || 'Innate Manifestation',
      elementalAffinity: char.elementalAffinity || 'Runic Energy',
      abilities: char.abilities || [],
      biography: char.biography || '',
      personality: char.personality || null,
      relevantChapters: chapterMap.get(char.id) || [],
      images: {
        icon: existingIcon ? existingIcon.relPath : defaultIconRel,
        fullBody: existingBody ? existingBody.relPath : defaultBodyRel,
      },
      status: {
        iconGenerated,
        fullBodyGenerated,
        approved: prevApproved.has(char.id),
      },
      googleFlowPrompts: buildPrompts(char, category, idx),
      sourceDocumentation: char.isHiddenExistence
        ? `frontend/src/data/transcendents/${char.continentId}.js`
        : 'frontend/src/data/worldData.js',
      lastUpdated: nowIso,
    };

    manifestEntries.push(entry);

    if (iconGenerated || fullBodyGenerated) {
      frontendMedia[char.id] = {
        id: char.id,
        slug,
        name: char.name,
        category,
        icon: existingIcon ? existingIcon.urlPath : null,
        portrait: existingBody ? existingBody.urlPath : null,
        objectPosition: 'center top',
        iconAlt: `${char.name} character icon`,
        portraitAlt: `${char.name} full-body portrait`,
      };
    }
  }

  const iconsGenerated = manifestEntries.filter((e) => e.status.iconGenerated).length;
  const fullBodyGenerated = manifestEntries.filter((e) => e.status.fullBodyGenerated).length;
  const bothGenerated = manifestEntries.filter(
    (e) => e.status.iconGenerated && e.status.fullBodyGenerated
  ).length;
  const pendingCharacters = manifestEntries
    .filter((e) => !e.status.iconGenerated || !e.status.fullBodyGenerated)
    .map((e) => ({
      characterId: e.characterId,
      name: e.name,
      category: e.category,
      missing: [
        ...(!e.status.iconGenerated ? ['icon'] : []),
        ...(!e.status.fullBodyGenerated ? ['fullBody'] : []),
      ],
    }));

  const manifestDoc = {
    schemaVersion: '1.0.0',
    project: 'Aetheria: OneWar Universe',
    generatedAt: nowIso,
    totalCharacters: manifestEntries.length,
    characters: manifestEntries,
  };

  const statusDoc = {
    generatedAt: nowIso,
    generationProvider: 'Antigravity image-generator subagent (Google Flow MCP unavailable in local environment)',
    totalCharactersDiscovered: manifestEntries.length,
    iconsGenerated,
    fullBodyImagesGenerated: fullBodyGenerated,
    charactersWithBothImages: bothGenerated,
    pendingImageCount: manifestEntries.length * 2 - (iconsGenerated + fullBodyGenerated),
    failedGenerations: 0,
    approvedCharacters: manifestEntries.filter((e) => e.status.approved).length,
    websiteIntegrationStatus: 'connected',
    categoryBreakdown: categoryStats,
    completedCharacterIds: manifestEntries
      .filter((e) => e.status.iconGenerated && e.status.fullBodyGenerated)
      .map((e) => e.characterId),
    pendingCharacters,
  };

  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifestDoc, null, 2) + '\n', 'utf8');
  fs.writeFileSync(STATUS_PATH, JSON.stringify(statusDoc, null, 2) + '\n', 'utf8');

  // Slim frontend runtime map derived directly from character_manifest.json (keeps prompts out of client bundle)
  const slimMedia = {};
  for (const entry of manifestEntries) {
    const hasIcon = Boolean(entry.status?.iconGenerated && entry.images?.icon);
    const hasPortrait = Boolean(entry.status?.fullBodyGenerated && entry.images?.fullBody);
    slimMedia[entry.characterId] = {
      id: entry.characterId,
      slug: entry.slug,
      name: entry.name,
      category: entry.category,
      icon: hasIcon ? `/${entry.images.icon.replace(/^\/+/, '')}` : null,
      portrait: hasPortrait ? `/${entry.images.fullBody.replace(/^\/+/, '')}` : null,
      iconGenerated: hasIcon,
      fullBodyGenerated: hasPortrait,
      iconAlt: `${entry.name} character icon`,
      portraitAlt: `${entry.name} full-body character artwork`,
    };
  }

  const mediaModuleContent = `/**
 * Slim runtime Character Visual Registry generated from images/characters/character_manifest.json.
 * Run "npm run build:manifest" after adding generated assets to update automatically.
 */
export const CHARACTER_MEDIA_BY_ID = ${JSON.stringify(slimMedia, null, 2)};

export function getCharacterMedia(characterId) {
  if (!characterId) return null;
  return CHARACTER_MEDIA_BY_ID[String(characterId)] || null;
}
`;
  fs.writeFileSync(FRONTEND_MEDIA_PATH, mediaModuleContent, 'utf8');

  console.log(
    JSON.stringify(
      {
        totalCharacters: manifestEntries.length,
        iconsGenerated,
        fullBodyGenerated,
        bothGenerated,
        pendingImageCount: statusDoc.pendingImageCount,
        categoryStats,
      },
      null,
      2
    )
  );
}

main();
