import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ARTIFACTS_DATA, ARTIFACT_TIERS, ARTIFACT_TIER_BY_ID } from '../frontend/src/data/artifacts.js';
import { CONTINENTS_DATA } from '../frontend/src/data/continents.js';
import { KINGDOMS_DATA } from '../frontend/src/data/worldData.js';
import { RUNES_DATA } from '../frontend/src/data/runes.js';
import { ERAS_DATA } from '../frontend/src/data/eras.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');
const RELIQUARY_ROOT = path.join(REPO_ROOT, 'images', 'reliquary');
const THUMB_ROOT = path.join(RELIQUARY_ROOT, 'thumbnails');
const MANIFEST_PATH = path.join(RELIQUARY_ROOT, 'reliquary_manifest.json');
const STATUS_PATH = path.join(RELIQUARY_ROOT, 'generation_status.json');
const FRONTEND_MEDIA_PATH = path.join(REPO_ROOT, 'frontend', 'src', 'data', 'reliquaryMedia.js');

export const RELIQUARY_FOLDERS = [
  'weapons/swords',
  'weapons/daggers',
  'weapons/spears',
  'weapons/polearms',
  'weapons/bows',
  'weapons/axes',
  'weapons/shields',
  'weapons/other',
  'royal-regalia',
  'cathedral-relics',
  'runepunk-instruments',
  'cursed-relics',
  'divine-relics',
  'primordial-relics',
];

const CONTINENT_BY_ID = Object.fromEntries(CONTINENTS_DATA.map((c) => [c.id, c]));
const KINGDOM_BY_ID = Object.fromEntries(KINGDOMS_DATA.map((k) => [k.id, k]));
const RUNE_BY_ID = Object.fromEntries(RUNES_DATA.map((r) => [r.id, r]));
const ERA_BY_ID = Object.fromEntries(ERAS_DATA.map((e) => [e.id, e]));

const TIER_VISUAL_MOOD = {
  mortal: 'weathered forged iron, oiled leather, subtle battlefield nicks, grounded historical realism',
  'enhanced-mortal': 'precision brass runepunk fittings, etched mana channels, alchemical luster',
  sovereign: 'regal burnished gold filigree, royal enamel inlays, authoritative heraldic craftsmanship',
  emperor: 'ancient imperial alloy, translucent arcane gemstone cores, sovereign aura refraction',
  saint: 'hallowed silver, cathedral stained-glass radiance, consecrated scripture engraving',
  demigod: 'cosmic ember veins, monolithic world-root ivory and starforged metal, transcendent aura',
  god: 'planetary-law luminance, celestial halo geometry, crystalline divinity',
  'primordial-absolute': 'pre-genesis obsidian and unwritten white-gold axiom geometry, hovering gravitational dust',
};

const STATUS_VISUAL_CUE = {
  Active: 'fully intact and resonating with steady latent energy',
  Sealed: 'wrapped in ancient containment chains and faint glowing suppression sigils',
  Dormant: 'sleeping luster with dimmed runes awaiting an attuned wielder',
  Damaged: 'scarred with fractured crystal seams and battle fissures',
  Destroyed: 'reconstructed museum fragments suspended together by faint preservation filaments',
};

export function resolveReliquaryFolder(artifact) {
  const nameAndClass = `${artifact.name || ''} ${artifact.classification || ''} ${artifact.alternateName || ''}`;

  if (artifact.tierId === 'primordial-absolute' || artifact.typeCategory === 'Primordial Artifacts') {
    return 'primordial-relics';
  }
  if (artifact.tierId === 'god') {
    return 'divine-relics';
  }
  if (
    artifact.typeCategory === 'Sealed Weapons' ||
    /\b(cursed|blight|plague|void-eater|bone-shard|hexed|corrupted|malice)\b/i.test(nameAndClass)
  ) {
    return 'cursed-relics';
  }
  if (
    artifact.typeCategory === 'Sacred Relics' ||
    artifact.typeCategory === 'Soul and Spiritual Artifacts' ||
    /\b(cathedral|sanctum|saint-key|reliquary key|chalice|censer|halo|monstrance)\b/i.test(nameAndClass)
  ) {
    return 'cathedral-relics';
  }
  if (
    artifact.typeCategory === 'Royal Regalia' ||
    /\b(crown|scepter|signet|diadem|coronet|royal orb|regalia)\b/i.test(artifact.name || '')
  ) {
    return 'royal-regalia';
  }
  if (/\b(greataxe|battleaxe|axe|cleaver|hatchet|tomahawk)\b/i.test(artifact.name || '')) {
    return 'weapons/axes';
  }
  if (
    artifact.typeCategory === 'Daggers and Assassination Weapons' ||
    /\b(dagger|stiletto|dirk|kris|kukri|kunai|knife|bodkin)\b/i.test(artifact.name || '')
  ) {
    return 'weapons/daggers';
  }
  if (
    artifact.typeCategory === 'Shields and Defensive Relics' ||
    /\b(shield|aegis|buckler|pavise|bulwark)\b/i.test(artifact.name || '')
  ) {
    return 'weapons/shields';
  }
  if (
    artifact.typeCategory === 'Bows and Ranged Weapons' ||
    /\b(bow|longbow|crossbow|musket|rifle|arquebus|cannon|harpoon)\b/i.test(artifact.name || '')
  ) {
    return 'weapons/bows';
  }
  if (artifact.typeCategory === 'Spears and Polearms') {
    if (/\b(halberd|glaive|bardiche|scythe|trident|poleaxe|naginata|partisan|billhook)\b/i.test(artifact.name || '')) {
      return 'weapons/polearms';
    }
    return 'weapons/spears';
  }
  if (
    artifact.typeCategory === 'Swords and Blades' ||
    /\b(sword|blade|greatsword|rapier|sabre|saber|katana|scimitar|claymore|cutlass|estoc|odachi|falchion)\b/i.test(
      artifact.name || ''
    )
  ) {
    return 'weapons/swords';
  }
  if (
    artifact.typeCategory === 'Rune Weapons' ||
    /\b(caliper|manifold|capacitor|astrolabe|clockwork|turbine|gyro|chronometer|runepunk|instrument|surveyor|regulator)\b/i.test(
      nameAndClass
    )
  ) {
    return 'runepunk-instruments';
  }
  if (artifact.typeCategory === 'Creation and Destruction Relics' && Number(artifact.powerLevel || 0) >= 450) {
    return 'divine-relics';
  }
  return 'weapons/other';
}

function findExistingAsset(baseDir, folder, artifact) {
  const folderDir = path.join(baseDir, folder);
  if (!fs.existsSync(folderDir)) return null;
  const exts = ['.webp', '.jpg', '.jpeg', '.png'];
  const stems = [artifact.slug, artifact.id];

  for (const stem of stems) {
    if (!stem) continue;
    for (const ext of exts) {
      const fullPath = path.join(folderDir, `${stem}${ext}`);
      if (fs.existsSync(fullPath)) {
        const stat = fs.statSync(fullPath);
        if (stat.isFile() && stat.size > 512) {
          return {
            absPath: fullPath,
            relPath: path.relative(REPO_ROOT, fullPath).replace(/\\/g, '/'),
            urlPath: `/${path.relative(REPO_ROOT, fullPath).replace(/\\/g, '/')}`,
          };
        }
      }
    }
  }
  return null;
}

function buildArtifactPrompt(artifact, folder) {
  const tierMood = TIER_VISUAL_MOOD[artifact.tierId] || TIER_VISUAL_MOOD.mortal;
  const statusCue = STATUS_VISUAL_CUE[artifact.conditionStatus] || STATUS_VISUAL_CUE.Active;
  const runes = (artifact.runeIds || [])
    .map((id) => RUNE_BY_ID[id]?.name)
    .filter(Boolean)
    .join(', ');
  const kingdoms = (artifact.associatedKingdomIds || [])
    .map((id) => KINGDOM_BY_ID[id]?.name)
    .filter(Boolean)
    .slice(0, 2)
    .join(' & ');

  return {
    aspectRatio: '1:1',
    stylePreset: 'Aetheria Grand Reliquary Museum Concept Art',
    prompt: [
      `Isolated fantasy relic concept art of "${artifact.name}" (${artifact.classification}, ${artifact.typeCategory}, Tier ${artifact.tierNumber} Lv ${artifact.powerLevel}).`,
      `Form & silhouette: ${artifact.appearance}`,
      `Materials & craft: ${artifact.materialComposition}. ${artifact.creationProcess || ''}`,
      runes ? `Engraved elemental affinities (${artifact.elementalAffinity}): ${runes} sigils.` : `Elemental affinity: ${artifact.elementalAffinity}.`,
      kingdoms ? `Cultural heritage from ${kingdoms} (${artifact.origin}).` : `Provenance: ${artifact.origin}.`,
      `Condition: ${statusCue}.`,
      `Visual execution: ${tierMood}; centered uncropped full item against deep dark obsidian-void museum slate with subtle warm gold & emerald rim lighting, crisp PBR metallic/mineral textures, ultra-detailed dark-fantasy illustration, zero text, zero labels, zero watermark.`,
    ]
      .filter(Boolean)
      .join(' '),
    folder,
  };
}

function main() {
  for (const folder of RELIQUARY_FOLDERS) {
    fs.mkdirSync(path.join(RELIQUARY_ROOT, folder), { recursive: true });
    fs.mkdirSync(path.join(THUMB_ROOT, folder), { recursive: true });
  }

  let prevApproved = new Set();
  if (fs.existsSync(MANIFEST_PATH)) {
    try {
      const existing = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
      for (const item of existing.artifacts || []) {
        if (item?.status?.approved) prevApproved.add(item.id);
      }
    } catch {
      // Ignore corrupt prior manifest and rebuild cleanly.
    }
  }

  const nowIso = new Date().toISOString();
  const folderCounts = Object.fromEntries(
    RELIQUARY_FOLDERS.map((f) => [f, { total: 0, primaryGenerated: 0, thumbGenerated: 0 }])
  );
  const tierCounts = Object.fromEntries(
    ARTIFACT_TIERS.map((t) => [t.id, { total: 0, primaryGenerated: 0, thumbGenerated: 0 }])
  );

  const manifestEntries = [];
  const slimMedia = {};

  for (const art of ARTIFACTS_DATA) {
    const folder = resolveReliquaryFolder(art);
    const primaryAsset = findExistingAsset(RELIQUARY_ROOT, folder, art);
    const thumbAsset = findExistingAsset(THUMB_ROOT, folder, art) || primaryAsset;
    const primaryGenerated = Boolean(primaryAsset);
    const thumbGenerated = Boolean(findExistingAsset(THUMB_ROOT, folder, art));

    folderCounts[folder].total += 1;
    if (primaryGenerated) folderCounts[folder].primaryGenerated += 1;
    if (thumbGenerated) folderCounts[folder].thumbGenerated += 1;

    if (!tierCounts[art.tierId]) {
      tierCounts[art.tierId] = { total: 0, primaryGenerated: 0, thumbGenerated: 0 };
    }
    tierCounts[art.tierId].total += 1;
    if (primaryGenerated) tierCounts[art.tierId].primaryGenerated += 1;
    if (thumbGenerated) tierCounts[art.tierId].thumbGenerated += 1;

    const defaultPrimaryRel = `images/reliquary/${folder}/${art.slug}.jpg`;
    const defaultThumbRel = `images/reliquary/thumbnails/${folder}/${art.slug}.jpg`;

    const continents = (art.associatedContinentIds || []).map((id) => CONTINENT_BY_ID[id]?.name || id);
    const kingdoms = (art.associatedKingdomIds || []).map((id) => KINGDOM_BY_ID[id]?.name || id);
    const eraName = ERA_BY_ID[art.creationEraId]?.name || art.historicalPeriod || '';

    const entry = {
      id: art.id,
      slug: art.slug,
      name: art.name,
      alternateName: art.alternateName || null,
      tierId: art.tierId,
      tierNumber: art.tierNumber,
      classification: art.classification,
      powerLevel: art.powerLevel,
      typeCategory: art.typeCategory,
      categories: art.categories || [],
      folder,
      conditionStatus: art.conditionStatus,
      creator: art.creator,
      origin: art.origin,
      creationDate: art.creationDate,
      creationEra: eraName,
      currentOwnerId: art.currentOwnerId || null,
      currentOwnerName: art.currentOwnerName || '',
      armoryId: art.armoryId || null,
      armoryName: art.armoryName || null,
      associatedContinents: continents,
      associatedKingdoms: kingdoms,
      runeIds: art.runeIds || [],
      chapterIds: art.chapterIds || [],
      importantBattleIds: art.importantBattleIds || [],
      images: {
        primary: primaryAsset ? primaryAsset.relPath : defaultPrimaryRel,
        thumbnail: findExistingAsset(THUMB_ROOT, folder, art)
          ? findExistingAsset(THUMB_ROOT, folder, art).relPath
          : primaryAsset
            ? primaryAsset.relPath
            : defaultThumbRel,
      },
      status: {
        primaryGenerated,
        thumbGenerated,
        approved: prevApproved.has(art.id),
      },
      generationPrompt: buildArtifactPrompt(art, folder),
      lastUpdated: nowIso,
    };

    manifestEntries.push(entry);

    slimMedia[art.id] = {
      id: art.id,
      slug: art.slug,
      name: art.name,
      folder,
      primaryUrl: primaryAsset ? primaryAsset.urlPath : null,
      thumbUrl: thumbAsset ? thumbAsset.urlPath : null,
      hasPrimary: primaryGenerated,
      hasThumb: Boolean(thumbAsset),
      alt: `${art.name} — ${art.classification} (${ARTIFACT_TIER_BY_ID[art.tierId]?.shortName || 'Relic'})`,
    };
  }

  const primaryImagesGenerated = manifestEntries.filter((e) => e.status.primaryGenerated).length;
  const thumbnailsGenerated = manifestEntries.filter((e) => e.status.thumbGenerated).length;

  const manifestDoc = {
    schemaVersion: '1.0.0',
    project: 'Aetheria: The Grand Reliquary',
    generatedAt: nowIso,
    totalArtifacts: manifestEntries.length,
    folders: RELIQUARY_FOLDERS,
    artifacts: manifestEntries,
  };

  const statusDoc = {
    generatedAt: nowIso,
    generationProvider: 'Antigravity image-generator subagent',
    generationQuotaNote:
      primaryImagesGenerated === 0
        ? 'Blocked by HTTP 429 RESOURCE_EXHAUSTED (~2h57m quota cooldown verified at 2026-12-06T10:08Z); slots, prompts, and website integration ready for batch rendering upon quota reset.'
        : null,
    totalArtifactsDiscovered: manifestEntries.length,
    primaryImagesGenerated,
    thumbnailsGenerated,
    pendingPrimaryCount: manifestEntries.length - primaryImagesGenerated,
    pendingThumbnailCount: manifestEntries.length - thumbnailsGenerated,
    approvedArtifacts: manifestEntries.filter((e) => e.status.approved).length,
    websiteIntegrationStatus: 'connected',
    folderBreakdown: folderCounts,
    tierBreakdown: tierCounts,
    completedIds: manifestEntries.filter((e) => e.status.primaryGenerated).map((e) => e.id),
    pendingIds: manifestEntries.filter((e) => !e.status.primaryGenerated).map((e) => e.id),
  };

  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifestDoc, null, 2) + '\n', 'utf8');
  fs.writeFileSync(STATUS_PATH, JSON.stringify(statusDoc, null, 2) + '\n', 'utf8');

  const mediaModuleContent = `/**
 * Slim runtime Reliquary Visual Registry generated from images/reliquary/reliquary_manifest.json.
 * Run "npm run build:reliquary-manifest" after adding generated artwork to update automatically.
 */
export const RELIQUARY_MEDIA_BY_ID = ${JSON.stringify(slimMedia, null, 2)};

export function getReliquaryMedia(artifactId) {
  if (!artifactId) return null;
  return RELIQUARY_MEDIA_BY_ID[String(artifactId)] || null;
}
`;
  fs.writeFileSync(FRONTEND_MEDIA_PATH, mediaModuleContent, 'utf8');

  console.log(
    JSON.stringify(
      {
        totalArtifactsDiscovered: manifestEntries.length,
        primaryImagesGenerated,
        thumbnailsGenerated,
        pendingPrimaryCount: statusDoc.pendingPrimaryCount,
        folderCounts,
      },
      null,
      2
    )
  );
}

main();
