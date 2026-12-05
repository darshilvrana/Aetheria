// High-Fidelity Geographical Dataset for OneWar: Aetheria — Era of Ascension
// Features 7 Earth-inspired fictional continents with intricate natural coastlines (bays, gulfs, peninsulas, fjords),
// deterministic 3D terrain relief sampling, tectonic mountain ranges, river systems, biomes, and all 52 Sovereign Kingdoms.
import * as THREE from 'three';
import { KINGDOMS_DATA, LEADERS_DATA } from './worldData.js';
import { CONTINENTS_DATA } from './continents.js';

const CANONICAL_KINGDOM_BY_ID = new Map(KINGDOMS_DATA.map((k) => [k.id, k]));
const CANONICAL_LEADER_BY_ID = new Map(LEADERS_DATA.map((l) => [l.id, l]));
const CANONICAL_CONTINENT_BY_ID = new Map(CONTINENTS_DATA.map((c) => [c.id, c]));

// Shoelace Formula to calculate actual mathematical polygon area
export function calculatePolygonArea(pts) {
  let area = 0;
  const n = pts.length;
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    area += pts[i][0] * pts[j][1];
    area -= pts[j][0] * pts[i][1];
  }
  return Math.abs(area) / 2;
}

// Point-in-polygon ray casting test
export function isPointInPolygon(pts, x, z) {
  let inside = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const xi = pts[i][0], zi = pts[i][1];
    const xj = pts[j][0], zj = pts[j][1];
    const intersect =
      zi > z !== zj > z &&
      x < ((xj - xi) * (z - zi)) / (zj - zi || 1e-9) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

// Signed distance from (x, z) to polygon boundary (positive inside, negative outside)
export function getSignedDistanceToPolygon(pts, x, z) {
  let minDistSq = Infinity;
  const n = pts.length;
  for (let i = 0, j = n - 1; i < n; j = i++) {
    const ax = pts[j][0], az = pts[j][1];
    const bx = pts[i][0], bz = pts[i][1];
    const abx = bx - ax;
    const abz = bz - az;
    const lenSq = abx * abx + abz * abz || 1e-9;
    const t = Math.max(0, Math.min(1, ((x - ax) * abx + (z - az) * abz) / lenSq));
    const px = ax + t * abx;
    const pz = az + t * abz;
    const dx = x - px;
    const dz = z - pz;
    const dSq = dx * dx + dz * dz;
    if (dSq < minDistSq) minDistSq = dSq;
  }
  const dist = Math.sqrt(minDistSq);
  return isPointInPolygon(pts, x, z) ? dist : -dist;
}

// Deterministic 2D procedural fractal value noise for realistic terrain & coastlines
function hash2D(ix, iz, seed) {
  const n = Math.sin(ix * 127.1 + iz * 311.7 + seed * 74.7) * 43758.5453123;
  return n - Math.floor(n);
}

export function fbm2D(x, z, seed = 1, octaves = 4) {
  let value = 0;
  let amp = 0.5;
  let freq = 1.0;
  for (let o = 0; o < octaves; o++) {
    const sx = x * freq;
    const sz = z * freq;
    const ix = Math.floor(sx);
    const iz = Math.floor(sz);
    const fx = sx - ix;
    const fz = sz - iz;
    const ux = fx * fx * (3 - 2 * fx);
    const uz = fz * fz * (3 - 2 * fz);

    const a = hash2D(ix, iz, seed + o * 17);
    const b = hash2D(ix + 1, iz, seed + o * 17);
    const c = hash2D(ix, iz + 1, seed + o * 17);
    const d = hash2D(ix + 1, iz + 1, seed + o * 17);

    const nx = a + (b - a) * ux + (c - a) * uz + (a - b - c + d) * ux * uz;
    value += (nx * 2 - 1) * amp;
    freq *= 2.05;
    amp *= 0.5;
  }
  return value;
}

// Ridged multifractal helper for sharp Earth-like mountain cordilleras & escarpments
export function ridgedFbm2D(x, z, seed = 1, octaves = 4) {
  let value = 0;
  let amp = 0.5;
  let freq = 1.0;
  let weight = 1.0;
  for (let o = 0; o < octaves; o++) {
    const n = fbm2D(x * freq, z * freq, seed + o * 31, 1);
    let signal = 1.0 - Math.abs(n);
    signal = signal * signal * weight;
    weight = Math.max(0.15, Math.min(1.0, signal * 1.65));
    value += signal * amp;
    freq *= 2.15;
    amp *= 0.5;
  }
  return value;
}

// Planar map coordinates (canonical relative world positions) -> Proposed Spherical Lat/Lon Projection
export function worldToLonLatRad(x, z) {
  const lon = ((x - 2.0) / 27.5) * Math.PI;
  const lat = -(z / 16.5) * (Math.PI * 0.43);
  return { lon, lat };
}

export function lonLatRadToWorld(lon, lat) {
  const x = 2.0 + (lon / Math.PI) * 27.5;
  const z = -(lat / (Math.PI * 0.43)) * 16.5;
  return { x, z };
}

export function worldToProposedLatLon(x, z) {
  const { lon, lat } = worldToLonLatRad(x, z);
  const latDeg = Number(((lat * 180) / Math.PI).toFixed(1));
  const lonDeg = Number(((lon * 180) / Math.PI).toFixed(1));
  const ns = latDeg >= 0 ? 'N' : 'S';
  const ew = lonDeg >= 0 ? 'E' : 'W';
  return {
    latDeg,
    lonDeg,
    formattedLatLon: `${Math.abs(latDeg).toFixed(1)}°${ns}, ${Math.abs(lonDeg).toFixed(1)}°${ew}`,
    provenance: 'Proposed Cartographic Projection (derived from canonical relative anchor)',
  };
}

// Minimum distance from (x, z) to a polyline path (for carving river valleys)
function distanceToPolyline(path, x, z) {
  let minD = Infinity;
  for (let i = 0; i < path.length - 1; i++) {
    const [ax, az] = path[i];
    const [bx, bz] = path[i + 1];
    const abx = bx - ax;
    const abz = bz - az;
    const lenSq = abx * abx + abz * abz || 1e-9;
    const t = Math.max(0, Math.min(1, ((x - ax) * abx + (z - az) * abz) / lenSq));
    const px = ax + t * abx;
    const pz = az + t * abz;
    const d = Math.hypot(x - px, z - pz);
    if (d < minD) minD = d;
  }
  return minD;
}

// Sample realistic 3D terrain elevation at (x, z) for any continent
export function sampleContinentElevation(continent, x, z, precomputedSdf = null) {
  const sdf = precomputedSdf !== null ? precomputedSdf : getSignedDistanceToPolygon(continent.outline, x, z);

  // Smooth coastal shelf & abyssal slope outside coastline
  if (sdf < 0) {
    return Math.max(-0.26, sdf * 0.44);
  }

  const basePlateau = continent.elevation * 0.54;
  // Natural stepped coastal rise from beach/shelf into interior basins
  const coastBlend = Math.min(1, sdf / 0.72);
  const smoothCoast = coastBlend * coastBlend * (3 - 2 * coastBlend);

  const seed = continent.seed || 1;
  const macroNoise = fbm2D(x * 0.36, z * 0.36, seed, 4);
  const microNoise = fbm2D(x * 1.45, z * 1.45, seed + 19, 3) * 0.085;
  const ridgeDetail = ridgedFbm2D(x * 0.92, z * 0.92, seed + 41, 4);

  // Sculpted tectonic cordillera spines (crisp ridged mountain belts instead of round bulbs)
  let mountainMask = 0;
  if (continent.mountainChain && continent.mountainChain.length > 0) {
    for (let i = 0; i < continent.mountainChain.length; i++) {
      const m = continent.mountainChain[i];
      const warpX = x + fbm2D(x * 0.65, z * 0.65, seed + 7, 2) * 0.42;
      const warpZ = z + fbm2D(x * 0.65 + 9.2, z * 0.65, seed + 11, 2) * 0.42;
      const d = Math.hypot(warpX - m.x, warpZ - m.z);
      const radius = m.r * 1.65;
      if (d < radius) {
        const t = 1 - d / radius;
        mountainMask = Math.max(mountainMask, Math.pow(t, 1.45) * m.h * 0.56);
      }
    }
    // Bridge consecutive peaks into continuous jagged mountain cordilleras
    for (let i = 0; i < continent.mountainChain.length - 1; i++) {
      const m1 = continent.mountainChain[i];
      const m2 = continent.mountainChain[i + 1];
      const abx = m2.x - m1.x;
      const abz = m2.z - m1.z;
      const lenSq = abx * abx + abz * abz || 1e-9;
      if (lenSq < 22) {
        const warpX = x + fbm2D(x * 0.75, z * 0.75, seed + 23, 2) * 0.36;
        const warpZ = z + fbm2D(x * 0.75 + 4.1, z * 0.75, seed + 31, 2) * 0.36;
        const t = Math.max(0, Math.min(1, ((warpX - m1.x) * abx + (warpZ - m1.z) * abz) / lenSq));
        const px = m1.x + t * abx;
        const pz = m1.z + t * abz;
        const d = Math.hypot(warpX - px, warpZ - pz);
        const avgR = ((m1.r + m2.r) * 0.5) * 1.15;
        if (d < avgR) {
          const falloff = 1 - d / avgR;
          const avgH = (m1.h + m2.h) * 0.5;
          mountainMask = Math.max(mountainMask, Math.pow(falloff, 1.35) * avgH * 0.46);
        }
      }
    }
  }

  const mountainUplift = mountainMask * (0.34 + ridgeDetail * 0.92);

  // Carve winding river valleys
  let riverCarve = 0;
  if (continent.rivers && continent.rivers.length > 0) {
    for (let i = 0; i < continent.rivers.length; i++) {
      const d = distanceToPolyline(continent.rivers[i], x, z);
      if (d < 0.38) {
        const t = 1 - d / 0.38;
        riverCarve = Math.max(riverCarve, t * t * 0.13);
      }
    }
  }

  const h =
    0.03 +
    smoothCoast * (basePlateau + macroNoise * 0.13 + ridgeDetail * 0.06) +
    microNoise * smoothCoast +
    mountainUplift * Math.min(1, sdf / 0.32) -
    riverCarve * Math.min(1, sdf / 0.25);

  return Math.max(0.015, h);
}

// High-resolution natural irregular coastline (bays, fjords, capes, peninsulas)
// Ensures fractal indentations never clip nearby canonical kingdom coordinates.
function generateNaturalCoastline(anchors, numPoints = 192, seed = 1, roughness = 0.48, protectedCoords = []) {
  const v3 = anchors.map(([x, z]) => new THREE.Vector3(x, 0, z));
  const curve = new THREE.CatmullRomCurve3(v3, true, 'catmullrom', 0.42);
  const rawPts = curve.getSpacedPoints(numPoints);

  return rawPts.slice(0, numPoints).map((p, idx) => {
    const prev = rawPts[(idx - 1 + numPoints) % numPoints];
    const next = rawPts[(idx + 1) % numPoints];
    const tx = next.x - prev.x;
    const tz = next.z - prev.z;
    const len = Math.hypot(tx, tz) || 1;
    const nx = -tz / len;
    const nz = tx / len;

    // Multi-frequency bays/peninsulas + rugged rocky coves
    const nBay = fbm2D(p.x * 0.42, p.z * 0.42, seed * 11, 3) * 0.72;
    const nCove = fbm2D(p.x * 1.15, p.z * 1.15, seed * 29, 3) * 0.42;
    const nCliff = Math.sin((idx / numPoints) * Math.PI * 26 + seed * 4.3) * 0.14;
    let offset = (nBay + nCove + nCliff) * roughness;

    // Never push inward past any protected kingdom seat
    if (offset < 0 && protectedCoords.length > 0) {
      for (let k = 0; k < protectedCoords.length; k++) {
        const [kx, kz] = protectedCoords[k];
        const d = Math.hypot(p.x - kx, p.z - kz);
        if (d < 1.15) {
          offset = Math.max(offset, 0.08);
          break;
        }
      }
    }

    return [
      Number((p.x + nx * offset).toFixed(2)),
      Number((p.z + nz * offset).toFixed(2)),
    ];
  });
}

function generateIslandOutline(ix, iz, radius, seed = 1) {
  const numPts = 20;
  const pts = [];
  for (let i = 0; i < numPts; i++) {
    const ang = (i / numPts) * Math.PI * 2;
    const n = fbm2D(Math.cos(ang) * 1.4 + ix, Math.sin(ang) * 1.4 + iz, seed + i * 0.1, 2);
    const r = radius * (0.72 + (n * 0.5 + 0.5) * 0.62);
    pts.push([Number((ix + Math.cos(ang) * r).toFixed(2)), Number((iz + Math.sin(ang) * r).toFixed(2))]);
  }
  return pts;
}

// ==========================================
// ALL 52 SOVEREIGN KINGDOMS (Geographically Anchored inside New Continents)
// ==========================================
const RAW_MAP_KINGDOMS = [
  // --- SOLARIA (8 KINGDOMS) ---
  {
    id: 'k-sol-1',
    name: 'Grand Sun Kingdom of Aethelgard',
    continentId: 'solaria',
    coords: [8.8, -7.4],
    capital: 'Aethelgard, City of Dawn',
    militaryStrength: 98,
    population: '22.4M',
    isCapital: true,
    sigil: 'Solar Crown & Golden Scepter',
    description: 'The imperial crownland and seat of the High Sovereign Caesar.'
  },
  {
    id: 'k-sol-2',
    name: 'Radiant March of Aurelia',
    continentId: 'solaria',
    coords: [4.8, -9.2],
    capital: 'Aurelia Citadel',
    militaryStrength: 90,
    population: '14.8M',
    isCapital: false,
    sigil: 'Solar Falcon',
    description: 'Western frontier fortress march home to high-velocity sniper regiments.'
  },
  {
    id: 'k-sol-3',
    name: 'Grand Duchy of Luminis',
    continentId: 'solaria',
    coords: [7.2, -10.8],
    capital: 'Luminis Valley',
    militaryStrength: 85,
    population: '16.2M',
    isCapital: false,
    sigil: 'Prismatic Sunburst',
    description: 'Fertile northern agricultural river valley and silk weaving guild center.'
  },
  {
    id: 'k-sol-4',
    name: 'Veritas Free Republic',
    continentId: 'solaria',
    coords: [11.8, -11.4],
    capital: 'Veritas City',
    militaryStrength: 79,
    population: '18.1M',
    isCapital: false,
    sigil: 'Scales of Radiant Justice',
    description: 'Northeastern constitutional republic and continental legal academy.'
  },
  {
    id: 'k-sol-5',
    name: 'Holy Patriarchate of Sol-Caelum',
    continentId: 'solaria',
    coords: [15.4, -9.8],
    capital: 'Sol-Caelum Sanctum',
    militaryStrength: 88,
    population: '11.5M',
    isCapital: false,
    sigil: 'Holy Solar Halo',
    description: 'Ancient monastic priesthood guarding celestial light relics.'
  },
  {
    id: 'k-sol-6',
    name: 'Sovereign Principality of Aurumvale',
    continentId: 'solaria',
    coords: [16.2, -6.6],
    capital: 'Aurumvale Bastion',
    militaryStrength: 78,
    population: '9.4M',
    isCapital: false,
    sigil: 'Golden Horn of Plenty',
    description: 'The wealthiest banking principality, underwriting continental currencies.'
  },
  {
    id: 'k-sol-7',
    name: 'Grand Reach of Caelumgard',
    continentId: 'solaria',
    coords: [13.2, -4.6],
    capital: 'Caelumgard Spires',
    militaryStrength: 83,
    population: '12.3M',
    isCapital: false,
    sigil: 'Sky Lance & Griffin',
    description: 'Perched along southeastern mountain passes, breeding giant war-eagles.'
  },
  {
    id: 'k-sol-8',
    name: 'Aegis Fortress-Kingdom of Veritas',
    continentId: 'solaria',
    coords: [3.8, -6.4],
    capital: 'The Iron Aegis Citadel',
    militaryStrength: 86,
    population: '8.7M',
    isCapital: false,
    sigil: 'Tower Shield of Dawn',
    description: 'Southwestern coastal bastion guarding maritime straits against dreadnought fleets.'
  },

  // --- KAELROS (8 KINGDOMS) ---
  {
    id: 'k-kael-1',
    name: 'High Jarls Kingdom of Frostspire',
    continentId: 'kaelros',
    coords: [-11.8, -8.4],
    capital: 'Frostspire Hold',
    militaryStrength: 95,
    population: '16.5M',
    isCapital: true,
    sigil: 'Crowned Frost-Dragon Skull',
    description: 'Capital seat of the High Jarls carved directly into a geothermal active caldera.'
  },
  {
    id: 'k-kael-2',
    name: 'Boreal Glacial Principality',
    continentId: 'kaelros',
    coords: [-17.2, -8.8],
    capital: 'Boreal Bastion',
    militaryStrength: 84,
    population: '8.2M',
    isCapital: false,
    sigil: 'Twin Ice Axes',
    description: 'Far-west glacial fortress defending against deep sea leviathans.'
  },
  {
    id: 'k-kael-3',
    name: 'Thunderhold Jarl-Domain',
    continentId: 'kaelros',
    coords: [-16.0, -11.4],
    capital: 'Thunderhold Chasm',
    militaryStrength: 89,
    population: '11.0M',
    isCapital: false,
    sigil: 'Rune of Howling Blizzard',
    description: 'Northwest canyon domain commanding frost-behemoth cavalry units.'
  },
  {
    id: 'k-kael-4',
    name: 'Ironmark Sovereign Clanland',
    continentId: 'kaelros',
    coords: [-8.2, -11.4],
    capital: 'Ironmark Keep',
    militaryStrength: 81,
    population: '9.8M',
    isCapital: false,
    sigil: 'Iron Anvil & Frost Lily',
    description: 'Northern permafrost forge masters crafting cryo-hardened armor.'
  },
  {
    id: 'k-kael-5',
    name: 'Glacius Free Fjord Confederation',
    continentId: 'kaelros',
    coords: [-6.2, -9.2],
    capital: 'Glacius Harbour',
    militaryStrength: 76,
    population: '13.4M',
    isCapital: false,
    sigil: 'Iceberg Galleon',
    description: 'Northeastern maritime trade fjord linking Frosthollow with Zarathune.'
  },
  {
    id: 'k-kael-6',
    name: 'Nordspire Runic Bastion',
    continentId: 'kaelros',
    coords: [-6.5, -7.2],
    capital: 'Nordspire Apex',
    militaryStrength: 87,
    population: '7.6M',
    isCapital: false,
    sigil: 'Permafrost Obelisk',
    description: 'Ancient runic monastery preserving pre-Cataclysm kinetic scriptures.'
  },
  {
    id: 'k-kael-7',
    name: 'Stormhaven Maritime Realm',
    continentId: 'kaelros',
    coords: [-9.6, -6.2],
    capital: 'Stormhaven Docks',
    militaryStrength: 82,
    population: '10.1M',
    isCapital: false,
    sigil: 'Harpoon & Wave',
    description: 'Equips armored icebreaker dreadnoughts patrolling the Sea of Embers.'
  },
  {
    id: 'k-kael-8',
    name: 'Frost-Vein Mining Directorate',
    continentId: 'kaelros',
    coords: [-14.8, -6.8],
    capital: 'Sub-Zero Shaft Alpha',
    militaryStrength: 75,
    population: '6.9M',
    isCapital: false,
    sigil: 'Crossed Pneumatic Drills',
    description: 'Deep-earth steam drilling facilities harvesting cryo-energy crystals.'
  },

  // --- VIRENDRA (8 KINGDOMS) ---
  {
    id: 'k-vir-1',
    name: 'Canopy Sovereign Kingdom of Yggdrasis',
    continentId: 'virendra',
    coords: [12.4, 5.6],
    capital: 'Yggdrasis, The Root-Spire',
    militaryStrength: 96,
    population: '21.0M',
    isCapital: true,
    sigil: 'The World-Tree in Bloom',
    description: 'Sprawling stratospheric capital woven directly into the heart of the World-Tree.'
  },
  {
    id: 'k-vir-2',
    name: 'Sylva Arch-Dominion',
    continentId: 'virendra',
    coords: [9.2, 2.6],
    capital: 'Sylva Heartgrove',
    militaryStrength: 87,
    population: '14.2M',
    isCapital: false,
    sigil: 'Emerald Stag Antlers',
    description: 'Northwest primordial forest realm commanding beast-tamer legions.'
  },
  {
    id: 'k-vir-3',
    name: 'Biom-Synthesis Guildland',
    continentId: 'virendra',
    coords: [13.0, 2.0],
    capital: 'Synthesis Hive-Spire',
    militaryStrength: 80,
    population: '11.8M',
    isCapital: false,
    sigil: 'Double Helix Leaf',
    description: 'Alchemical laboratories synthesizing regenerative battle salves.'
  },
  {
    id: 'k-vir-4',
    name: 'Arbor Reach Principality',
    continentId: 'virendra',
    coords: [16.0, 3.2],
    capital: 'Arbor Redoubt',
    militaryStrength: 84,
    population: '10.5M',
    isCapital: false,
    sigil: 'Iron-Oak Shield',
    description: 'Northeastern border fortress with living timber walls that heal from damage.'
  },
  {
    id: 'k-vir-5',
    name: 'Evergreen Canopy Commonwealth',
    continentId: 'virendra',
    coords: [16.8, 5.8],
    capital: 'Sky-Branch City',
    militaryStrength: 78,
    population: '16.0M',
    isCapital: false,
    sigil: 'Interlaced Vine Wheel',
    description: 'Eastern trade canopy suspended across miles of interconnected branch ways.'
  },
  {
    id: 'k-vir-6',
    name: 'Flora-Vales Sovereign March',
    continentId: 'virendra',
    coords: [14.8, 8.8],
    capital: 'Vales Haven',
    militaryStrength: 82,
    population: '12.6M',
    isCapital: false,
    sigil: 'Bioluminescent Orchid',
    description: 'Southeastern agricultural basin harvesting rare medicinal flora.'
  },
  {
    id: 'k-vir-7',
    name: 'Root-Bastion Druidic Theocracy',
    continentId: 'virendra',
    coords: [11.8, 10.8],
    capital: 'Root Sanctuary',
    militaryStrength: 89,
    population: '9.3M',
    isCapital: false,
    sigil: 'Roots Encoiling Earth',
    description: 'Southern druidic temple guarding the deep subterranean taproots.'
  },
  {
    id: 'k-vir-8',
    name: 'Verdant Coast Free Ports',
    continentId: 'virendra',
    coords: [8.8, 8.2],
    capital: 'Port Verdant',
    militaryStrength: 74,
    population: '15.4M',
    isCapital: false,
    sigil: 'Living Timber Galleon',
    description: 'Thriving southwest maritime delta connecting Thornwyld with the Azure Basin.'
  },

  // --- ASHENFELL (8 KINGDOMS) ---
  {
    id: 'k-ash-1',
    name: 'Iron Citadel of Vulcanus',
    continentId: 'ashenfell',
    coords: [-13.2, 0.8],
    capital: 'Vulcanus Citadel',
    militaryStrength: 99,
    population: '25.0M',
    isCapital: true,
    sigil: 'Flaming Mechanical Forge-Hammer',
    description: 'Industrial war machine capital and command center of the Forge-Lords.'
  },
  {
    id: 'k-ash-2',
    name: 'Emberfall Industrial Hegemony',
    continentId: 'ashenfell',
    coords: [-17.6, -1.2],
    capital: 'Emberfall Works',
    militaryStrength: 92,
    population: '18.4M',
    isCapital: false,
    sigil: 'Molten Gear & Ingot',
    description: 'Northwest blast foundries operating 24-hour dreadnought assembly lines.'
  },
  {
    id: 'k-ash-3',
    name: 'Basalt Blast Fortress Domain',
    continentId: 'ashenfell',
    coords: [-14.0, -1.9],
    capital: 'Basalt Bastion',
    militaryStrength: 88,
    population: '12.0M',
    isCapital: false,
    sigil: 'Obsidian Rampart',
    description: 'Northern frontier bunker complex armed with railway mortar artillery.'
  },
  {
    id: 'k-ash-4',
    name: 'Pyro-Salt Free Guilds Republic',
    continentId: 'ashenfell',
    coords: [-10.4, -1.0],
    capital: 'Salt-Spire City',
    militaryStrength: 80,
    population: '14.6M',
    isCapital: false,
    sigil: 'Combustion Flask',
    description: 'Northeastern alchemical syndicate controlling continental fire-powder production.'
  },
  {
    id: 'k-ash-5',
    name: 'Ironclad Steam Directorate',
    continentId: 'ashenfell',
    coords: [-8.6, 0.9],
    capital: 'Steam-Works Zenith',
    militaryStrength: 86,
    population: '13.2M',
    isCapital: false,
    sigil: 'Pressurized Steam Valve',
    description: 'Pioneered high-pressure steam turbines used in land cruisers and siege tanks.'
  },
  {
    id: 'k-ash-6',
    name: 'Vulcan Foundry Principality',
    continentId: 'ashenfell',
    coords: [-10.5, 3.1],
    capital: 'Foundry Peak',
    militaryStrength: 84,
    population: '11.0M',
    isCapital: false,
    sigil: 'Twin Smelting Crucibles',
    description: 'Southeastern weapon foundries forging heavy anti-titan armor plating.'
  },
  {
    id: 'k-ash-7',
    name: 'Ash-Crags Military Command',
    continentId: 'ashenfell',
    coords: [-13.6, 3.8],
    capital: 'Crags Redoubt',
    militaryStrength: 89,
    population: '9.8M',
    isCapital: false,
    sigil: 'Crossed Carbines in Ash',
    description: 'Southern trench-line fortifications facing the Abyssal trenchlands.'
  },
  {
    id: 'k-ash-8',
    name: 'Obsidian Munitions Union',
    continentId: 'ashenfell',
    coords: [-18.2, 1.4],
    capital: 'Black-Powder Hold',
    militaryStrength: 83,
    population: '10.2M',
    isCapital: false,
    sigil: 'Obsidian Cannon-Ball',
    description: 'Southwestern arsenal holding vast strategic munitions reserves.'
  },

  // --- NADIRAH (7 KINGDOMS) ---
  {
    id: 'k-nad-1',
    name: 'High Apex Cloud Kingdom of Aero-Nadir',
    continentId: 'nadirah',
    coords: [0.0, 0.2],
    capital: 'Aero-Nadir Apex',
    militaryStrength: 94,
    population: '15.6M',
    isCapital: true,
    sigil: 'Winged Airship over Cloud Crest',
    description: 'Central sky-citadel commanding planetary air-trade routes and sky fleets.'
  },
  {
    id: 'k-nad-2',
    name: 'Altair Floating Citadel Realm',
    continentId: 'nadirah',
    coords: [-2.1, -1.2],
    capital: 'Altair Palace',
    militaryStrength: 86,
    population: '10.4M',
    isCapital: false,
    sigil: 'Anti-Grav Levitating Monolith',
    description: 'Northwest suspended palace kingdom anchored by gravity-reversal runes.'
  },
  {
    id: 'k-nad-3',
    name: 'Strato-Haven Guild Fleetland',
    continentId: 'nadirah',
    coords: [1.8, -1.3],
    capital: 'Haven Harbor-in-the-Sky',
    militaryStrength: 79,
    population: '12.8M',
    isCapital: false,
    sigil: 'Brass Compass & Cloud Anchor',
    description: 'Northeastern dry-dock sky yards servicing merchant and military dirigibles.'
  },
  {
    id: 'k-nad-4',
    name: 'Nimbus Wind-Docks Free Republic',
    continentId: 'nadirah',
    coords: [3.3, 0.3],
    capital: 'Nimbus City',
    militaryStrength: 75,
    population: '14.0M',
    isCapital: false,
    sigil: 'Zephyr Propeller Blade',
    description: 'Eastern trade hub where aerocrystal batteries are charged by jet streams.'
  },
  {
    id: 'k-nad-5',
    name: 'Hover-Spire Anti-Grav Principality',
    continentId: 'nadirah',
    coords: [2.2, 2.3],
    capital: 'Hover-Spire Sanctum',
    militaryStrength: 82,
    population: '8.9M',
    isCapital: false,
    sigil: 'Inverted Crystal Spire',
    description: 'Southeastern research academy engineering anti-gravity battleship cores.'
  },
  {
    id: 'k-nad-6',
    name: 'Zephyr Corsairs Sovereign Dominion',
    continentId: 'nadirah',
    coords: [-1.5, 2.5],
    capital: 'The Corsair Eyrie',
    militaryStrength: 88,
    population: '7.5M',
    isCapital: false,
    sigil: 'Crossed Cutlasses over Storm Cloud',
    description: 'Southern cloud-cliffs harboring elite privateer sky-diver boarding squads.'
  },
  {
    id: 'k-nad-7',
    name: 'Cloud-Crest Sky Patrol Domain',
    continentId: 'nadirah',
    coords: [-3.3, 0.6],
    capital: 'Cloud-Crest Watch',
    militaryStrength: 84,
    population: '9.2M',
    isCapital: false,
    sigil: 'Lookout Telescope & Wing',
    description: 'Western observation towers warning against storm leviathans and enemy fleets.'
  },

  // --- UMBRALIS (7 KINGDOMS) ---
  {
    id: 'k-umb-1',
    name: 'Subterranean Sovereign Kingdom of Nox-Eternal',
    continentId: 'umbralis',
    coords: [-11.6, 9.8],
    capital: 'Nox-Eternal',
    militaryStrength: 96,
    population: '19.2M',
    isCapital: true,
    sigil: 'Eclipse Sun Behind Abyssal Spire',
    description: 'Bioluminescent underworld empire built into colossal oceanic abyssal trenches.'
  },
  {
    id: 'k-umb-2',
    name: 'Abyssal Void Gate Bastion',
    continentId: 'umbralis',
    coords: [-15.4, 8.2],
    capital: 'The Void Gate',
    militaryStrength: 91,
    population: '11.4M',
    isCapital: false,
    sigil: 'Void Singularity Ring',
    description: 'Northwest fortification guarding the rift where primordial darkness leaks.'
  },
  {
    id: 'k-umb-3',
    name: 'Dusk-Veil Assassin Dominion',
    continentId: 'umbralis',
    coords: [-11.8, 7.6],
    capital: 'Dusk Spire',
    militaryStrength: 87,
    population: '8.6M',
    isCapital: false,
    sigil: 'Venomous Shadow Dagger',
    description: 'Northern training halls for veil-step assassins and covert shadow agents.'
  },
  {
    id: 'k-umb-4',
    name: 'Obsidian Chasm Mining Kingdom',
    continentId: 'umbralis',
    coords: [-8.2, 8.4],
    capital: 'Chasm Forge',
    militaryStrength: 83,
    population: '13.0M',
    isCapital: false,
    sigil: 'Pickaxe of Void-Iron',
    description: 'Northeastern mines harvesting void-ore capable of absorbing magical energy.'
  },
  {
    id: 'k-umb-5',
    name: 'Eclipse Trench Free Syndicate',
    continentId: 'umbralis',
    coords: [-8.8, 11.2],
    capital: 'Shadow Trench Market',
    militaryStrength: 77,
    population: '15.5M',
    isCapital: false,
    sigil: 'Black Pearl in Kraken Claws',
    description: 'Eastern subterranean market trading in forbidden grimoires and poisons.'
  },
  {
    id: 'k-umb-6',
    name: 'Gloom-Spire Alchemy Patriarchate',
    continentId: 'umbralis',
    coords: [-12.2, 12.8],
    capital: 'Gloom-Spire Altar',
    militaryStrength: 84,
    population: '10.8M',
    isCapital: false,
    sigil: 'Luminescent Mushroom & Skull',
    description: 'Southern caverns cultivating bioluminescent fungi and shadow elixirs.'
  },
  {
    id: 'k-umb-7',
    name: 'Veil-Bound Espionage Directorate',
    continentId: 'umbralis',
    coords: [-15.0, 10.8],
    capital: 'Veil Directorate',
    militaryStrength: 85,
    population: '7.8M',
    isCapital: false,
    sigil: 'Seven Secret Masks',
    description: 'Southwestern intelligence bureau coordinating planetary espionage networks.'
  },

  // --- AETHELHEIM (6 KINGDOMS) ---
  {
    id: 'k-aeth-1',
    name: 'Celestial Spire Kingdom of Zenith',
    continentId: 'aethelheim',
    coords: [22.8, -1.6],
    capital: 'The Zenith Spire',
    militaryStrength: 99,
    population: '14.5M',
    isCapital: true,
    sigil: 'Seven Astral Pillars of Creation',
    description: 'The holiest summit on Aetheria where the Supreme Assembly gathers.'
  },
  {
    id: 'k-aeth-2',
    name: 'Astral Prism High Theocracy',
    continentId: 'aethelheim',
    coords: [20.9, -3.5],
    capital: 'Astral Sanctum',
    militaryStrength: 93,
    population: '9.2M',
    isCapital: false,
    sigil: 'Prismatic Starlight Diamond',
    description: 'Northwest sacred plateau focusing celestial starlight into reality anchors.'
  },
  {
    id: 'k-aeth-3',
    name: 'Starlight Ring Sanctuary',
    continentId: 'aethelheim',
    coords: [24.6, -3.3],
    capital: 'Ring-Hold Alpha',
    militaryStrength: 88,
    population: '7.8M',
    isCapital: false,
    sigil: 'Orbital Starlight Ring',
    description: 'Northeastern ring sanctuary training astral paladins in divine runes.'
  },
  {
    id: 'k-aeth-4',
    name: 'Halo Monolithic Commonwealth',
    continentId: 'aethelheim',
    coords: [25.0, -1.2],
    capital: 'Monolith Academy',
    militaryStrength: 85,
    population: '11.0M',
    isCapital: false,
    sigil: 'Floating Crystal Monolith',
    description: 'Eastern academy recording planetary history and cosmic leylines.'
  },
  {
    id: 'k-aeth-5',
    name: 'Prism-Plateau Holy Monarchy',
    continentId: 'aethelheim',
    coords: [23.8, 0.9],
    capital: 'Prism City',
    militaryStrength: 90,
    population: '8.5M',
    isCapital: false,
    sigil: 'Crown of Starlight Crystals',
    description: 'Southeastern crystalline valley cultivating celestial ascension elixirs.'
  },
  {
    id: 'k-aeth-6',
    name: 'Ethereal Anchor Sovereign Watch',
    continentId: 'aethelheim',
    coords: [20.7, -0.5],
    capital: 'Watch of the Pillars',
    militaryStrength: 92,
    population: '6.4M',
    isCapital: false,
    sigil: 'Golden Astral Anchor',
    description: 'Southwestern bastion maintaining the planetary gravity stabilization anchors.'
  }
];

export const ALL_52_KINGDOMS = RAW_MAP_KINGDOMS.map((mk) => {
  const canonical = CANONICAL_KINGDOM_BY_ID.get(mk.id);
  const proposedCoords = worldToProposedLatLon(mk.coords[0], mk.coords[1]);
  if (!canonical) return { ...mk, proposedCoords };
  const ruler = canonical.rulerLeaderId ? CANONICAL_LEADER_BY_ID.get(canonical.rulerLeaderId) : null;
  return {
    ...mk,
    proposedCoords,
    name: canonical.name,
    continentId: canonical.continentId,
    capital: canonical.capital,
    militaryStrength: canonical.militaryStrength,
    population: canonical.population,
    sigil: canonical.sigil,
    description: canonical.description,
    rulerLeaderId: canonical.rulerLeaderId,
    rulerName: ruler?.name || null,
    rulerLevel: ruler?.powerLevel ?? null,
    empireId: canonical.empireId,
    currentStatus: canonical.currentStatus,
    governmentType: canonical.governmentType,
  };
});

export const KINGDOMS_BY_CONTINENT = ALL_52_KINGDOMS.reduce((acc, k) => {
  if (!acc[k.continentId]) acc[k.continentId] = [];
  acc[k.continentId].push(k);
  return acc;
}, {});

/**
 * Geography-aware Territorial Partitioning inside any Continent.
 * Warps distances along tectonic/river ridge noise so all 52 kingdoms occupy
 * distinct, natural geographical territories with organic watershed borders.
 */
export function sampleKingdomTerritoryAt(continent, wx, wz) {
  const list = KINGDOMS_BY_CONTINENT[continent.id];
  if (!list || list.length === 0) return null;

  const seed = continent.seed || 1;
  const warpX = fbm2D(wx * 0.58, wz * 0.58, seed + 77, 3) * 0.68;
  const warpZ = fbm2D(wx * 0.58 + 13.7, wz * 0.58, seed + 93, 3) * 0.68;
  const qx = wx + warpX;
  const qz = wz + warpZ;

  let bestK = list[0];
  let bestD = Infinity;
  let secondK = list[0];
  let secondD = Infinity;

  for (let i = 0; i < list.length; i++) {
    const k = list[i];
    const [kx, kz] = k.coords;
    const rawDist = Math.hypot(qx - kx, qz - kz);
    // Keep a small radius cleanly anchored around the capital seat
    const anchorProtect = Math.hypot(wx - kx, wz - kz) < 0.72 ? -0.45 : 0;
    const d = rawDist + anchorProtect;
    if (d < bestD) {
      secondD = bestD;
      secondK = bestK;
      bestD = d;
      bestK = k;
    } else if (d < secondD) {
      secondD = d;
      secondK = k;
    }
  }

  return {
    kingdom: bestK,
    runnerUp: secondK,
    borderDist: Math.max(0, (secondD - bestD) * 0.5),
  };
}

// ==========================================
// 7 CONTINENTS — EARTH-INSPIRED GLOBAL GEOGRAPHY
// ==========================================
const RAW_CONTINENTS = [
  {
    id: 'solaria',
    name: 'Zarathune',
    title: 'The Imperial Crownland',
    seed: 11,
    targetAreaPct: 21.0,
    capital: 'Aethelgard, City of Dawn',
    capitalCoord: [8.8, -7.4],
    center: [9.8, -7.8],
    elevation: 0.42,
    highlandElevation: 0.72,
    baseColor: '#6D4B16',
    highlandColor: '#AD7F29',
    peakColor: '#FEF3C7',
    coastColor: '#E0AC48',
    accentGlow: '#F59E0B',
    biomeType: 'imperial_plains',
    kingdomsCount: 8,
    supremesCount: 7,
    climate: 'Temperate sunlit plains, golden steppes, radiant river basins',
    terrain: 'Eurasia-scale fertile deltas, the Great Dawn Peninsula, Southern Solar Gulf, and Sol-Rune Alps',
    governingBody: 'Solar Imperial Hegemony',
    description: 'The political and military epicenter of Aetheria. Spanning the northern eastern hemisphere, its fertile river valleys, sunlit steppes, and maritime peninsulas are guarded by marble bastions.',
    // Eurasia-inspired wide landmass with Western Dawn Peninsula, Northern Luminis Bay, Southern Solar Gulf, and Eastern Cape
    anchors: [
      [1.8, -6.5], [2.4, -8.5], [3.6, -10.8], [5.8, -12.6], [7.8, -11.8],
      [9.4, -13.2], [12.5, -13.5], [15.4, -12.2], [17.8, -10.2], [18.5, -7.8],
      [17.8, -5.0], [16.0, -3.5], [13.5, -3.2], [11.6, -5.2], [9.6, -6.0],
      [7.6, -4.5], [5.4, -4.2], [3.2, -5.0]
    ],
    mountainChain: [
      { x: 4.5, z: -10.8, h: 0.95, r: 0.85 },
      { x: 6.4, z: -9.8, h: 1.2, r: 0.95 },
      { x: 8.6, z: -9.2, h: 1.35, r: 1.05 },
      { x: 11.2, z: -9.5, h: 1.25, r: 0.95 },
      { x: 13.8, z: -8.2, h: 1.15, r: 0.9 },
      { x: 15.8, z: -7.6, h: 0.95, r: 0.78 }
    ],
    rivers: [
      [[8.6, -9.2], [8.8, -7.4], [8.2, -5.8], [7.6, -4.5]],
      [[11.2, -9.5], [11.8, -7.6], [12.2, -5.8], [11.6, -5.2]],
      [[6.4, -9.8], [5.2, -8.0], [4.2, -6.6], [3.2, -5.0]]
    ],
    forestZones: [
      { x: 6.2, z: -10.6, count: 9, radius: 1.3, color: '#85A33E' },
      { x: 10.6, z: -11.4, count: 8, radius: 1.4, color: '#6D8C32' },
      { x: 14.4, z: -5.4, count: 7, radius: 1.1, color: '#789638' }
    ],
    desertZones: [
      { x: 14.5, z: -9.2, radius: 1.8 }
    ],
    islands: [
      { x: 18.9, z: -4.2, r: 0.55, name: 'Isle of Sol' },
      { x: 17.6, z: -11.8, r: 0.48, name: 'Dawn-Beacon Atoll' },
      { x: 9.8, z: -4.2, r: 0.36, name: 'Crown Gulf Isle' }
    ]
  },
  {
    id: 'virendra',
    name: 'Thornwyld',
    title: 'The Verdant Canopy',
    seed: 23,
    targetAreaPct: 18.5,
    capital: 'Yggdrasis, The Root-Spire',
    capitalCoord: [12.4, 5.6],
    center: [12.5, 6.2],
    elevation: 0.38,
    highlandElevation: 0.66,
    baseColor: '#123A24',
    highlandColor: '#21663F',
    peakColor: '#A7F3D0',
    coastColor: '#3EB472',
    accentGlow: '#00FF9D',
    biomeType: 'emerald_rainforest',
    kingdomsCount: 8,
    supremesCount: 7,
    climate: 'Bioluminescent rainforests, towering world-trees, humid mist valleys',
    terrain: 'Broad northern jungle shoulder, Western Verdant Gulf, central highland spine, and Southern Root Cape',
    governingBody: 'Arch-Druidic Conclave',
    description: 'A vast equatorial-southern continent where ancient trees soar miles into the stratosphere. Its western gulf, mangrove deltas, and terraced highlands pulse with living bio-arcane energy.',
    // Africa & Tropical Subcontinent inspired: broad northern shoulder, western indented gulf, eastern horn, tapering southern cape
    anchors: [
      [6.8, 2.2], [8.8, 1.0], [11.8, 0.8], [15.2, 1.4], [17.6, 3.0],
      [18.6, 5.4], [17.2, 7.6], [15.6, 9.8], [13.8, 11.8], [11.8, 13.0],
      [10.2, 11.6], [9.4, 9.4], [7.6, 7.8], [7.8, 5.8], [6.6, 4.0]
    ],
    mountainChain: [
      { x: 10.6, z: 3.4, h: 0.9, r: 0.8 },
      { x: 13.2, z: 4.0, h: 1.05, r: 0.9 },
      { x: 14.8, z: 6.4, h: 1.0, r: 0.85 },
      { x: 13.2, z: 8.8, h: 0.85, r: 0.78 }
    ],
    rivers: [
      [[13.2, 4.0], [12.4, 5.6], [10.8, 7.4], [9.4, 9.4]],
      [[14.8, 6.4], [15.8, 5.2], [17.0, 4.4], [18.0, 4.2]],
      [[13.2, 8.8], [12.2, 10.4], [11.8, 12.2]]
    ],
    forestZones: [
      { x: 9.6, z: 3.8, count: 14, radius: 1.6, color: '#10B981' },
      { x: 12.6, z: 6.2, count: 16, radius: 1.8, color: '#059669' },
      { x: 15.6, z: 5.0, count: 12, radius: 1.5, color: '#34D399' },
      { x: 12.2, z: 10.2, count: 10, radius: 1.3, color: '#10B981' }
    ],
    islands: [
      { x: 19.2, z: 7.4, r: 0.58, name: 'Spore-Canopy Isle' },
      { x: 15.4, z: 12.6, r: 0.46, name: 'Verdant Shoals' },
      { x: 7.2, z: 10.2, r: 0.35, name: 'Mangrove Cay' }
    ]
  },
  {
    id: 'ashenfell',
    name: 'Vulkrath',
    title: 'The Forge of Steel & Fire',
    seed: 37,
    targetAreaPct: 17.5,
    capital: 'Vulcanus Citadel',
    capitalCoord: [-13.2, 0.8],
    center: [-13.5, 0.8],
    elevation: 0.48,
    highlandElevation: 0.8,
    baseColor: '#2E1819',
    highlandColor: '#5B2323',
    peakColor: '#F97316',
    coastColor: '#A13C3C',
    accentGlow: '#EF4444',
    biomeType: 'volcanic_forge',
    kingdomsCount: 8,
    supremesCount: 7,
    climate: 'Volcanic crags, ash-filled skies, molten basalt rivers',
    terrain: 'Western volcanic cordillera, Southwestern Caldera Gulf, Eastern Forge Peninsula, and basalt canyons',
    governingBody: 'Military Syndicate of Forge-Lords',
    description: 'The industrial war machine of Aetheria along the western tectonic rim. Countless foundries billow enchanted smoke across obsidian ridges and molten basalt valleys.',
    // Tectonic crescent with southwestern Caldera Gulf and eastern industrial peninsula
    anchors: [
      [-19.8, -1.6], [-17.2, -3.0], [-13.8, -2.9], [-10.2, -2.2], [-7.8, -0.4],
      [-7.4, 1.8], [-9.4, 4.0], [-12.6, 5.0], [-15.0, 4.4], [-16.2, 2.5],
      [-18.2, 2.8], [-20.0, 1.2]
    ],
    mountainChain: [
      { x: -16.8, z: -0.8, h: 1.35, r: 0.9 },
      { x: -14.2, z: -0.2, h: 1.5, r: 1.0 },
      { x: -12.0, z: 1.8, h: 1.25, r: 0.85 },
      { x: -14.2, z: 3.2, h: 1.05, r: 0.78 }
    ],
    rivers: [
      [[-14.2, -0.2], [-13.2, 0.8], [-11.0, 1.4], [-8.0, 1.4]],
      [[-16.8, -0.8], [-17.8, 0.4], [-19.2, 1.0]]
    ],
    forestZones: [],
    desertZones: [
      { x: -10.8, z: 2.2, radius: 1.7 }
    ],
    islands: [
      { x: -6.4, z: -2.4, r: 0.46, name: 'Cinder-Rock Bastion' },
      { x: -20.8, z: 2.4, r: 0.52, name: 'Basalt Foundry Atoll' },
      { x: -17.2, z: 4.5, r: 0.36, name: 'Caldera Rim Isle' }
    ]
  },
  {
    id: 'kaelros',
    name: 'Frosthollow',
    title: 'The Frozen Frostfang',
    seed: 53,
    targetAreaPct: 13.8,
    capital: 'Frostspire Hold',
    capitalCoord: [-11.8, -8.4],
    center: [-12.0, -8.6],
    elevation: 0.52,
    highlandElevation: 0.88,
    baseColor: '#162D47',
    highlandColor: '#2B537B',
    peakColor: '#F0F9FF',
    coastColor: '#5B95C7',
    accentGlow: '#38BDF8',
    biomeType: 'glacial_fjords',
    kingdomsCount: 8,
    supremesCount: 7,
    climate: 'Glacial tundra, howling blizzard peaks, icy fjords',
    terrain: 'Northern Frozen Bay, jagged western fjordlands, geothermal calderas, and southeastern maritime spurs',
    governingBody: 'Council of High Jarls',
    description: 'Spanning the northwestern arctic hemisphere, Frosthollow is forged in perpetual winter—carved with deep Hudson-like glacial bays, rugged western peaks, and icebreaker fjords.',
    // North America / Nordic Fjords inspired: western spine, deep northern Frozen Bay, eastern fjord peninsula
    anchors: [
      [-19.8, -7.8], [-18.4, -10.6], [-16.6, -12.8], [-13.4, -12.6], [-11.6, -10.4],
      [-9.2, -12.8], [-6.2, -12.2], [-4.8, -9.6], [-5.2, -6.8], [-7.4, -5.6],
      [-10.4, -5.2], [-13.6, -5.8], [-16.8, -6.2], [-18.8, -7.0]
    ],
    mountainChain: [
      { x: -16.8, z: -9.8, h: 1.4, r: 0.9 },
      { x: -14.2, z: -9.4, h: 1.55, r: 0.98 },
      { x: -10.8, z: -9.0, h: 1.35, r: 0.88 },
      { x: -7.8, z: -8.6, h: 1.15, r: 0.78 }
    ],
    rivers: [
      [[-14.2, -9.4], [-12.2, -8.2], [-10.6, -6.8], [-10.0, -5.4]],
      [[-7.8, -8.6], [-6.6, -7.4], [-5.4, -6.8]]
    ],
    forestZones: [
      { x: -13.6, z: -7.0, count: 8, radius: 1.2, color: '#2E6F78' },
      { x: -8.4, z: -6.8, count: 6, radius: 1.0, color: '#2A636E' }
    ],
    islands: [
      { x: -20.6, z: -10.6, r: 0.56, name: 'Frost-Fang Skerry' },
      { x: -3.4, z: -11.4, r: 0.44, name: 'Glacial Shard Isle' },
      { x: -12.0, z: -13.4, r: 0.38, name: 'Boreal Drift Isle' }
    ]
  },
  {
    id: 'umbralis',
    name: 'Noxmourn',
    title: 'The Abyssal Trenchlands',
    seed: 71,
    targetAreaPct: 12.4,
    capital: 'Nox-Eternal',
    capitalCoord: [-11.6, 9.8],
    center: [-11.8, 9.8],
    elevation: 0.34,
    highlandElevation: 0.62,
    baseColor: '#231438',
    highlandColor: '#43236B',
    peakColor: '#D8B4FE',
    coastColor: '#7C48B5',
    accentGlow: '#9333EA',
    biomeType: 'abyssal_chasm',
    kingdomsCount: 7,
    supremesCount: 7,
    climate: 'Subterranean chasms, twilight caverns, glowing shadow fogs',
    terrain: 'Broad northern rift basin, Eastern Eclipse Bay, western trench ridge, and tapering Southern Abyssal Horn',
    governingBody: 'Shadow Cabinet of Seven Masks',
    description: 'Occupying the southwest hemisphere, Noxmourn tapers into an abyssal southern horn lined with shadowed fjords, void-stone ridges, and bioluminescent ocean trenches.',
    // South America inspired: wide northern shoulder, eastern bulge/bay, tapering southern horn
    anchors: [
      [-17.2, 7.2], [-14.2, 6.6], [-10.2, 6.6], [-6.8, 7.6], [-6.2, 9.4],
      [-7.8, 10.6], [-8.0, 12.2], [-10.4, 13.8], [-12.6, 14.6], [-13.8, 12.8],
      [-15.6, 11.4], [-17.0, 9.4]
    ],
    mountainChain: [
      { x: -14.8, z: 8.8, h: 1.05, r: 0.8 },
      { x: -13.2, z: 10.6, h: 1.15, r: 0.85 },
      { x: -12.4, z: 12.4, h: 0.95, r: 0.72 }
    ],
    rivers: [
      [[-13.2, 10.6], [-11.6, 9.8], [-9.5, 8.8], [-7.0, 8.2]]
    ],
    forestZones: [
      { x: -10.2, z: 9.2, count: 7, radius: 1.2, color: '#5B21B6' }
    ],
    islands: [
      { x: -5.4, z: 11.8, r: 0.44, name: 'Nox-Abyssal Spire' },
      { x: -14.2, z: 14.8, r: 0.42, name: 'Cape Horn Shadow Reef' },
      { x: -18.0, z: 11.2, r: 0.36, name: 'Veil Skerry' }
    ]
  },
  {
    id: 'nadirah',
    name: 'Aetherion',
    title: 'The Floating Cloud-Realm',
    seed: 89,
    targetAreaPct: 9.0,
    capital: 'Aero-Nadir Apex',
    capitalCoord: [0.0, 0.2],
    center: [0.0, 0.2],
    elevation: 0.68,
    highlandElevation: 0.98,
    baseColor: '#36264E',
    highlandColor: '#5B4282',
    peakColor: '#F3E8FF',
    coastColor: '#A27CE0',
    accentGlow: '#C084FC',
    biomeType: 'sky_archipelago',
    kingdomsCount: 7,
    supremesCount: 7,
    climate: 'Endless blue skies, high-altitude winds, levitating plateaus',
    terrain: 'Elevated central wind-plateau, Corsair Southern Bay, jagged sky-cliff peninsulas, and floating spires',
    governingBody: 'High Captains Union',
    description: 'Suspended above the Azure Great Basin at the crossroads of the eastern and western seas, Aetherion commands every aerial trade route through sheer wind-carved cliffs.',
    // Central archipelago crossroads with dramatic bays & wind-carved peninsulas
    anchors: [
      [-4.4, -0.4], [-3.0, -2.2], [-0.4, -3.2], [2.4, -2.5], [4.4, -0.4],
      [4.2, 1.8], [2.4, 3.4], [0.4, 2.2], [-1.6, 3.6], [-3.8, 2.0]
    ],
    mountainChain: [
      { x: -1.2, z: -0.4, h: 0.95, r: 0.7 },
      { x: 1.0, z: 0.2, h: 1.1, r: 0.75 },
      { x: 0.2, z: 1.4, h: 0.85, r: 0.65 }
    ],
    rivers: [
      [[1.0, 0.2], [0.0, 0.2], [-1.4, 1.4], [-1.6, 3.2]]
    ],
    forestZones: [],
    islands: [
      { x: -5.4, z: -1.6, r: 0.42, name: 'Sky-Drift Island' },
      { x: 5.4, z: 1.4, r: 0.45, name: 'Zephyr Outpost' }
    ]
  },
  {
    id: 'aethelheim',
    name: 'Astraveth',
    title: 'The Sanctuary of Celestial Pillars',
    seed: 103,
    targetAreaPct: 7.1,
    capital: 'The Zenith Spire',
    capitalCoord: [22.8, -1.6],
    center: [22.8, -1.5],
    elevation: 0.54,
    highlandElevation: 0.88,
    baseColor: '#4D3D1A',
    highlandColor: '#856B2E',
    peakColor: '#FEF9C3',
    coastColor: '#D4B865',
    accentGlow: '#FCD34D',
    biomeType: 'celestial_sanctuary',
    kingdomsCount: 6,
    supremesCount: 7,
    climate: 'Ethereal crystal plateaus, aurora skies, sacred cloud lakes',
    terrain: 'Crescent Northern Starlight Gulf, Southern Prism Bight, crystal monolith ridges, and outer barrier atolls',
    governingBody: 'The High Supreme Assembly',
    description: 'Set across the eastern Astral Strait like an ancient island-continent sanctuary, Astraveth channels cosmic leyline energy through prismatic crystal plateaus.',
    // Oceania-inspired crescent island-continent cleanly separated east of Zarathune & Thornwyld
    anchors: [
      [19.8, -3.4], [21.2, -5.0], [22.8, -3.8], [24.8, -4.8], [26.2, -2.4],
      [26.0, 0.2], [24.2, 2.4], [22.4, 1.4], [20.6, 1.6], [19.6, -0.8]
    ],
    mountainChain: [
      { x: 21.8, z: -2.8, h: 1.25, r: 0.78 },
      { x: 23.8, z: -1.6, h: 1.4, r: 0.85 },
      { x: 22.8, z: 0.2, h: 1.05, r: 0.68 }
    ],
    rivers: [
      [[23.8, -1.6], [22.8, -1.6], [21.4, -0.8], [20.2, -0.4]]
    ],
    forestZones: [
      { x: 24.4, z: -0.2, count: 6, radius: 0.9, color: '#D4AF37' }
    ],
    islands: [
      { x: 27.2, z: -0.6, r: 0.45, name: 'Astral Anchor Atoll' },
      { x: 24.6, z: -6.0, r: 0.36, name: 'Zenith Reef' }
    ]
  }
];

// Pre-generate high-density natural coastlines & fractal island outlines
const rawAreaValues = [];
let totalCalculatedRawArea = 0;

const COAST_ROUGHNESS_BY_CONTINENT = {
  solaria: 0.48,
  virendra: 0.48,
  ashenfell: 0.54,
  kaelros: 0.62,
  umbralis: 0.50,
  nadirah: 0.56,
  aethelheim: 0.44,
};

export const CONTINENTS_MAP_DATA = RAW_CONTINENTS.map((c) => {
  const canonicalCont = CANONICAL_CONTINENT_BY_ID.get(c.id);
  const contKingdoms = KINGDOMS_BY_CONTINENT[c.id] || [];
  const protectedCoords = contKingdoms.map((k) => k.coords);
  const naturalOutline = generateNaturalCoastline(
    c.anchors,
    196,
    c.seed,
    COAST_ROUGHNESS_BY_CONTINENT[c.id] || 0.48,
    protectedCoords
  );
  const islandOutlines = (c.islands || []).map((isl, idx) => ({
    ...isl,
    outline: generateIslandOutline(isl.x, isl.z, isl.r, c.seed * 7 + idx * 19),
  }));
  const area = calculatePolygonArea(naturalOutline);
  rawAreaValues.push(area);
  totalCalculatedRawArea += area;
  return {
    ...c,
    proposedCenterLatLon: worldToProposedLatLon(c.center[0], c.center[1]),
    ...(canonicalCont
      ? {
          name: canonicalCont.name,
          title: canonicalCont.title,
          kingdomsCount: canonicalCont.kingdomsCount,
          monarchsCount: canonicalCont.kingdomsCount,
          capital: canonicalCont.capitalCity || c.capital,
          governingBody: canonicalCont.government || c.governingBody,
        }
      : {}),
    outline: naturalOutline,
    islandOutlines,
    rawArea: area,
  };
});

// Final calibrated continents with calculated area, percentages, and km² metrics
const WORLD_TOTAL_KM2 = 85000000;
export const CONTINENTS_WITH_AREAS = CONTINENTS_MAP_DATA.map((c, idx) => {
  const rawArea = rawAreaValues[idx];
  const areaPercentage = Number(((rawArea / totalCalculatedRawArea) * 100).toFixed(1));
  const landAreaKm2 = Math.round((areaPercentage / 100) * WORLD_TOTAL_KM2);
  const areaTolerance = Number((areaPercentage - c.targetAreaPct).toFixed(1));
  const continentKingdoms = ALL_52_KINGDOMS.filter((k) => k.continentId === c.id);

  return {
    ...c,
    areaPercentage,
    landAreaKm2,
    areaTolerance,
    kingdoms: continentKingdoms,
    formattedArea: `${landAreaKm2.toLocaleString()} km² (${areaPercentage}% of World Landmass)`,
  };
});

// Ocean Basins with antique cartographic titles placed in open sea channels
export const WORLD_OCEANS = [
  { name: 'Northern Frozen Sea', position: [-1.5, 0.08, -12.6], subtitle: 'Arctic Glacial Waters' },
  { name: 'Sea of Embers', position: [-7.5, 0.08, -4.1], subtitle: 'Volcanic Rift Strait' },
  { name: 'The Azure Great Basin', position: [4.2, 0.08, 6.2], subtitle: 'Equatorial Crossroads Sea' },
  { name: 'The Sunless Deep', position: [-2.5, 0.08, 12.6], subtitle: 'Abyssal Trench Ocean' },
  { name: 'The Astral Strait', position: [21.8, 0.08, -8.5], subtitle: 'Cosmic Leyline Waters' },
  { name: 'The Great Western Ocean', position: [-23.6, 0.08, 2.2], subtitle: 'Uncharted Void Waters' },
];

// Sea Routes connecting continental harbors
export const MAP_SEA_ROUTES = [
  { from: 'solaria', to: 'virendra', pathPts: [[9.6, -5.4], [10.4, -2.0], [11.2, 0.8]], name: 'Dawn-Canopy Silk Route' },
  { from: 'solaria', to: 'nadirah', pathPts: [[3.2, -5.0], [2.2, -3.6], [1.4, -2.5]], name: 'Solar Aero-Strait' },
  { from: 'kaelros', to: 'solaria', pathPts: [[-4.8, -8.8], [-1.5, -9.2], [2.2, -8.2]], name: 'Frozen Crown Pass' },
  { from: 'ashenfell', to: 'kaelros', pathPts: [[-13.8, -2.9], [-12.2, -4.2], [-10.4, -5.2]], name: 'Iron-Forge Convoys' },
  { from: 'ashenfell', to: 'nadirah', pathPts: [[-7.4, 0.8], [-5.8, 0.6], [-4.4, -0.2]], name: 'Black-Powder Skyway' },
  { from: 'ashenfell', to: 'umbralis', pathPts: [[-12.6, 5.0], [-11.4, 5.8], [-10.2, 6.6]], name: 'Abyssal Foundry Passage' },
  { from: 'virendra', to: 'aethelheim', pathPts: [[18.4, 4.6], [19.4, 2.2], [20.2, 0.6]], name: 'Astral Canopy Pilgrimage' },
  { from: 'solaria', to: 'aethelheim', pathPts: [[17.8, -5.0], [19.0, -4.4], [20.2, -3.4]], name: 'High Sovereign Meridian' },
];
