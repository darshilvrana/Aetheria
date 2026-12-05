import React, { Component, useRef, useState, useMemo, useEffect, useCallback, memo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Html } from '@react-three/drei';
import * as THREE from 'three';
import { CONTINENTS_DATA } from '../../data/continents.js';
import {
  CONTINENTS_WITH_AREAS,
  ALL_52_KINGDOMS,
  getSignedDistanceToPolygon,
  sampleContinentElevation,
  sampleKingdomTerritoryAt,
  isPointInPolygon,
  worldToLonLatRad,
  lonLatRadToWorld,
  worldToProposedLatLon,
  fbm2D,
  ridgedFbm2D,
} from '../../data/worldMapData.js';
import { useLoreContext } from '../../context/LoreContext.jsx';
import { useAudioContext } from '../../context/AudioContext.jsx';
import { usePerformance } from '../../context/PerformanceContext.jsx';
import { useCanvasVisibility } from '../../hooks/useCanvasVisibility.js';
import {
  Crown,
  MapPin,
  Swords,
  RotateCcw,
  Compass,
  Cloud,
  Eye,
  Mountain,
  Map as MapIcon,
  Globe,
} from 'lucide-react';

const PLANET_RADIUS = 2.68;
const UP_VEC = new THREE.Vector3(0, 1, 0);
const SUN_DIR = new THREE.Vector3(9, 5, 8).normalize();

// Realistic dark-fantasy planetary biomes (satellite realism with subtle elemental character)
const REALISTIC_BIOMES = {
  solaria: {
    coast: '#8B805F',
    lowland: '#3F5631',
    mid: '#6E6D3B',
    steppe: '#9B824E',
    rock: '#6A6359',
    peak: '#DCE4EE',
    accent: '#D97706',
  },
  virendra: {
    coast: '#2C4D39',
    lowland: '#1A3E27',
    mid: '#2A5B39',
    steppe: '#4B6F4B',
    rock: '#5B665A',
    peak: '#CFE0D7',
    accent: '#10B981',
  },
  kaelros: {
    coast: '#4F6373',
    lowland: '#2A3F45',
    mid: '#4C5E6B',
    steppe: '#778896',
    rock: '#8D9AA6',
    peak: '#EAF2FA',
    accent: '#38BDF8',
  },
  ashenfell: {
    coast: '#3D3535',
    lowland: '#2D2728',
    mid: '#4C3631',
    steppe: '#6D4336',
    rock: '#5E4B45',
    peak: '#A17464',
    accent: '#EF4444',
  },
  nadirah: {
    coast: '#555A6C',
    lowland: '#3A4053',
    mid: '#565A70',
    steppe: '#787B92',
    rock: '#8C8FA1',
    peak: '#DCE3F2',
    accent: '#A78BFA',
  },
  umbralis: {
    coast: '#352D46',
    lowland: '#211D30',
    mid: '#372E4D',
    steppe: '#53456B',
    rock: '#635678',
    peak: '#BFB6D6',
    accent: '#9333EA',
  },
  aethelheim: {
    coast: '#6E6A58',
    lowland: '#4D4D3F',
    mid: '#79725A',
    steppe: '#9E9372',
    rock: '#A79F88',
    peak: '#EDF0F5',
    accent: '#F59E0B',
  },
};

// Reusable lightweight beacon geometries (instanced/shared across 52 markers)
const GLOBE_MARKER_GEO = {
  capRing: new THREE.RingGeometry(0.032, 0.049, 16),
  realmRing: new THREE.RingGeometry(0.018, 0.03, 12),
  capSpire: new THREE.CylinderGeometry(0.008, 0.02, 0.09, 6),
  realmSpire: new THREE.CylinderGeometry(0.005, 0.012, 0.052, 5),
  capGem: new THREE.OctahedronGeometry(0.024, 0),
  realmGem: new THREE.OctahedronGeometry(0.014, 0),
};

function lonLatToVec3(lon, lat, radius, out = new THREE.Vector3()) {
  const cosLat = Math.cos(lat);
  out.set(
    radius * cosLat * Math.sin(lon),
    radius * Math.sin(lat),
    radius * cosLat * Math.cos(lon)
  );
  return out;
}

function vec3ToLonLat(v) {
  const r = v.length() || 1;
  const lat = Math.asin(Math.max(-1, Math.min(1, v.y / r)));
  const lon = Math.atan2(v.x, v.z);
  return { lon, lat };
}

// Fast spatial bounding boxes for mainland continents + fractal island islets
const CONTINENT_SPATIAL = CONTINENTS_WITH_AREAS.map((c) => {
  let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
  for (let i = 0; i < c.outline.length; i++) {
    const [x, z] = c.outline[i];
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (z < minZ) minZ = z;
    if (z > maxZ) maxZ = z;
  }
  const islands = (c.islandOutlines || []).map((isl) => {
    let iminX = Infinity, imaxX = -Infinity, iminZ = Infinity, imaxZ = -Infinity;
    for (let j = 0; j < isl.outline.length; j++) {
      const [ix, iz] = isl.outline[j];
      if (ix < iminX) iminX = ix;
      if (ix > imaxX) imaxX = ix;
      if (iz < iminZ) iminZ = iz;
      if (iz > imaxZ) imaxZ = iz;
    }
    return {
      ...isl,
      minX: iminX - 0.5,
      maxX: imaxX + 0.5,
      minZ: iminZ - 0.5,
      maxZ: imaxZ + 0.5,
    };
  });
  return {
    continent: c,
    minX: minX - 1.0,
    maxX: maxX + 1.0,
    minZ: minZ - 1.0,
    maxZ: maxZ + 1.0,
    islands,
  };
});

function distToSegments(segments, x, z) {
  let minD = Infinity;
  for (let s = 0; s < segments.length; s++) {
    const poly = segments[s];
    for (let i = 0; i < poly.length - 1; i++) {
      const [ax, az] = poly[i];
      const [bx, bz] = poly[i + 1];
      const abx = bx - ax;
      const abz = bz - az;
      const lenSq = abx * abx + abz * abz || 1e-9;
      const t = Math.max(0, Math.min(1, ((x - ax) * abx + (z - az) * abz) / lenSq));
      const d = Math.hypot(x - (ax + t * abx), z - (az + t * abz));
      if (d < minD) minD = d;
    }
  }
  return minD;
}

function samplePlanetAtWorld(wx, wz) {
  let bestOceanHit = null;

  for (let i = 0; i < CONTINENT_SPATIAL.length; i++) {
    const entry = CONTINENT_SPATIAL[i];
    if (wx >= entry.minX && wx <= entry.maxX && wz >= entry.minZ && wz <= entry.maxZ) {
      const sdf = getSignedDistanceToPolygon(entry.continent.outline, wx, wz);
      if (sdf >= 0) {
        const elev = sampleContinentElevation(entry.continent, wx, wz, sdf);
        return { continent: entry.continent, sdf, elev, isIsland: false };
      }
      if (sdf > -1.0 && (!bestOceanHit || sdf > bestOceanHit.sdf)) {
        bestOceanHit = { continent: entry.continent, sdf, elev: Math.max(-0.24, sdf * 0.4), isIsland: false };
      }
    }

    for (let j = 0; j < entry.islands.length; j++) {
      const isl = entry.islands[j];
      if (wx < isl.minX || wx > isl.maxX || wz < isl.minZ || wz > isl.maxZ) continue;
      const isdf = getSignedDistanceToPolygon(isl.outline, wx, wz);
      if (isdf >= 0) {
        const elev = 0.08 + Math.min(0.45, isdf * 0.55) + ridgedFbm2D(wx * 1.3, wz * 1.3, 17, 2) * 0.14;
        return { continent: entry.continent, sdf: isdf, elev, isIsland: true };
      }
      if (isdf > -0.48 && (!bestOceanHit || isdf > bestOceanHit.sdf)) {
        bestOceanHit = { continent: entry.continent, sdf: isdf, elev: isdf * 0.35, isIsland: true };
      }
    }
  }

  return bestOceanHit;
}

// Kingdom ID <-> compact numeric index (1..52) for fast pixel territory highlighting
const KINGDOM_INDEX_BY_ID = new Map();
const KINGDOM_BY_INDEX = [null];
ALL_52_KINGDOMS.forEach((k, i) => {
  KINGDOM_INDEX_BY_ID.set(k.id, i + 1);
  KINGDOM_BY_INDEX.push(k);
});

/**
 * Generates synchronized multi-channel planetary textures in one pass:
 * - mapTex: Earth-grade natural albedo (oceans, coastal shelves, rivers, deserts, forests, peaks, polar ice)
 * - bumpTex: Ridged mountain elevation & coastline relief heightmap
 * - roughnessTex: Specular oceans vs matte rock/forest/snow
 * - nightTex: Faint city capital lights + Vulkrath caldera embers on dark hemisphere
 * - bordersTex: Toggleable subtle gold international boundaries dividing all 52 kingdoms
 * - kingdomGrid + dims: Cached per-texel kingdom ownership for instant highlight rendering
 */
function buildPlanetaryTextures(width, height) {
  if (typeof document === 'undefined') return null;

  const albedoCanvas = document.createElement('canvas');
  albedoCanvas.width = width;
  albedoCanvas.height = height;
  const albedoCtx = albedoCanvas.getContext('2d');
  const albedoImg = albedoCtx.createImageData(width, height);

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = width;
  bumpCanvas.height = height;
  const bumpCtx = bumpCanvas.getContext('2d');
  const bumpImg = bumpCtx.createImageData(width, height);

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = width;
  roughCanvas.height = height;
  const roughCtx = roughCanvas.getContext('2d');
  const roughImg = roughCtx.createImageData(width, height);

  const nightCanvas = document.createElement('canvas');
  nightCanvas.width = width;
  nightCanvas.height = height;
  const nightCtx = nightCanvas.getContext('2d');
  const nightImg = nightCtx.createImageData(width, height);

  const borderCanvas = document.createElement('canvas');
  borderCanvas.width = width;
  borderCanvas.height = height;
  const borderCtx = borderCanvas.getContext('2d');
  const borderImg = borderCtx.createImageData(width, height);

  const kingdomGrid = new Uint8Array(width * height);

  const palette = new Map();
  CONTINENTS_WITH_AREAS.forEach((c) => {
    const p = REALISTIC_BIOMES[c.id] || REALISTIC_BIOMES.solaria;
    palette.set(c.id, {
      coast: new THREE.Color(p.coast),
      lowland: new THREE.Color(p.lowland),
      mid: new THREE.Color(p.mid),
      steppe: new THREE.Color(p.steppe),
      rock: new THREE.Color(p.rock),
      peak: new THREE.Color(p.peak),
    });
  });

  const abyssOcean = new THREE.Color('#041124');
  const deepOcean = new THREE.Color('#092241');
  const ridgeOcean = new THREE.Color('#103866');
  const shelfOcean = new THREE.Color('#196B8C');
  const surfCoast = new THREE.Color('#4BA8BF');
  const polarIceEdge = new THREE.Color('#B8CFE2');
  const polarIceCore = new THREE.Color('#E2EEF8');
  const riverColor = new THREE.Color('#1A5D80');
  const lavaRiverColor = new THREE.Color('#7F2312');
  const tmp = new THREE.Color();

  for (let py = 0; py < height; py++) {
    const v = py / (height - 1);
    const lat = (0.5 - v) * Math.PI;
    const absLat = Math.abs(lat);

    for (let px = 0; px < width; px++) {
      const u = px / (width - 1);
      const lon = (u - 0.5) * Math.PI * 2;
      const { x: wx, z: wz } = lonLatRadToWorld(lon, lat);

      const hit = samplePlanetAtWorld(wx, wz);
      const oceanDepthNoise = fbm2D(wx * 0.22, wz * 0.22, 7, 3) * 0.5 + 0.5;
      const midRidgeNoise = ridgedFbm2D(wx * 0.16, wz * 0.16, 13, 2);

      let bumpVal = 40;
      let roughVal = 82; // Ocean default smooth specular (~0.32)
      let nightR = 0, nightG = 0, nightB = 0;
      const pixelIdx = py * width + px;
      const rgbaIdx = pixelIdx * 4;

      // Polar ice fracture pattern (organic fjorded pack ice with sea leads)
      const iceBreakup = fbm2D(Math.cos(lon) * 3.8, Math.sin(lon) * 3.8 + lat * 2.5, 53, 3);
      const polarThreshold = 1.22 + iceBreakup * 0.14;

      if (!hit || hit.sdf < 0) {
        // Bathymetric Ocean
        tmp.copy(abyssOcean).lerp(deepOcean, oceanDepthNoise * 0.8);
        if (midRidgeNoise > 0.52) {
          tmp.lerp(ridgeOcean, Math.min(0.65, (midRidgeNoise - 0.52) * 1.4));
        }

        if (hit && hit.sdf > -1.0) {
          const shelfT = Math.max(0, 1 + hit.sdf / 1.0);
          tmp.lerp(shelfOcean, shelfT * shelfT * 0.72);
          if (hit.sdf > -0.1) {
            const surfT = Math.max(0, 1 + hit.sdf / 0.1);
            tmp.lerp(surfCoast, surfT * 0.55);
          }
        }

        // Sea ice shelves at extreme polar latitudes
        if (absLat > polarThreshold) {
          const iceFactor = Math.min(1, (absLat - polarThreshold) / 0.14);
          const leadCheck = fbm2D(wx * 0.9, wz * 0.9, 61, 2);
          if (leadCheck > -0.28 || iceFactor > 0.75) {
            tmp.lerp(polarIceEdge, Math.min(1, iceFactor * 0.9));
            if (iceFactor > 0.55) {
              tmp.lerp(polarIceCore, (iceFactor - 0.55) * 1.4);
            }
            roughVal = Math.round(145 + iceFactor * 35);
            bumpVal = Math.round(55 + iceFactor * 30);
          }
        }
      } else {
        // Continental Landmass + Realistic Biomes & Elevation Relief
        const { continent, sdf, elev, isIsland } = hit;
        const colors = palette.get(continent.id);
        const seed = continent.seed || 1;
        const microTex = fbm2D(wx * 2.1, wz * 2.1, seed + 5, 3) * 0.5 + 0.5;
        const ridgeDetail = ridgedFbm2D(wx * 1.15, wz * 1.15, seed + 41, 3);
        const elevNorm = Math.max(
          0,
          Math.min(1, (elev - 0.08) / (continent.highlandElevation || 0.7))
        );

        if (sdf < 0.1) {
          tmp.copy(colors.coast).lerp(colors.lowland, sdf / 0.1);
        } else {
          tmp.copy(colors.lowland).lerp(colors.mid, Math.min(1, elevNorm * 1.1));
          if (microTex > 0.45) {
            tmp.lerp(colors.steppe, (microTex - 0.45) * 0.42);
          }
        }

        // Desert basins & rain shadows
        if (continent.desertZones) {
          for (let d = 0; d < continent.desertZones.length; d++) {
            const dz = continent.desertZones[d];
            const dist = Math.hypot(wx - dz.x, wz - dz.z);
            if (dist < dz.radius) {
              const dt = (1 - dist / dz.radius) * 0.82;
              tmp.lerp(colors.steppe, dt);
            }
          }
        }

        // Mountain rock slopes & snow-dusted ridges
        if (elevNorm > 0.46) {
          const rockT = Math.min(1, (elevNorm - 0.46) / 0.28);
          tmp.lerp(colors.rock, rockT * 0.85);
        }
        if (elevNorm > 0.7) {
          const snowT = Math.min(1, (elevNorm - 0.7) / 0.26);
          if (continent.id === 'ashenfell') {
            tmp.lerp(colors.peak, snowT * 0.65);
            // Delicate hairline molten magma vents inside high Vulkrath peaks ONLY
            if (ridgeDetail > 0.78 && elevNorm > 0.78) {
              nightR = 230;
              nightG = 85;
              nightB = 20;
            }
          } else {
            tmp.lerp(colors.peak, Math.min(1, snowT * (0.75 + ridgeDetail * 0.35)));
          }
        }

        // Subtle high-latitude frost dusting on northern continents (Kaelros & northern Solaria)
        if (absLat > 1.04) {
          const latFrost = Math.min(0.75, ((absLat - 1.04) / 0.35) * (0.55 + microTex * 0.45));
          tmp.lerp(polarIceCore, latFrost * 0.6);
        }

        // Winding river channels integrated seamlessly into elevation
        if (!isIsland && continent.rivers && continent.rivers.length > 0) {
          const rDist = distToSegments(continent.rivers, wx, wz);
          if (rDist < 0.085) {
            const rt = 1 - rDist / 0.085;
            if (continent.id === 'ashenfell') {
              tmp.lerp(lavaRiverColor, rt * 0.85);
              nightR = Math.max(nightR, Math.round(rt * 170));
              nightG = Math.max(nightG, Math.round(rt * 55));
              nightB = Math.max(nightB, 8);
            } else {
              tmp.lerp(riverColor, rt * 0.88);
              roughVal = Math.round(135 - rt * 45);
            }
          }
        }

        bumpVal = Math.min(255, Math.max(85, Math.round(92 + elevNorm * 145 + ridgeDetail * 24)));
        roughVal = Math.round(205 + elevNorm * 40);

        // Assign Kingdom Territory Ownership (1..52) + City Night Lights near capitals
        const terr = sampleKingdomTerritoryAt(continent, wx, wz);
        if (terr && terr.kingdom) {
          kingdomGrid[pixelIdx] = KINGDOM_INDEX_BY_ID.get(terr.kingdom.id) || 0;
          const [kx, kz] = terr.kingdom.coords;
          const capDist = Math.hypot(wx - kx, wz - kz);
          if (capDist < 0.42) {
            const clusterNoise = fbm2D(wx * 8.5, wz * 8.5, 31, 2) * 0.5 + 0.5;
            const glowThreshold = terr.kingdom.isCapital ? 0.38 : 0.5;
            if (clusterNoise > glowThreshold) {
              const lit = (1 - capDist / 0.42) * ((clusterNoise - glowThreshold) / (1 - glowThreshold));
              const boost = terr.kingdom.isCapital ? 235 : 175;
              nightR = Math.max(nightR, Math.round(lit * boost));
              nightG = Math.max(nightG, Math.round(lit * boost * 0.76));
              nightB = Math.max(nightB, Math.round(lit * boost * 0.36));
            }
          }
        }
      }

      albedoImg.data[rgbaIdx] = Math.round(tmp.r * 255);
      albedoImg.data[rgbaIdx + 1] = Math.round(tmp.g * 255);
      albedoImg.data[rgbaIdx + 2] = Math.round(tmp.b * 255);
      albedoImg.data[rgbaIdx + 3] = 255;

      bumpImg.data[rgbaIdx] = bumpVal;
      bumpImg.data[rgbaIdx + 1] = bumpVal;
      bumpImg.data[rgbaIdx + 2] = bumpVal;
      bumpImg.data[rgbaIdx + 3] = 255;

      roughImg.data[rgbaIdx] = roughVal;
      roughImg.data[rgbaIdx + 1] = roughVal;
      roughImg.data[rgbaIdx + 2] = roughVal;
      roughImg.data[rgbaIdx + 3] = 255;

      nightImg.data[rgbaIdx] = nightR;
      nightImg.data[rgbaIdx + 1] = nightG;
      nightImg.data[rgbaIdx + 2] = nightB;
      nightImg.data[rgbaIdx + 3] = 255;
    }
  }

  // Second O(N) scan across cached kingdomGrid to draw crisp hairline internal Kingdom Borders
  for (let py = 1; py < height - 1; py++) {
    for (let px = 1; px < width - 1; px++) {
      const i = py * width + px;
      const cur = kingdomGrid[i];
      if (cur === 0) continue;

      const right = kingdomGrid[i + 1];
      const down = kingdomGrid[i + width];
      const isInternationalBorder = (right !== 0 && right !== cur) || (down !== 0 && down !== cur);
      const isCoastEdge = right === 0 || down === 0 || kingdomGrid[i - 1] === 0 || kingdomGrid[i - width] === 0;

      if (isInternationalBorder) {
        const idx = i * 4;
        borderImg.data[idx] = 234;
        borderImg.data[idx + 1] = 195;
        borderImg.data[idx + 2] = 104;
        borderImg.data[idx + 3] = 175;
      } else if (isCoastEdge) {
        const idx = i * 4;
        borderImg.data[idx] = 186;
        borderImg.data[idx + 1] = 214;
        borderImg.data[idx + 2] = 230;
        borderImg.data[idx + 3] = 65;
      }
    }
  }

  albedoCtx.putImageData(albedoImg, 0, 0);
  bumpCtx.putImageData(bumpImg, 0, 0);
  roughCtx.putImageData(roughImg, 0, 0);
  nightCtx.putImageData(nightImg, 0, 0);
  borderCtx.putImageData(borderImg, 0, 0);

  const mapTex = new THREE.CanvasTexture(albedoCanvas);
  mapTex.colorSpace = THREE.SRGBColorSpace;
  mapTex.anisotropy = 4;

  const bumpTex = new THREE.CanvasTexture(bumpCanvas);
  bumpTex.anisotropy = 4;

  const roughTex = new THREE.CanvasTexture(roughCanvas);
  roughTex.anisotropy = 4;

  const nightTex = new THREE.CanvasTexture(nightCanvas);
  nightTex.colorSpace = THREE.SRGBColorSpace;

  const bordersTex = new THREE.CanvasTexture(borderCanvas);
  bordersTex.colorSpace = THREE.SRGBColorSpace;

  // Dynamic reusable highlight canvas for instant kingdom territory highlighting
  const highlightCanvas = document.createElement('canvas');
  highlightCanvas.width = width;
  highlightCanvas.height = height;
  const highlightCtx = highlightCanvas.getContext('2d');
  const highlightTex = new THREE.CanvasTexture(highlightCanvas);
  highlightTex.colorSpace = THREE.SRGBColorSpace;

  // Atmospheric swirling cloud layer (trade-wind shear + cyclone eddies)
  const cloudCanvas = document.createElement('canvas');
  const cw = Math.max(256, Math.floor(width / 2));
  const ch = Math.max(128, Math.floor(height / 2));
  cloudCanvas.width = cw;
  cloudCanvas.height = ch;
  const cCtx = cloudCanvas.getContext('2d');
  const cData = cCtx.createImageData(cw, ch);
  for (let py = 0; py < ch; py++) {
    const v = py / (ch - 1);
    const lat = (0.5 - v) * Math.PI;
    const tradeBand = 0.85 + 0.25 * Math.cos(lat * 3.5);
    for (let px = 0; px < cw; px++) {
      const u = px / (cw - 1);
      const lon = (u - 0.5) * Math.PI * 2;
      const sx = Math.cos(lon) * 2.2 + Math.sin(lat * 2.0) * 0.45;
      const sy = Math.sin(lat) * 3.2 + Math.sin(lon * 1.4) * 0.55;
      const sz = Math.sin(lon) * 2.2;
      const n = fbm2D(sx + sz * 0.5, sy - sz * 0.35, 99, 4) * tradeBand;
      const alpha = n > 0.14 ? Math.min(200, Math.round((n - 0.14) * 290)) : 0;
      const idx = (py * cw + px) * 4;
      cData.data[idx] = 235;
      cData.data[idx + 1] = 244;
      cData.data[idx + 2] = 255;
      cData.data[idx + 3] = alpha;
    }
  }
  cCtx.putImageData(cData, 0, 0);
  const cloudTex = new THREE.CanvasTexture(cloudCanvas);

  return {
    mapTex,
    bumpTex,
    roughTex,
    nightTex,
    bordersTex,
    cloudTex,
    highlightCanvas,
    highlightCtx,
    highlightTex,
    kingdomGrid,
    width,
    height,
  };
}

// Fast <4ms repaint of the exact selected/hovered kingdom's territory mask onto highlightTex
function updateKingdomHighlightTexture(bundle, targetKingdomId, accentHex = '#F59E0B', isSelected = false) {
  if (!bundle) return;
  const { highlightCtx, highlightTex, kingdomGrid, width, height } = bundle;
  const imgData = highlightCtx.createImageData(width, height);

  const targetIdx = targetKingdomId ? KINGDOM_INDEX_BY_ID.get(targetKingdomId) || 0 : 0;
  if (targetIdx === 0) {
    highlightCtx.putImageData(imgData, 0, 0);
    highlightTex.needsUpdate = true;
    return;
  }

  const col = new THREE.Color(accentHex);
  const r = Math.round(col.r * 255);
  const g = Math.round(col.g * 255);
  const b = Math.round(col.b * 255);
  const fillAlpha = isSelected ? 92 : 64;

  for (let py = 1; py < height - 1; py++) {
    for (let px = 1; px < width - 1; px++) {
      const i = py * width + px;
      if (kingdomGrid[i] !== targetIdx) continue;

      const isEdge =
        kingdomGrid[i - 1] !== targetIdx ||
        kingdomGrid[i + 1] !== targetIdx ||
        kingdomGrid[i - width] !== targetIdx ||
        kingdomGrid[i + width] !== targetIdx;

      const out = i * 4;
      if (isEdge) {
        imgData.data[out] = 254;
        imgData.data[out + 1] = 235;
        imgData.data[out + 2] = 165;
        imgData.data[out + 3] = 235;
      } else {
        imgData.data[out] = r;
        imgData.data[out + 1] = g;
        imgData.data[out + 2] = b;
        imgData.data[out + 3] = fillAlpha;
      }
    }
  }

  highlightCtx.putImageData(imgData, 0, 0);
  highlightTex.needsUpdate = true;
}

// Connected 3D spherical terrain mesh aligned 100% with equirectangular UV
function buildSphericalPlanetGeometry(lonSegs, latSegs) {
  const geo = new THREE.SphereGeometry(PLANET_RADIUS, lonSegs, latSegs, -Math.PI / 2);
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  const v = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const u = uv.getX(i);
    const vCoord = uv.getY(i);
    const lon = (u - 0.5) * Math.PI * 2;
    const lat = (vCoord - 0.5) * Math.PI;
    const { x: wx, z: wz } = lonLatRadToWorld(lon, lat);

    const hit = samplePlanetAtWorld(wx, wz);
    let radius = PLANET_RADIUS;
    if (hit && hit.sdf >= 0) {
      radius += Math.max(0.012, hit.elev) * 0.125;
    } else if (Math.abs(lat) > 1.26) {
      radius += 0.014;
    }

    v.normalize().multiplyScalar(radius);
    pos.setXYZ(i, v.x, v.y, v.z);
  }

  geo.computeVertexNormals();
  return geo;
}

// Thin Rayleigh-inspired Fresnel Atmospheric Limb Shader
function AtmosphericHalo() {
  const shaderArgs = useMemo(
    () => ({
      uniforms: {
        uSunDir: { value: SUN_DIR.clone() },
        uDayColor: { value: new THREE.Color('#38BDF8') },
        uTwilightColor: { value: new THREE.Color('#1E40AF') },
      },
      vertexShader: `
        varying vec3 vNormalView;
        varying vec3 vNormalWorld;
        varying vec3 vViewDir;
        void main() {
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vViewDir = normalize(-mvPos.xyz);
          vNormalView = normalize(normalMatrix * normal);
          vNormalWorld = normalize(mat3(modelMatrix) * normal);
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        uniform vec3 uSunDir;
        uniform vec3 uDayColor;
        uniform vec3 uTwilightColor;
        varying vec3 vNormalView;
        varying vec3 vNormalWorld;
        varying vec3 vViewDir;
        void main() {
          vec3 Nv = normalize(vNormalView);
          vec3 Nw = normalize(vNormalWorld);
          vec3 V = normalize(vViewDir);
          float ndotv = abs(dot(Nv, V));
          float innerGlow = pow(clamp(0.70 - ndotv, 0.0, 1.0), 3.0);
          float outerFade = smoothstep(0.02, 0.24, ndotv);
          float rim = innerGlow * outerFade;
          float sunFacing = smoothstep(-0.35, 0.75, dot(Nw, uSunDir));
          vec3 col = mix(uTwilightColor, uDayColor, sunFacing);
          gl_FragColor = vec4(col, rim * (0.28 + 0.56 * sunFacing));
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
    }),
    []
  );

  return (
    <mesh scale={[1.07, 1.07, 1.07]}>
      <sphereGeometry args={[PLANET_RADIUS, 48, 32]} />
      <shaderMaterial args={[shaderArgs]} />
    </mesh>
  );
}

// Subtle orbital starfield
function OrbitalStarfield() {
  const positions = useMemo(() => {
    const count = 260;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const u = (Math.sin(i * 12.9898) * 43758.5453) % 1;
      const v = (Math.sin(i * 78.233) * 43758.5453) % 1;
      const theta = Math.abs(u) * Math.PI * 2;
      const phi = Math.acos(2 * Math.abs(v) - 1);
      const r = 15 + (i % 9) * 1.3;
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.055} color="#CBD5E1" transparent opacity={0.48} />
    </points>
  );
}

// Individual Sovereign Capital / Seat Marker anchored to spherical terrain
const GlobeKingdomMarker = memo(function GlobeKingdomMarker({
  kingdom,
  continent,
  isSelectedContinent,
  isSelectedKingdom,
  isHoveredKingdom,
  showKingdomLabel,
  onHover,
  onSelect,
  globeGroupRef,
}) {
  const badgeRef = useRef(null);
  const { playHover, playClick } = useAudioContext();
  const { camera } = useThree();

  const { position, quaternion, surfaceNormal } = useMemo(() => {
    const [kx, kz] = kingdom.coords;
    const { lon, lat } = worldToLonLatRad(kx, kz);
    const elev = sampleContinentElevation(continent, kx, kz);
    const r = PLANET_RADIUS + Math.max(0.012, elev) * 0.125 + 0.006;
    const pos = lonLatToVec3(lon, lat, r);
    const norm = pos.clone().normalize();
    const quat = new THREE.Quaternion().setFromUnitVectors(UP_VEC, norm);
    return { position: pos, quaternion: quat, surfaceNormal: norm };
  }, [kingdom, continent]);

  const worldNormal = useMemo(() => new THREE.Vector3(), []);
  const toCamera = useMemo(() => new THREE.Vector3(), []);
  const worldPos = useMemo(() => new THREE.Vector3(), []);

  useFrame(() => {
    if (!badgeRef.current || !globeGroupRef.current) return;
    worldNormal.copy(surfaceNormal).applyQuaternion(globeGroupRef.current.quaternion);
    worldPos.copy(position).applyQuaternion(globeGroupRef.current.quaternion);
    toCamera.copy(camera.position).sub(worldPos).normalize();
    const facing = worldNormal.dot(toCamera);
    const threshold = isHoveredKingdom || isSelectedKingdom ? 0.12 : 0.36;
    badgeRef.current.style.opacity = facing > threshold ? '1' : '0';
  });

  const isActive = isSelectedKingdom || isHoveredKingdom;
  const color = isSelectedKingdom
    ? '#FDE047'
    : kingdom.isCapital
    ? '#F59E0B'
    : isSelectedContinent
    ? '#34D399'
    : '#CBD5E1';

  return (
    <group
      position={position}
      quaternion={quaternion}
      onPointerOver={(e) => {
        e.stopPropagation();
        playHover();
        onHover(kingdom);
      }}
      onPointerOut={(e) => {
        e.stopPropagation();
        onHover(null);
      }}
      onClick={(e) => {
        e.stopPropagation();
        playClick();
        onSelect(kingdom, continent);
      }}
    >
      <mesh
        geometry={kingdom.isCapital ? GLOBE_MARKER_GEO.capRing : GLOBE_MARKER_GEO.realmRing}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.005, 0]}
      >
        <meshBasicMaterial
          color={isActive ? '#FFFFFF' : color}
          transparent
          opacity={isActive ? 0.95 : kingdom.isCapital ? 0.72 : isSelectedContinent ? 0.58 : 0.35}
          side={THREE.DoubleSide}
        />
      </mesh>

      <mesh
        geometry={kingdom.isCapital ? GLOBE_MARKER_GEO.capSpire : GLOBE_MARKER_GEO.realmSpire}
        position={[0, kingdom.isCapital ? 0.046 : 0.026, 0]}
      >
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={isActive ? 1.1 : kingdom.isCapital ? 0.55 : 0.25}
          roughness={0.35}
          metalness={0.75}
        />
      </mesh>

      <mesh
        geometry={kingdom.isCapital ? GLOBE_MARKER_GEO.capGem : GLOBE_MARKER_GEO.realmGem}
        position={[0, kingdom.isCapital ? 0.1 : 0.06, 0]}
      >
        <meshStandardMaterial
          color={kingdom.isCapital ? '#FEF3C7' : color}
          emissive={color}
          emissiveIntensity={isActive ? 1.3 : 0.5}
          roughness={0.25}
          metalness={0.85}
        />
      </mesh>

      {/* Readable compact capital/kingdom label (hover, selected, or LOD-curated) */}
      {(isActive || showKingdomLabel) && (
        <Html
          position={[0, kingdom.isCapital ? 0.16 : 0.12, 0]}
          center
          zIndexRange={isActive ? [22, 16] : [11, 6]}
          style={{ pointerEvents: 'none' }}
        >
          <div
            ref={badgeRef}
            className={`transition-opacity duration-150 ${
              isActive
                ? 'px-2.5 py-1.5 rounded-xl bg-void-950/95 border border-gold-400/90 backdrop-blur-md shadow-2xl text-left whitespace-nowrap min-w-[155px]'
                : 'px-1.5 py-0.5 rounded bg-void-950/80 border border-gray-700/70 text-[9px] font-mono text-gray-200 whitespace-nowrap shadow-md'
            }`}
          >
            {isActive ? (
              <>
                <div className="flex items-center justify-between gap-2 mb-0.5">
                  <span className="text-[8.5px] font-mono font-bold uppercase text-amber-300 flex items-center gap-1">
                    {kingdom.isCapital && <Crown className="w-2.5 h-2.5 text-amber-400" />}
                    {kingdom.isCapital ? 'Imperial Capital' : 'Sovereign Realm'}
                  </span>
                  <span className="text-[9px] font-mono text-gold-400 font-bold flex items-center gap-0.5">
                    <Swords className="w-2.5 h-2.5" /> {kingdom.militaryStrength}
                  </span>
                </div>
                <div className="font-serif font-bold text-[11px] text-white leading-tight">
                  {kingdom.name}
                </div>
                <div className="text-[9px] font-sans text-gray-400 flex items-center gap-1 mt-0.5">
                  <MapPin className="w-2.5 h-2.5 text-gold-400 shrink-0" />
                  <span className="truncate max-w-[140px]">{kingdom.capital.split(',')[0]}</span>
                </div>
              </>
            ) : (
              <span className="flex items-center gap-1">
                {kingdom.isCapital && <Crown className="w-2.5 h-2.5 text-amber-400" />}
                {kingdom.capital.split(',')[0]}
              </span>
            )}
          </div>
        </Html>
      )}
    </group>
  );
});

// Continent Horizon-Aware Name Badge
const GlobeContinentLabel = memo(function GlobeContinentLabel({
  continent,
  isSelected,
  isHovered,
  showLabels,
  onSelect,
  globeGroupRef,
}) {
  const badgeRef = useRef(null);
  const { playClick } = useAudioContext();
  const { camera } = useThree();

  const { labelPos, surfaceNormal } = useMemo(() => {
    const [cx, cz] = continent.center;
    const { lon, lat } = worldToLonLatRad(cx, cz);
    const elev = sampleContinentElevation(continent, cx, cz);
    const pos = lonLatToVec3(lon, lat, PLANET_RADIUS + Math.max(0.02, elev) * 0.125 + 0.15);
    return { labelPos: pos, surfaceNormal: pos.clone().normalize() };
  }, [continent]);

  const worldNormal = useMemo(() => new THREE.Vector3(), []);
  const worldPos = useMemo(() => new THREE.Vector3(), []);
  const toCamera = useMemo(() => new THREE.Vector3(), []);

  useFrame(() => {
    if (!badgeRef.current || !globeGroupRef.current) return;
    worldNormal.copy(surfaceNormal).applyQuaternion(globeGroupRef.current.quaternion);
    worldPos.copy(labelPos).applyQuaternion(globeGroupRef.current.quaternion);
    toCamera.copy(camera.position).sub(worldPos).normalize();
    const facing = worldNormal.dot(toCamera);
    const visible = facing > 0.25;
    badgeRef.current.style.opacity = visible ? '1' : '0';
    badgeRef.current.style.pointerEvents = visible ? 'auto' : 'none';
  });

  if (!showLabels) return null;

  return (
    <Html position={labelPos} center zIndexRange={[14, 7]}>
      <button
        ref={badgeRef}
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          playClick();
          onSelect(continent);
        }}
        className={`px-2.5 py-0.5 rounded-full text-[10px] font-serif font-bold tracking-[0.12em] uppercase whitespace-nowrap transition-all duration-200 shadow-lg cursor-pointer ${
          isSelected
            ? 'bg-gold-500 text-void-950 scale-110 ring-1 ring-amber-200'
            : isHovered
            ? 'bg-void-950/95 text-gold-400 border border-emerald-400/80 scale-105'
            : 'bg-void-950/88 text-slate-100 border border-gold-500/35 hover:border-gold-400 hover:text-gold-400'
        }`}
      >
        {continent.name}
      </button>
    </Html>
  );
});

// Main 3D Planet Scene Assembly
function PlanetScene({
  selectedContinent,
  setSelectedContinent,
  selectedKingdom,
  onSelectKingdom,
  hoveredKingdom,
  setHoveredKingdom,
  onHoverContinentChange,
  autoSpin,
  showClouds,
  showLabels,
  showBorders,
  showTerrain,
  kingdomMode,
  resetSignal,
}) {
  const globeRef = useRef(null);
  const cloudsRef = useRef(null);
  const controlsRef = useRef(null);
  const [hoveredContinentId, setHoveredContinentId] = useState(null);
  const [isZoomedClose, setIsZoomedClose] = useState(false);
  const { playClick } = useAudioContext();
  const { quality } = usePerformance();
  const { camera, size } = useThree();

  useEffect(() => {
    const isNarrow = size.width < 460;
    camera.fov = isNarrow ? 45 : 40;
    camera.updateProjectionMatrix();
  }, [camera, size.width]);

  const isLow = quality.tier === 'low';
  const texW = isLow ? 640 : quality.tier === 'balanced' ? 1024 : 1440;
  const texH = isLow ? 320 : quality.tier === 'balanced' ? 512 : 720;
  const lonSegs = isLow ? 64 : quality.tier === 'balanced' ? 96 : 128;
  const latSegs = isLow ? 40 : quality.tier === 'balanced' ? 62 : 84;

  const texBundle = useMemo(() => buildPlanetaryTextures(texW, texH), [texW, texH]);
  useEffect(() => {
    return () => {
      texBundle?.mapTex?.dispose();
      texBundle?.bumpTex?.dispose();
      texBundle?.roughTex?.dispose();
      texBundle?.nightTex?.dispose();
      texBundle?.bordersTex?.dispose();
      texBundle?.cloudTex?.dispose();
      texBundle?.highlightTex?.dispose();
    };
  }, [texBundle]);

  // Repaint territory highlight texture instantly (<4ms) whenever hovered or selected kingdom changes
  const activeTerritoryKingdom = hoveredKingdom || selectedKingdom;
  useEffect(() => {
    if (!texBundle) return;
    const isSelected = Boolean(selectedKingdom && (!hoveredKingdom || hoveredKingdom.id === selectedKingdom.id));
    const accent = activeTerritoryKingdom
      ? REALISTIC_BIOMES[activeTerritoryKingdom.continentId]?.accent || '#F59E0B'
      : '#F59E0B';
    updateKingdomHighlightTexture(
      texBundle,
      activeTerritoryKingdom?.id || null,
      accent,
      isSelected
    );
  }, [texBundle, activeTerritoryKingdom, selectedKingdom, hoveredKingdom]);

  const planetGeo = useMemo(
    () => buildSphericalPlanetGeometry(lonSegs, latSegs),
    [lonSegs, latSegs]
  );
  useEffect(() => () => planetGeo.dispose(), [planetGeo]);

  useEffect(() => {
    const hovered = hoveredContinentId
      ? CONTINENTS_WITH_AREAS.find((c) => c.id === hoveredContinentId) || null
      : null;
    onHoverContinentChange?.(hovered);
  }, [hoveredContinentId, onHoverContinentChange]);

  // Smooth camera slew toward selected kingdom or continent
  const targetCamDir = useRef(null);
  useEffect(() => {
    if (selectedKingdom?.coords) {
      const { lon, lat } = worldToLonLatRad(selectedKingdom.coords[0], selectedKingdom.coords[1]);
      const localVec = lonLatToVec3(lon, lat, 1);
      if (globeRef.current) localVec.applyQuaternion(globeRef.current.quaternion);
      targetCamDir.current = localVec.normalize();
      return;
    }
    if (!selectedContinent) return;
    const mapCont = CONTINENTS_WITH_AREAS.find((c) => c.id === selectedContinent.id);
    if (!mapCont) return;
    const { lon, lat } = worldToLonLatRad(mapCont.center[0], mapCont.center[1]);
    const localVec = lonLatToVec3(lon, lat, 1);
    if (globeRef.current) localVec.applyQuaternion(globeRef.current.quaternion);
    targetCamDir.current = localVec.normalize();
  }, [selectedContinent, selectedKingdom]);

  // Reset camera framing
  useEffect(() => {
    if (resetSignal === 0) return;
    targetCamDir.current = new THREE.Vector3(0.32, 0.24, 0.91).normalize();
  }, [resetSignal]);

  useFrame((_, delta) => {
    if (autoSpin && !hoveredContinentId && !hoveredKingdom && !selectedKingdom && globeRef.current) {
      globeRef.current.rotation.y += delta * 0.042;
    }
    if (cloudsRef.current && showClouds && !isLow) {
      cloudsRef.current.rotation.y += delta * 0.012;
    }

    const closeNow = camera.position.length() < 5.0;
    if (closeNow !== isZoomedClose) {
      setIsZoomedClose(closeNow);
    }

    if (targetCamDir.current && controlsRef.current) {
      const dist = camera.position.length();
      const desired = targetCamDir.current.clone().multiplyScalar(dist);
      camera.position.lerp(desired, Math.min(1, delta * 3.8));
      controlsRef.current.update();
      if (camera.position.distanceTo(desired) < 0.05) {
        targetCamDir.current = null;
      }
    }
  });

  const handleSelectContinent = useCallback(
    (mapContinent) => {
      const dataCont = CONTINENTS_DATA.find((c) => c.id === mapContinent.id);
      if (dataCont) setSelectedContinent(dataCont);
    },
    [setSelectedContinent]
  );

  const handleSelectKingdom = useCallback(
    (kingdom, mapContinent) => {
      const dataCont = CONTINENTS_DATA.find((c) => c.id === mapContinent.id);
      if (dataCont) setSelectedContinent(dataCont);
      onSelectKingdom?.(kingdom);
    },
    [setSelectedContinent, onSelectKingdom]
  );

  // Raycast hit -> exact continent + sovereign kingdom territory!
  const findGeoFromHit = useCallback((point) => {
    if (!globeRef.current) return null;
    const local = globeRef.current.worldToLocal(point.clone());
    const { lon, lat } = vec3ToLonLat(local);
    const { x, z } = lonLatRadToWorld(lon, lat);
    for (let i = 0; i < CONTINENT_SPATIAL.length; i++) {
      const entry = CONTINENT_SPATIAL[i];
      if (x >= entry.minX && x <= entry.maxX && z >= entry.minZ && z <= entry.maxZ) {
        if (isPointInPolygon(entry.continent.outline, x, z)) {
          const terr = sampleKingdomTerritoryAt(entry.continent, x, z);
          return { continent: entry.continent, kingdom: terr?.kingdom || null };
        }
      }
    }
    return null;
  }, []);

  const visibleKingdoms = useMemo(() => {
    if (kingdomMode === 'off') return [];
    if (kingdomMode === 'capitals') return ALL_52_KINGDOMS.filter((k) => k.isCapital);
    return ALL_52_KINGDOMS;
  }, [kingdomMode]);

  return (
    <>
      {!isLow && <OrbitalStarfield />}

      <group ref={globeRef}>
        {/* Displaced PBR Planet Sphere (Albedo + Relief Bump + Ocean Specular Roughness + Faint Capital Night Lights) */}
        <mesh
          geometry={planetGeo}
          onPointerMove={(e) => {
            e.stopPropagation();
            const geo = findGeoFromHit(e.point);
            setHoveredContinentId(geo?.continent?.id || null);
            setHoveredKingdom(geo?.kingdom || null);
          }}
          onPointerOut={() => {
            setHoveredContinentId(null);
            setHoveredKingdom(null);
          }}
          onClick={(e) => {
            e.stopPropagation();
            const geo = findGeoFromHit(e.point);
            if (geo?.kingdom && geo?.continent) {
              playClick();
              handleSelectKingdom(geo.kingdom, geo.continent);
            } else if (geo?.continent) {
              playClick();
              handleSelectContinent(geo.continent);
            }
          }}
        >
          <meshStandardMaterial
            map={texBundle?.mapTex}
            bumpMap={showTerrain ? texBundle?.bumpTex : null}
            bumpScale={showTerrain ? 0.055 : 0.008}
            roughnessMap={texBundle?.roughTex}
            roughness={1.0}
            metalness={0.05}
            emissiveMap={texBundle?.nightTex}
            emissive="#FFD580"
            emissiveIntensity={0.45}
          />
        </mesh>

        {/* Toggleable 52-Kingdom International Borders Layer */}
        {showBorders && texBundle?.bordersTex && (
          <mesh geometry={planetGeo} scale={[1.0022, 1.0022, 1.0022]} raycast={() => null}>
            <meshBasicMaterial
              map={texBundle.bordersTex}
              transparent
              opacity={0.92}
              depthWrite={false}
              polygonOffset
              polygonOffsetFactor={-1}
            />
          </mesh>
        )}

        {/* Active Kingdom Geographical Territory Highlight Mask */}
        {activeTerritoryKingdom && texBundle?.highlightTex && (
          <mesh geometry={planetGeo} scale={[1.0038, 1.0038, 1.0038]} raycast={() => null}>
            <meshBasicMaterial
              map={texBundle.highlightTex}
              transparent
              opacity={1.0}
              depthWrite={false}
              polygonOffset
              polygonOffsetFactor={-2}
            />
          </mesh>
        )}

        {/* Drifting Atmospheric Cloud Layer */}
        {showClouds && !isLow && texBundle?.cloudTex && (
          <mesh ref={cloudsRef} scale={[1.028, 1.028, 1.028]} raycast={() => null}>
            <sphereGeometry args={[PLANET_RADIUS, 44, 30, -Math.PI / 2]} />
            <meshStandardMaterial
              map={texBundle.cloudTex}
              transparent
              opacity={0.22}
              depthWrite={false}
              roughness={0.95}
            />
          </mesh>
        )}

        {/* 7 Horizon-Aware Continent Name Badges */}
        {CONTINENTS_WITH_AREAS.map((c) => (
          <GlobeContinentLabel
            key={c.id}
            continent={c}
            isSelected={selectedContinent?.id === c.id}
            isHovered={hoveredContinentId === c.id}
            showLabels={showLabels}
            onSelect={handleSelectContinent}
            globeGroupRef={globeRef}
          />
        ))}

        {/* 52 Sovereign Kingdom Capital Markers with Territory Selection & LOD Label Culling */}
        {visibleKingdoms.map((k) => {
          const cont = CONTINENTS_WITH_AREAS.find((c) => c.id === k.continentId);
          if (!cont) return null;
          const isSelectedCont = selectedContinent?.id === k.continentId;
          // LOD readability: show compact permanent labels only on selected continent when zoomed in, or 7 capitals when Labels On
          const showPermLabel =
            showLabels &&
            ((isSelectedCont && isZoomedClose) || (!isZoomedClose && k.isCapital));

          return (
            <GlobeKingdomMarker
              key={k.id}
              kingdom={k}
              continent={cont}
              isSelectedContinent={isSelectedCont}
              isSelectedKingdom={selectedKingdom?.id === k.id}
              isHoveredKingdom={hoveredKingdom?.id === k.id}
              showKingdomLabel={showPermLabel}
              onHover={setHoveredKingdom}
              onSelect={handleSelectKingdom}
              globeGroupRef={globeRef}
            />
          );
        })}
      </group>

      {/* Rayleigh Fresnel Atmospheric Rim Shader */}
      <AtmosphericHalo />

      <OrbitControls
        ref={controlsRef}
        enableZoom={true}
        enablePan={false}
        minDistance={3.7}
        maxDistance={8.6}
        rotateSpeed={0.55}
        enableDamping={!isLow}
        dampingFactor={0.06}
        onStart={() => {
          targetCamDir.current = null;
        }}
      />
    </>
  );
}

// Lightweight Interactive 2D Orthographic Fallback if WebGL is unavailable
function WebGLFallbackAtlas({ selectedContinent, setSelectedContinent, onSelectKingdom }) {
  return (
    <div className="w-full h-[380px] sm:h-[460px] md:h-[520px] flex flex-col items-center justify-center bg-void-950/95 p-4 text-center space-y-4">
      <div className="text-xs font-mono text-gold-400 uppercase tracking-widest">
        2D Cartographic Fallback (Low-Power / Software Mode)
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 max-w-2xl w-full">
        {CONTINENTS_WITH_AREAS.map((c) => {
          const isActive = selectedContinent?.id === c.id;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                const full = CONTINENTS_DATA.find((d) => d.id === c.id);
                if (full) setSelectedContinent(full);
              }}
              className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                isActive ? 'bg-gold-500/15 border-gold-400 text-gold-300' : 'bg-void-900 border-gray-800 text-gray-300'
              }`}
            >
              <div className="font-serif font-bold text-sm">{c.name}</div>
              <div className="text-[10px] font-mono text-gray-400">{c.kingdomsCount} Kingdoms</div>
            </button>
          );
        })}
      </div>
      <div className="flex flex-wrap justify-center gap-1.5 max-w-2xl overflow-y-auto max-h-40">
        {ALL_52_KINGDOMS.filter((k) => k.continentId === selectedContinent?.id).map((k) => (
          <button
            key={k.id}
            type="button"
            onClick={() => onSelectKingdom?.(k)}
            className="px-2.5 py-1 rounded-lg bg-void-900 border border-gray-800 text-[11px] font-mono text-emerald-300 hover:border-gold-400 cursor-pointer"
          >
            {k.capital.split(',')[0]}
          </button>
        ))}
      </div>
    </div>
  );
}

class GlobeErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

export function WorldGlobeCanvas({ selectedKingdom = null, onSelectKingdom }) {
  const { selectedContinent, setSelectedContinent } = useLoreContext();
  const { playClick } = useAudioContext();
  const { quality } = usePerformance();
  const { containerRef, isActive } = useCanvasVisibility('120px');

  const [autoSpin, setAutoSpin] = useState(true);
  const [showClouds, setShowClouds] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const [showBorders, setShowBorders] = useState(true);
  const [showTerrain, setShowTerrain] = useState(true);
  const [kingdomMode, setKingdomMode] = useState('all'); // 'all' | 'capitals' | 'off'
  const [hoveredContinent, setHoveredContinent] = useState(null);
  const [hoveredKingdom, setHoveredKingdom] = useState(null);
  const [resetSignal, setResetSignal] = useState(0);

  const cycleKingdomMode = () => {
    playClick();
    setKingdomMode((prev) => (prev === 'all' ? 'capitals' : prev === 'capitals' ? 'off' : 'all'));
  };

  const telemetryTarget = hoveredKingdom || selectedKingdom;
  const telemetryCoords = useMemo(() => {
    if (telemetryTarget?.coords) return worldToProposedLatLon(telemetryTarget.coords[0], telemetryTarget.coords[1]);
    if (hoveredContinent?.center) return worldToProposedLatLon(hoveredContinent.center[0], hoveredContinent.center[1]);
    return null;
  }, [telemetryTarget, hoveredContinent]);

  return (
    <div ref={containerRef} className="w-full flex flex-col">
      {/* TOP BAR OUTSIDE GLOBE: Unobstructed 52 Kingdoms Indicator & Live Telemetry */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5 border-b border-gray-800/80 bg-void-950/95">
        <div className="flex items-center gap-2 text-[11px] font-mono text-gray-300">
          <Globe className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <span className="font-bold text-white">Interactive 3D Planetary Atlas</span>
          <span className="hidden sm:inline text-gray-600">•</span>
          <span className="hidden sm:inline text-gray-400">7 Continents</span>
        </div>

        {telemetryTarget ? (
          <div className="flex items-center gap-2 text-[10.5px] font-mono text-gold-300 truncate max-w-full sm:max-w-[55%]">
            <Crown className="w-3 h-3 text-gold-400 shrink-0" />
            <span className="truncate font-bold">{telemetryTarget.name}</span>
            {telemetryCoords && (
              <span className="hidden md:inline text-gray-400 shrink-0">
                ({telemetryCoords.formattedLatLon})
              </span>
            )}
          </div>
        ) : (
          <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-void-900 border border-gold-500/35 text-[11px] font-mono text-gold-400 font-bold">
            <Crown className="w-3.5 h-3.5 text-gold-400" /> 52 Sovereign Kingdoms
          </div>
        )}
      </div>

      {/* CENTERED, UNOBSTRUCTED 3D GLOBE VIEWPORT */}
      <div className="w-full h-[360px] sm:h-[440px] md:h-[520px] lg:h-[560px] relative bg-[#030914] overflow-hidden">
        <GlobeErrorBoundary
          fallback={
            <WebGLFallbackAtlas
              selectedContinent={selectedContinent}
              setSelectedContinent={setSelectedContinent}
              onSelectKingdom={onSelectKingdom}
            />
          }
        >
          <Canvas
            dpr={quality.dpr}
            frameloop={isActive ? 'always' : 'demand'}
            camera={{ position: [2.1, 1.55, 5.9], fov: 40 }}
            gl={{
              antialias: quality.tier !== 'low',
              alpha: false,
              powerPreference: 'high-performance',
            }}
          >
            <color attach="background" args={['#030914']} />
            <ambientLight intensity={0.28} color="#94A3B8" />
            <hemisphereLight args={['#7DD3FC', '#0F172A', 0.42]} />
            <directionalLight position={[9, 5, 8]} intensity={2.45} color="#FFF8EB" />
            <directionalLight position={[-9, -3, -8]} intensity={0.48} color="#475569" />

            <PlanetScene
              selectedContinent={selectedContinent}
              setSelectedContinent={setSelectedContinent}
              selectedKingdom={selectedKingdom}
              onSelectKingdom={onSelectKingdom}
              hoveredKingdom={hoveredKingdom}
              setHoveredKingdom={setHoveredKingdom}
              onHoverContinentChange={setHoveredContinent}
              autoSpin={autoSpin}
              showClouds={showClouds}
              showLabels={showLabels}
              showBorders={showBorders}
              showTerrain={showTerrain}
              kingdomMode={kingdomMode}
              resetSignal={resetSignal}
            />
          </Canvas>
        </GlobeErrorBoundary>
      </div>

      {/* BOTTOM CONTROL STRIP BENEATH GLOBE (Zero Overlap over Planet!) */}
      <div className="flex flex-wrap items-center justify-center gap-1.5 px-3 py-2.5 border-t border-gray-800/80 bg-void-950/95 text-[10.5px] font-mono text-gray-300">
        <button
          type="button"
          aria-label={autoSpin ? 'Pause planetary rotation' : 'Enable planetary rotation'}
          onClick={() => {
            playClick();
            setAutoSpin((prev) => !prev);
          }}
          className={`flex items-center gap-1 px-2.5 py-1 rounded-full cursor-pointer transition-colors ${
            autoSpin ? 'text-emerald-400 bg-emerald-500/15 border border-emerald-500/30' : 'text-gray-400 hover:text-white border border-transparent'
          }`}
          title="Toggle Planetary Rotation"
        >
          <Compass className="w-3.5 h-3.5" />
          <span>{autoSpin ? 'Spin On' : 'Spin Off'}</span>
        </button>

        <button
          type="button"
          aria-label="Toggle kingdom borders"
          onClick={() => {
            playClick();
            setShowBorders((prev) => !prev);
          }}
          className={`flex items-center gap-1 px-2.5 py-1 rounded-full cursor-pointer transition-colors ${
            showBorders ? 'text-amber-300 bg-amber-500/15 border border-amber-500/30' : 'text-gray-400 hover:text-white border border-transparent'
          }`}
          title="Toggle 52 Kingdom Territorial Borders"
        >
          <MapIcon className="w-3.5 h-3.5" />
          <span>Borders</span>
        </button>

        <button
          type="button"
          aria-label="Toggle terrain relief"
          onClick={() => {
            playClick();
            setShowTerrain((prev) => !prev);
          }}
          className={`flex items-center gap-1 px-2.5 py-1 rounded-full cursor-pointer transition-colors ${
            showTerrain ? 'text-emerald-300 bg-emerald-500/15 border border-emerald-500/30' : 'text-gray-400 hover:text-white border border-transparent'
          }`}
          title="Toggle 3D Terrain & Mountain Relief"
        >
          <Mountain className="w-3.5 h-3.5" />
          <span>Terrain</span>
        </button>

        <button
          type="button"
          aria-label="Cycle kingdom markers visibility"
          onClick={cycleKingdomMode}
          className={`flex items-center gap-1 px-2.5 py-1 rounded-full cursor-pointer transition-colors ${
            kingdomMode !== 'off'
              ? 'text-gold-400 bg-gold-500/15 border border-gold-500/30'
              : 'text-gray-400 hover:text-white border border-transparent'
          }`}
          title="Cycle Capital Markers (All 52 / 7 Capitals / Off)"
        >
          <Crown className="w-3.5 h-3.5" />
          <span>
            {kingdomMode === 'all'
              ? '52 Realms'
              : kingdomMode === 'capitals'
              ? '7 Capitals'
              : 'Markers Off'}
          </span>
        </button>

        {quality.tier !== 'low' && (
          <button
            type="button"
            aria-label="Toggle atmospheric clouds"
            onClick={() => {
              playClick();
              setShowClouds((prev) => !prev);
            }}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-full cursor-pointer transition-colors ${
              showClouds ? 'text-sky-300 bg-sky-500/15 border border-sky-500/30' : 'text-gray-400 hover:text-white border border-transparent'
            }`}
            title="Toggle Cloud Layer"
          >
            <Cloud className="w-3.5 h-3.5" />
            <span>Clouds</span>
          </button>
        )}

        <button
          type="button"
          aria-label="Toggle map labels"
          onClick={() => {
            playClick();
            setShowLabels((prev) => !prev);
          }}
          className={`flex items-center gap-1 px-2.5 py-1 rounded-full cursor-pointer transition-colors ${
            showLabels ? 'text-gray-100 bg-white/10 border border-white/20' : 'text-gray-400 hover:text-white border border-transparent'
          }`}
          title="Toggle Continent & Capital Labels"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>Labels</span>
        </button>

        <button
          type="button"
          aria-label="Reset globe camera angle"
          onClick={() => {
            playClick();
            onSelectKingdom?.(null);
            setResetSignal((n) => n + 1);
          }}
          className="flex items-center gap-1 px-2.5 py-1 rounded-full text-gold-400 hover:text-white hover:bg-gold-500/15 border border-transparent cursor-pointer transition-colors"
          title="Reset Camera & Selection"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      </div>
    </div>
  );
}
