/**
 * AETHERIA: CANONICAL ENRICHMENT & COMPLETENESS RESOLVER
 * Guarantees every Kingdom (52) and every Leader/Transcendent (137) carries
 * full structured canon fields without duplicating hardcoded tables.
 */
import { CONTINENTS_DATA, getContinentName } from './continents.js';
import { getPowerClassification } from './powerSystem.js';
import { resolveRuneIdsFromAffinity } from './runes.js';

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
  kaelros: 'Carved around geothermal fissures during the Era II Clan Covenants after surviving Ymir-Vane’s glacial dormancy.',
  virendra: 'Rooted along ancient World-Tree boughs in Era II when druid-engineers stabilized living bio-arcane walls.',
  ashenfell: 'Raised atop deep basalt calderas during the Era II Forge Wars and mechanized in the 120 AE Rune-Boiler boom.',
  nadirah: 'Anchored onto buoyant wind-shards following 480 AE Zephyros-scale anti-gravity breakthroughs.',
  umbralis: 'Hollowed beneath Noxmourn’s twilight obsidian shelves after the First Era Schism drove surviving houses underground.',
  aethelheim: 'Built along the levitating starlight strata sealed by Celestia Prime’s orbital halo rings during late Era I.',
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

export function enrichKingdomRecord(kingdom, ruler = null) {
  if (!kingdom) return null;
  const continent = CONTINENTS_DATA.find((c) => c.id === kingdom.continentId);
  const continentName = getContinentName(kingdom.continentId);
  const runeIds = resolveRuneIdsFromAffinity(
    `${kingdom.resources?.join(' ') || ''} ${continent?.magicAffinity || ''} ${ruler?.weapon || ''}`
  );
  const finalRuneIds = runeIds.length > 0 ? runeIds : [continent?.featuredRuneIds?.[0] || 'lux-celestia'];

  const isMobilized = /mobiliz|frontline|war|siege|critical/i.test(kingdom.currentStatus || '');
  const isReforming = /reform|neutral|diplomatic|scholarly/i.test(kingdom.currentStatus || '');

  return {
    ...kingdom,
    officialName: kingdom.name,
    continentName,
    royalDynastyOrInstitution:
      kingdom.royalDynastyOrInstitution ||
      (ruler ? `${ruler.governmentAffiliation || ruler.title} (House / Seat of ${ruler.name.split(',')[0]})` : `${kingdom.name} Ruling Charter`),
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

  let firstAppearance = leader.firstAppearanceChapterId || null;
  if (!firstAppearance) {
    if (leader.id === 'tr-aeth-1' || leader.id === 'hid-3') firstAppearance = 1;
    else if (leader.id === 'ldr-aeth-4') firstAppearance = 3;
    else if (leader.id === 'ldr-nad-7') firstAppearance = 8;
    else if (leader.id === 'ldr-aeth-2') firstAppearance = 16;
    else if (leader.id === 'ldr-aeth-1') firstAppearance = 21;
    else if (leader.id === 'ldr-aeth-6') firstAppearance = 41;
    else if (leader.id === 'ldr-nad-1') firstAppearance = 45;
  }

  const uniqueAbilities =
    leader.uniqueAbilities ||
    [...(leader.abilities || []), ...(leader.secondaryAbilities || [])].slice(0, 4);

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
    personality:
      leader.personality ||
      (leader.isHiddenExistence
        ? 'Ancient, calculating, and detached from short-lived mortal dynastic squabbles unless planetary equilibrium is threatened.'
        : `Disciplined sovereign commander shaped by ${kingdom?.governmentType || continentName} doctrine and 1492 AE geopolitical pressure.`),
    background: leader.background || leader.biography,
    bloodline:
      leader.bloodline ||
      (leader.isHiddenExistence
        ? leader.ancientFaction || 'Pre-Accord Transcendent Order'
        : leader.governmentAffiliation || `Sovereign Line of ${kingdom?.name || continentName}`),
    currentLocation:
      leader.currentLocation ||
      (leader.existenceStatus === 'Alive'
        ? kingdom?.capital || continentName
        : leader.existenceStatus === 'Dormant' || leader.existenceStatus === 'Sealed'
        ? `Containment Sanctum beneath ${kingdom?.name || continentName}`
        : `Recorded in ${continentName} Imperial Archives`),
    firstAppearanceChapterId: firstAppearance,
    characterDevelopment:
      leader.characterDevelopment ||
      (leader.id === 'tr-aeth-1'
        ? 'Climbing sequentially from Lv 1 mortality back toward Lv 999 while resolving the Lv 1000 Balance Lock.'
        : `Steers ${kingdom?.name || continentName} through the escalating 1492 AE 5th Continental War convergence.`),
    allies: leader.allies || (leader.relationships || []).slice(0, 2),
    enemies:
      leader.enemies ||
      (kingdom?.diplomaticRelationships?.rivals || []).map(
        (kid) => `Hostile forces of ${resolveKingdomName(kid)}`
      ),
  };
}
