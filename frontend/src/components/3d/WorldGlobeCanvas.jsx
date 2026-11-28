import React, { useRef, useState, useMemo, useEffect, useCallback, memo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Html } from '@react-three/drei';
import * as THREE from 'three';
import { CONTINENTS_DATA } from '../../data/continents.js';
import {
  CONTINENTS_WITH_AREAS,
  ALL_52_KINGDOMS,
  getSignedDistanceToPolygon,
  sampleContinentElevation,
  isPointInPolygon,
  fbm2D,
} from '../../data/worldMapData.js';
import { useLoreContext } from '../../context/LoreContext.jsx';
import { useAudioContext } from '../../context/AudioContext.jsx';
import { usePerformance } from '../../context/PerformanceContext.jsx';
import { useCanvasVisibility } from '../../hooks/useCanvasVisibility.js';
import { Crown, MapPin, Swords, RotateCcw, Compass, Cloud, Eye } from 'lucide-react';

const PLANET_RADIUS = 2.65;
const UP_VEC = new THREE.Vector3(0, 1, 0);

// Vivid cartographic biome palettes tuned for spherical planet legibility
const GLOBE_PALETTES = {
  solaria: { base: '#9E6E22', high: '#DFAA3E', peak: '#FEF3C7', coast: '#FCD34D', desert: '#E2B659' },
  virendra: { base: '#156034', high: '#279957', peak: '#A7F3D0', coast: '#34D399', desert: '#279957' },
  kaelros: { base: '#2D608C', high: '#65A4D4', peak: '#F8FAFC', coast: '#7DD3FC', desert: '#65A4D4' },
  ashenfell: { base: '#632123', high: '#A63434', peak: '#FB923C', coast: '#F87171', desert: '#7C2D12' },
  umbralis: { base: '#462473', high: '#7C45C4', peak: '#E9D5FF', coast: '#C084FC', desert: '#5B21B6' },
  nadirah: { base: '#573B87', high: '#8F69D1', peak: '#F5F3FF', coast: '#DDD6FE', desert: '#8F69D1' },
  aethelheim: { base: '#806422', high: '#C99E3E', peak: '#FEF08A', coast: '#FDE047', desert: '#C99E3E' },
};

// Shared reusable geometries for spherical markers & mountain spires
const GLOBE_MARKER_GEO = {
  capSpire: new THREE.CylinderGeometry(0.013, 0.03, 0.145, 6),
  realmSpire: new THREE.CylinderGeometry(0.008, 0.019, 0.085, 5),
  capGem: new THREE.OctahedronGeometry(0.034, 0),
  realmGem: new THREE.OctahedronGeometry(0.02, 0),
  capRing: new THREE.RingGeometry(0.042, 0.068, 16),
  realmRing: new THREE.RingGeometry(0.025, 0.042, 12),
  mntBase: new THREE.ConeGeometry(0.055, 0.11, 5),
  mntCap: new THREE.ConeGeometry(0.024, 0.046, 5),
};

// Map flat world coordinates (x in [-24, 29], z in [-15, 16]) <-> spherical (lon, lat)
function worldToLonLat(x, z) {
  const lon = ((x - 2.0) / 27.5) * Math.PI;
  const lat = -(z / 16.5) * (Math.PI * 0.43);
  return { lon, lat };
}

function lonLatToWorld(lon, lat) {
  const x = 2.0 + (lon / Math.PI) * 27.5;
  const z = -(lat / (Math.PI * 0.43)) * 16.5;
  return { x, z };
}

// Aligned with THREE.SphereGeometry(..., phiStart = -Math.PI / 2):
// u = 0.5 (lon = 0) -> (0, 0, +r) facing camera
// u = 0.75 (lon = +PI/2) -> (+r, 0, 0) East
// u = 0.25 (lon = -PI/2) -> (-r, 0, 0) West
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

const CONTINENT_BBOXES = CONTINENTS_WITH_AREAS.map((c) => {
  let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
  for (let i = 0; i < c.outline.length; i++) {
    const [x, z] = c.outline[i];
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (z < minZ) minZ = z;
    if (z > maxZ) maxZ = z;
  }
  return { continent: c, minX: minX - 1.1, maxX: maxX + 1.1, minZ: minZ - 1.1, maxZ: maxZ + 1.1 };
});

function samplePlanetAtWorld(wx, wz) {
  for (let i = 0; i < CONTINENT_BBOXES.length; i++) {
    const box = CONTINENT_BBOXES[i];
    if (wx < box.minX || wx > box.maxX || wz < box.minZ || wz > box.maxZ) continue;
    const sdf = getSignedDistanceToPolygon(box.continent.outline, wx, wz);
    if (sdf > -0.8) {
      const elev = sampleContinentElevation(box.continent, wx, wz, sdf);
      return { continent: box.continent, sdf, elev };
    }
  }
  return null;
}

// Generate UV-matched equirectangular planet texture + subtle cloud texture
function createPlanetTextures(width, height) {
  if (typeof document === 'undefined') return { mapTex: null, cloudTex: null };

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  const imgData = ctx.createImageData(width, height);
  const data = imgData.data;

  const palette = new Map();
  CONTINENTS_WITH_AREAS.forEach((c) => {
    const p = GLOBE_PALETTES[c.id] || {};
    palette.set(c.id, {
      base: new THREE.Color(p.base || c.baseColor),
      high: new THREE.Color(p.high || c.highlandColor),
      peak: new THREE.Color(p.peak || c.peakColor || '#F1F5F9'),
      coast: new THREE.Color(p.coast || c.coastColor),
      desert: new THREE.Color(p.desert || '#C89B4B'),
    });
  });

  const deepOcean = new THREE.Color('#071B3B');
  const midOcean = new THREE.Color('#0F3566');
  const shelfOcean = new THREE.Color('#0EA5E9');
  const polarIce = new THREE.Color('#E2F1FC');
  const tmp = new THREE.Color();

  for (let py = 0; py < height; py++) {
    const v = py / (height - 1);
    const lat = (0.5 - v) * Math.PI;
    const absLat = Math.abs(lat);

    for (let px = 0; px < width; px++) {
      const u = px / (width - 1);
      const lon = (u - 0.5) * Math.PI * 2;
      const { x: wx, z: wz } = lonLatToWorld(lon, lat);

      const hit = samplePlanetAtWorld(wx, wz);
      const oceanNoise = fbm2D(wx * 0.2, wz * 0.2, 7, 3) * 0.5 + 0.5;

      if (!hit || hit.sdf < 0) {
        tmp.copy(deepOcean).lerp(midOcean, oceanNoise * 0.75);
        if (hit && hit.sdf > -0.8) {
          const shelfT = Math.max(0, 1 + hit.sdf / 0.8);
          tmp.lerp(shelfOcean, shelfT * shelfT * 0.55);
        }
        if (absLat > 1.26 + oceanNoise * 0.1) {
          const iceT = Math.min(1, (absLat - 1.26) / 0.22);
          tmp.lerp(polarIce, iceT * 0.85);
        }
      } else {
        const { continent, sdf, elev } = hit;
        const colors = palette.get(continent.id);
        const elevNorm = Math.max(
          0,
          Math.min(1, (elev - 0.14) / (continent.highlandElevation || 0.72))
        );
        const bioNoise = fbm2D(wx * 0.45, wz * 0.45, continent.seed || 1, 3) * 0.5 + 0.5;

        if (sdf < 0.16) {
          tmp.copy(colors.coast).lerp(colors.base, sdf / 0.16);
        } else {
          tmp.copy(colors.base).lerp(colors.high, Math.min(1, elevNorm * 1.15));
          if (bioNoise > 0.54 && elevNorm < 0.55) {
            tmp.lerp(colors.high, (bioNoise - 0.54) * 0.55);
          }
          if (continent.desertZones) {
            for (let d = 0; d < continent.desertZones.length; d++) {
              const dz = continent.desertZones[d];
              const dist = Math.hypot(wx - dz.x, wz - dz.z);
              if (dist < dz.radius) {
                tmp.lerp(colors.desert, (1 - dist / dz.radius) * 0.75);
              }
            }
          }
          if (elevNorm > 0.58) {
            tmp.lerp(colors.peak, Math.min(1, (elevNorm - 0.58) / 0.36));
          }
        }
      }

      const idx = (py * width + px) * 4;
      data[idx] = Math.round(tmp.r * 255);
      data[idx + 1] = Math.round(tmp.g * 255);
      data[idx + 2] = Math.round(tmp.b * 255);
      data[idx + 3] = 255;
    }
  }
  ctx.putImageData(imgData, 0, 0);

  // Paint crisp rivers, islands, and coastline highlights directly in UV space
  const toCanvasXY = (wx, wz) => {
    const { lon, lat } = worldToLonLat(wx, wz);
    return [(lon / (Math.PI * 2) + 0.5) * width, (0.5 - lat / Math.PI) * height];
  };

  CONTINENTS_WITH_AREAS.forEach((c) => {
    const pal = GLOBE_PALETTES[c.id] || {};
    if (c.rivers) {
      ctx.strokeStyle = c.id === 'ashenfell' ? 'rgba(251,146,60,0.92)' : 'rgba(56,189,248,0.9)';
      ctx.lineWidth = Math.max(1.2, width / 460);
      ctx.lineCap = 'round';
      c.rivers.forEach((river) => {
        ctx.beginPath();
        river.forEach(([rx, rz], idx) => {
          const [cx, cy] = toCanvasXY(rx, rz);
          if (idx === 0) ctx.moveTo(cx, cy);
          else ctx.lineTo(cx, cy);
        });
        ctx.stroke();
      });
    }

    if (c.islands) {
      c.islands.forEach((isl) => {
        const [ix, iy] = toCanvasXY(isl.x, isl.z);
        const rPx = Math.max(2.5, (isl.r / 55) * width);
        ctx.fillStyle = 'rgba(14, 165, 233, 0.35)';
        ctx.beginPath();
        ctx.arc(ix, iy, rPx * 1.6, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = pal.high || c.highlandColor;
        ctx.beginPath();
        ctx.arc(ix, iy, rPx, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    ctx.strokeStyle = pal.coast || c.coastColor || '#FCD34D';
    ctx.lineWidth = Math.max(1, width / 650);
    ctx.beginPath();
    c.outline.forEach(([ox, oz], idx) => {
      const [cx, cy] = toCanvasXY(ox, oz);
      if (idx === 0) ctx.moveTo(cx, cy);
      else ctx.lineTo(cx, cy);
    });
    ctx.closePath();
    ctx.stroke();
  });

  const mapTex = new THREE.CanvasTexture(canvas);
  mapTex.colorSpace = THREE.SRGBColorSpace;
  mapTex.anisotropy = 4;

  // Lightweight procedural cloud layer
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
    for (let px = 0; px < cw; px++) {
      const u = px / (cw - 1);
      const lon = (u - 0.5) * Math.PI * 2;
      const n = fbm2D(Math.cos(lon) * 2.4, Math.sin(lat) * 3.0 + Math.sin(lon) * 1.4, 99, 4);
      const alpha = n > 0.16 ? Math.min(220, Math.round((n - 0.16) * 280)) : 0;
      const idx = (py * cw + px) * 4;
      cData.data[idx] = 226;
      cData.data[idx + 1] = 240;
      cData.data[idx + 2] = 255;
      cData.data[idx + 3] = alpha;
    }
  }
  cCtx.putImageData(cData, 0, 0);
  const cloudTex = new THREE.CanvasTexture(cloudCanvas);

  return { mapTex, cloudTex };
}

// Build connected 3D spherical planet geometry aligned 100% with equirectangular UV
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
    const { x: wx, z: wz } = lonLatToWorld(lon, lat);

    const hit = samplePlanetAtWorld(wx, wz);
    let radius = PLANET_RADIUS;
    if (hit && hit.sdf >= 0) {
      radius += Math.max(0.015, hit.elev) * 0.14;
    } else if (Math.abs(lat) > 1.28) {
      radius += 0.018;
    }

    v.normalize().multiplyScalar(radius);
    pos.setXYZ(i, v.x, v.y, v.z);
  }

  geo.computeVertexNormals();
  return geo;
}

// Subtle deep-space starfield around the planet
function OrbitalStarfield() {
  const positions = useMemo(() => {
    const count = 220;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const u = (Math.sin(i * 12.9898) * 43758.5453) % 1;
      const v = (Math.sin(i * 78.233) * 43758.5453) % 1;
      const theta = Math.abs(u) * Math.PI * 2;
      const phi = Math.acos(2 * Math.abs(v) - 1);
      const r = 14 + (i % 7) * 1.4;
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
      <pointsMaterial size={0.07} color="#E2E8F0" transparent opacity={0.55} />
    </points>
  );
}

// Individual Kingdom Marker tangent to the planet surface
const GlobeKingdomMarker = memo(function GlobeKingdomMarker({
  kingdom,
  continent,
  isSelectedContinent,
  isHovered,
  onHover,
  onSelect,
  globeGroupRef,
}) {
  const labelRef = useRef(null);
  const { playHover, playClick } = useAudioContext();
  const { camera } = useThree();

  const { position, quaternion, surfaceNormal } = useMemo(() => {
    const [kx, kz] = kingdom.coords;
    const { lon, lat } = worldToLonLat(kx, kz);
    const elev = sampleContinentElevation(continent, kx, kz);
    const r = PLANET_RADIUS + Math.max(0.015, elev) * 0.14 + 0.008;
    const pos = lonLatToVec3(lon, lat, r);
    const norm = pos.clone().normalize();
    const quat = new THREE.Quaternion().setFromUnitVectors(UP_VEC, norm);
    return { position: pos, quaternion: quat, surfaceNormal: norm };
  }, [kingdom, continent]);

  const worldNormal = useMemo(() => new THREE.Vector3(), []);
  const toCamera = useMemo(() => new THREE.Vector3(), []);
  const worldPos = useMemo(() => new THREE.Vector3(), []);

  useFrame(() => {
    if (!labelRef.current || !globeGroupRef.current) return;
    worldNormal.copy(surfaceNormal).applyQuaternion(globeGroupRef.current.quaternion);
    worldPos.copy(position).applyQuaternion(globeGroupRef.current.quaternion);
    toCamera.copy(camera.position).sub(worldPos).normalize();
    const facing = worldNormal.dot(toCamera);
    labelRef.current.style.opacity = facing > 0.16 ? '1' : '0';
  });

  const color = kingdom.isCapital ? '#FCD34D' : continent.accentGlow || '#00FF9D';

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
      cursor="pointer"
    >
      <mesh
        geometry={kingdom.isCapital ? GLOBE_MARKER_GEO.capRing : GLOBE_MARKER_GEO.realmRing}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.006, 0]}
      >
        <meshBasicMaterial
          color={isHovered ? '#FFFFFF' : color}
          transparent
          opacity={isHovered ? 0.95 : isSelectedContinent ? 0.78 : 0.45}
          side={THREE.DoubleSide}
        />
      </mesh>

      <mesh
        geometry={kingdom.isCapital ? GLOBE_MARKER_GEO.capSpire : GLOBE_MARKER_GEO.realmSpire}
        position={[0, kingdom.isCapital ? 0.072 : 0.042, 0]}
      >
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={isHovered ? 1.25 : isSelectedContinent ? 0.8 : 0.45}
          roughness={0.25}
          metalness={0.8}
        />
      </mesh>

      <mesh
        geometry={kingdom.isCapital ? GLOBE_MARKER_GEO.capGem : GLOBE_MARKER_GEO.realmGem}
        position={[0, kingdom.isCapital ? 0.16 : 0.095, 0]}
      >
        <meshStandardMaterial
          color={kingdom.isCapital ? '#FFFBEB' : color}
          emissive={color}
          emissiveIntensity={isHovered ? 1.5 : 0.95}
          roughness={0.15}
          metalness={0.9}
        />
      </mesh>

      {isHovered && (
        <Html
          position={[0, kingdom.isCapital ? 0.28 : 0.2, 0]}
          center
          zIndexRange={[18, 13]}
          style={{ pointerEvents: 'none' }}
        >
          <div
            ref={labelRef}
            className="px-2.5 py-1.5 rounded-xl bg-void-950/95 border border-gold-400/90 backdrop-blur-md shadow-2xl text-left whitespace-nowrap min-w-[160px] transition-opacity duration-150"
          >
            <div className="flex items-center justify-between gap-2 mb-0.5">
              <span className="text-[8.5px] font-mono font-bold uppercase text-amber-300 flex items-center gap-1">
                {kingdom.isCapital && <Crown className="w-2.5 h-2.5 text-amber-400" />}
                {kingdom.isCapital ? 'Capital Seat' : 'Click for Dossier'}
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
              <span className="truncate max-w-[130px]">{kingdom.capital.split(',')[0]}</span>
            </div>
          </div>
        </Html>
      )}
    </group>
  );
});

// Continent Border, 3D Spherical Mountain Peaks & Horizon-Aware Badge
const GlobeContinentOverlay = memo(function GlobeContinentOverlay({
  continent,
  isSelected,
  isHovered,
  showLabels,
  showMountains,
  onSelect,
  globeGroupRef,
}) {
  const badgeRef = useRef(null);
  const { playClick } = useAudioContext();
  const { camera } = useThree();

  const { labelPos, surfaceNormal, borderGeometry, mountainTransforms } = useMemo(() => {
    const [cx, cz] = continent.center;
    const { lon, lat } = worldToLonLat(cx, cz);
    const elev = sampleContinentElevation(continent, cx, cz);
    const pos = lonLatToVec3(lon, lat, PLANET_RADIUS + Math.max(0.02, elev) * 0.14 + 0.14);
    const norm = pos.clone().normalize();

    const borderPts = [];
    for (let i = 0; i < continent.outline.length; i += 2) {
      const [ox, oz] = continent.outline[i];
      const ll = worldToLonLat(ox, oz);
      borderPts.push(lonLatToVec3(ll.lon, ll.lat, PLANET_RADIUS + 0.022));
    }
    if (borderPts.length > 0) borderPts.push(borderPts[0].clone());
    const bGeo = new THREE.BufferGeometry().setFromPoints(borderPts);

    const mnts = (continent.mountainChain || []).map((m) => {
      const ll = worldToLonLat(m.x, m.z);
      const mElev = sampleContinentElevation(continent, m.x, m.z);
      const mr = PLANET_RADIUS + Math.max(0.02, mElev) * 0.14 + 0.005;
      const mPos = lonLatToVec3(ll.lon, ll.lat, mr);
      const mNorm = mPos.clone().normalize();
      const mQuat = new THREE.Quaternion().setFromUnitVectors(UP_VEC, mNorm);
      return { pos: mPos, quat: mQuat, scale: Math.max(0.65, m.h * 0.65) };
    });

    return { labelPos: pos, surfaceNormal: norm, borderGeometry: bGeo, mountainTransforms: mnts };
  }, [continent]);

  useEffect(() => () => borderGeometry.dispose(), [borderGeometry]);

  const worldNormal = useMemo(() => new THREE.Vector3(), []);
  const worldPos = useMemo(() => new THREE.Vector3(), []);
  const toCamera = useMemo(() => new THREE.Vector3(), []);

  useFrame(() => {
    if (!badgeRef.current || !globeGroupRef.current) return;
    worldNormal.copy(surfaceNormal).applyQuaternion(globeGroupRef.current.quaternion);
    worldPos.copy(labelPos).applyQuaternion(globeGroupRef.current.quaternion);
    toCamera.copy(camera.position).sub(worldPos).normalize();
    const facing = worldNormal.dot(toCamera);
    const visible = facing > 0.24;
    badgeRef.current.style.opacity = visible ? '1' : '0';
    badgeRef.current.style.pointerEvents = visible ? 'auto' : 'none';
  });

  const pal = GLOBE_PALETTES[continent.id] || {};

  return (
    <group>
      {/* Always-visible crisp shoreline border (brightens on hover/selection) */}
      <line geometry={borderGeometry}>
        <lineBasicMaterial
          color={isSelected ? '#FCD34D' : isHovered ? '#00FF9D' : pal.coast || '#D4AF37'}
          transparent
          opacity={isSelected ? 1.0 : isHovered ? 0.9 : 0.48}
        />
      </line>

      {/* 3D Spherical Mountain Peaks */}
      {showMountains &&
        mountainTransforms.map((mt, idx) => (
          <group key={idx} position={mt.pos} quaternion={mt.quat} scale={mt.scale}>
            <mesh geometry={GLOBE_MARKER_GEO.mntBase} position={[0, 0.045, 0]}>
              <meshStandardMaterial
                color={continent.id === 'ashenfell' ? '#3B1919' : '#283548'}
                roughness={0.85}
                metalness={0.18}
              />
            </mesh>
            <mesh geometry={GLOBE_MARKER_GEO.mntCap} position={[0, 0.088, 0]}>
              <meshStandardMaterial
                color={pal.peak || '#F8FAFC'}
                emissive={continent.id === 'ashenfell' ? '#EA580C' : pal.coast || '#F59E0B'}
                emissiveIntensity={continent.id === 'ashenfell' ? 0.7 : 0.2}
                roughness={0.3}
              />
            </mesh>
          </group>
        ))}

      {/* Horizon-Aware Continent Name Pill */}
      {showLabels && (
        <Html position={labelPos} center zIndexRange={[12, 5]}>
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
                ? 'bg-gold-500 text-void-950 scale-110 ring-1 ring-yellow-200 shadow-[0_0_16px_rgba(245,158,11,0.8)]'
                : isHovered
                ? 'bg-void-950/95 text-gold-400 border border-emerald-400/80 scale-105'
                : 'bg-void-950/88 text-slate-100 border border-gold-500/35 hover:border-gold-400 hover:text-gold-400'
            }`}
          >
            {continent.name}
          </button>
        </Html>
      )}
    </group>
  );
});

// Main 3D Planet Sphere Assembly
function PlanetScene({
  selectedContinent,
  setSelectedContinent,
  onSelectKingdom,
  onHoverContinentChange,
  autoSpin,
  showClouds,
  showLabels,
  kingdomMode,
  resetSignal,
}) {
  const globeRef = useRef(null);
  const cloudsRef = useRef(null);
  const controlsRef = useRef(null);
  const [hoveredContinentId, setHoveredContinentId] = useState(null);
  const [hoveredKingdom, setHoveredKingdom] = useState(null);
  const { playClick } = useAudioContext();
  const { quality } = usePerformance();
  const { camera, size } = useThree();

  useEffect(() => {
    const isNarrow = size.width < 460;
    camera.fov = isNarrow ? 47 : 42;
    camera.updateProjectionMatrix();
  }, [camera, size.width]);

  const isLow = quality.tier === 'low';
  const texW = isLow ? 512 : 1024;
  const texH = isLow ? 256 : 512;
  const lonSegs = isLow ? 56 : quality.tier === 'balanced' ? 84 : 108;
  const latSegs = isLow ? 36 : quality.tier === 'balanced' ? 54 : 70;

  const { mapTex, cloudTex } = useMemo(() => createPlanetTextures(texW, texH), [texW, texH]);
  useEffect(() => {
    return () => {
      mapTex?.dispose();
      cloudTex?.dispose();
    };
  }, [mapTex, cloudTex]);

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

  // Smooth camera slew toward selected continent
  const targetCamDir = useRef(null);
  useEffect(() => {
    if (!selectedContinent) return;
    const mapCont = CONTINENTS_WITH_AREAS.find((c) => c.id === selectedContinent.id);
    if (!mapCont) return;
    const { lon, lat } = worldToLonLat(mapCont.center[0], mapCont.center[1]);
    const localVec = lonLatToVec3(lon, lat, 1);
    if (globeRef.current) {
      localVec.applyQuaternion(globeRef.current.quaternion);
    }
    targetCamDir.current = localVec.normalize();
  }, [selectedContinent]);

  // Reset camera signal (frames Zarathune / Aetherion / Thornwyld / Frosthollow cleanly)
  useEffect(() => {
    if (resetSignal === 0) return;
    targetCamDir.current = new THREE.Vector3(0.32, 0.24, 0.91).normalize();
  }, [resetSignal]);

  useFrame((_, delta) => {
    if (autoSpin && !hoveredContinentId && !hoveredKingdom && globeRef.current) {
      globeRef.current.rotation.y += delta * 0.05;
    }
    if (cloudsRef.current && showClouds && !isLow) {
      cloudsRef.current.rotation.y += delta * 0.016;
    }

    if (targetCamDir.current && controlsRef.current) {
      const dist = camera.position.length();
      const desired = targetCamDir.current.clone().multiplyScalar(dist);
      camera.position.lerp(desired, Math.min(1, delta * 4.0));
      controlsRef.current.update();
      if (camera.position.distanceTo(desired) < 0.06) {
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

  const findContinentFromHit = useCallback((point) => {
    if (!globeRef.current) return null;
    const local = globeRef.current.worldToLocal(point.clone());
    const { lon, lat } = vec3ToLonLat(local);
    const { x, z } = lonLatToWorld(lon, lat);
    for (let i = 0; i < CONTINENT_BBOXES.length; i++) {
      const box = CONTINENT_BBOXES[i];
      if (x >= box.minX && x <= box.maxX && z >= box.minZ && z <= box.maxZ) {
        if (isPointInPolygon(box.continent.outline, x, z)) {
          return box.continent;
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
        {/* Main Displaced Planetary Surface (emissiveMap ensures night-side continents stay visible!) */}
        <mesh
          geometry={planetGeo}
          onPointerMove={(e) => {
            e.stopPropagation();
            const c = findContinentFromHit(e.point);
            setHoveredContinentId(c ? c.id : null);
          }}
          onPointerOut={() => setHoveredContinentId(null)}
          onClick={(e) => {
            e.stopPropagation();
            const c = findContinentFromHit(e.point);
            if (c) {
              playClick();
              handleSelectContinent(c);
            }
          }}
        >
          <meshStandardMaterial
            map={mapTex}
            emissiveMap={mapTex}
            emissive="#FFFFFF"
            emissiveIntensity={0.34}
            roughness={0.58}
            metalness={0.14}
          />
        </mesh>

        {/* Subtle Graticule Lat/Lon Shell */}
        <mesh scale={[1.003, 1.003, 1.003]}>
          <sphereGeometry args={[PLANET_RADIUS, 24, 16, -Math.PI / 2]} />
          <meshBasicMaterial color="#F59E0B" wireframe transparent opacity={0.055} />
        </mesh>

        {/* Drifting Atmospheric Cloud Layer */}
        {showClouds && !isLow && cloudTex && (
          <mesh ref={cloudsRef} scale={[1.035, 1.035, 1.035]}>
            <sphereGeometry args={[PLANET_RADIUS, 40, 28, -Math.PI / 2]} />
            <meshStandardMaterial
              map={cloudTex}
              transparent
              opacity={0.3}
              depthWrite={false}
              roughness={0.95}
            />
          </mesh>
        )}

        {/* 7 Continent Borders, 3D Mountains & Horizon-Aware Badges */}
        {CONTINENTS_WITH_AREAS.map((c) => (
          <GlobeContinentOverlay
            key={c.id}
            continent={c}
            isSelected={selectedContinent?.id === c.id}
            isHovered={hoveredContinentId === c.id}
            showLabels={showLabels}
            showMountains={!isLow}
            onSelect={handleSelectContinent}
            globeGroupRef={globeRef}
          />
        ))}

        {/* Sovereign Kingdoms Attached to Spherical Terrain */}
        {visibleKingdoms.map((k) => {
          const cont = CONTINENTS_WITH_AREAS.find((c) => c.id === k.continentId);
          if (!cont) return null;
          return (
            <GlobeKingdomMarker
              key={k.id}
              kingdom={k}
              continent={cont}
              isSelectedContinent={selectedContinent?.id === k.continentId}
              isHovered={hoveredKingdom?.id === k.id}
              onHover={setHoveredKingdom}
              onSelect={handleSelectKingdom}
              globeGroupRef={globeRef}
            />
          );
        })}
      </group>

      {/* Atmospheric Fresnel Limb Glow */}
      <mesh scale={[1.09, 1.09, 1.09]}>
        <sphereGeometry args={[PLANET_RADIUS, 32, 24]} />
        <meshBasicMaterial
          color="#38BDF8"
          transparent
          opacity={0.14}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      <OrbitControls
        ref={controlsRef}
        enableZoom={true}
        enablePan={false}
        minDistance={3.9}
        maxDistance={8.5}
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

export function WorldGlobeCanvas({ onSelectKingdom }) {
  const { selectedContinent, setSelectedContinent } = useLoreContext();
  const { playClick } = useAudioContext();
  const { quality } = usePerformance();
  const { containerRef, isActive } = useCanvasVisibility('120px');

  const [autoSpin, setAutoSpin] = useState(true);
  const [showClouds, setShowClouds] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const [kingdomMode, setKingdomMode] = useState('all'); // 'all' | 'capitals' | 'off'
  const [hoveredContinent, setHoveredContinent] = useState(null);
  const [resetSignal, setResetSignal] = useState(0);

  const cycleKingdomMode = () => {
    playClick();
    setKingdomMode((prev) => (prev === 'all' ? 'capitals' : prev === 'capitals' ? 'off' : 'all'));
  };

  return (
    <div ref={containerRef} className="w-full h-[380px] sm:h-[480px] md:h-[580px] relative isolate">
      <div className="absolute inset-0 z-0 isolate">
        <Canvas
          dpr={quality.dpr}
          frameloop={isActive ? 'always' : 'demand'}
          camera={{ position: [2.0, 1.5, 5.7], fov: 42 }}
          gl={{
            antialias: quality.tier !== 'low',
            alpha: true,
            powerPreference: 'high-performance',
          }}
        >
          <ambientLight intensity={1.0} />
          <hemisphereLight args={['#7DD3FC', '#1E293B', 0.55]} />
          <directionalLight position={[10, 8, 10]} intensity={2.2} color="#FFFBEB" />
          <directionalLight position={[-10, -4, -8]} intensity={0.85} color="#38BDF8" />

          <PlanetScene
            selectedContinent={selectedContinent}
            setSelectedContinent={setSelectedContinent}
            onSelectKingdom={onSelectKingdom}
            onHoverContinentChange={setHoveredContinent}
            autoSpin={autoSpin}
            showClouds={showClouds}
            showLabels={showLabels}
            kingdomMode={kingdomMode}
            resetSignal={resetSignal}
          />
        </Canvas>
      </div>

      {/* Live Hover Preview Pill (Top-Center when hovering a continent) */}
      {hoveredContinent && (
        <div className="hidden sm:flex absolute top-14 left-1/2 -translate-x-1/2 z-20 items-center gap-2 px-3 py-1 rounded-full bg-void-950/92 border border-gold-500/40 backdrop-blur-md text-[10.5px] font-mono text-gray-200 pointer-events-none shadow-xl">
          <span
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: hoveredContinent.accentGlow || '#FCD34D' }}
          />
          <span className="font-serif font-bold text-gold-400 uppercase tracking-wider">
            {hoveredContinent.name}
          </span>
          <span className="text-gray-500">•</span>
          <span>{hoveredContinent.kingdomsCount} Kingdoms</span>
          <span className="text-emerald-400 text-[9.5px]">Click to Focus</span>
        </div>
      )}

      {/* Bottom Interactive Globe Toolbar */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex flex-wrap items-center justify-center gap-1.5 px-3 py-1.5 rounded-full bg-void-950/92 border border-gold-500/35 backdrop-blur-md text-[10px] font-mono text-gray-300 shadow-2xl max-w-[95%]">
        <button
          type="button"
          aria-label={autoSpin ? 'Pause planetary rotation' : 'Enable planetary rotation'}
          onClick={() => {
            playClick();
            setAutoSpin((prev) => !prev);
          }}
          className={`flex items-center gap-1 px-2 py-1 rounded-full cursor-pointer transition-colors ${
            autoSpin ? 'text-emerald-400 bg-emerald-500/15' : 'text-gray-400 hover:text-white'
          }`}
          title="Toggle Planetary Rotation"
        >
          <Compass className="w-3 h-3" />
          <span>{autoSpin ? 'Spin On' : 'Spin Off'}</span>
        </button>

        <span className="text-gray-700">|</span>

        <button
          type="button"
          aria-label="Cycle kingdom markers visibility"
          onClick={cycleKingdomMode}
          className={`flex items-center gap-1 px-2 py-1 rounded-full cursor-pointer transition-colors ${
            kingdomMode !== 'off'
              ? 'text-gold-400 bg-gold-500/15'
              : 'text-gray-400 hover:text-white'
          }`}
          title="Cycle Kingdom Markers (All 52 / Capitals / Hidden)"
        >
          <Crown className="w-3 h-3" />
          <span>
            {kingdomMode === 'all'
              ? '52 Realms'
              : kingdomMode === 'capitals'
              ? '7 Capitals'
              : 'Markers Off'}
          </span>
        </button>

        {quality.tier !== 'low' && (
          <>
            <span className="text-gray-700">|</span>
            <button
              type="button"
              aria-label="Toggle atmospheric clouds"
              onClick={() => {
                playClick();
                setShowClouds((prev) => !prev);
              }}
              className={`flex items-center gap-1 px-2 py-1 rounded-full cursor-pointer transition-colors ${
                showClouds ? 'text-sky-300 bg-sky-500/15' : 'text-gray-400 hover:text-white'
              }`}
              title="Toggle Cloud Layer"
            >
              <Cloud className="w-3 h-3" />
              <span className="hidden xs:inline sm:inline">Clouds</span>
            </button>
          </>
        )}

        <span className="text-gray-700">|</span>

        <button
          type="button"
          aria-label="Toggle continent labels"
          onClick={() => {
            playClick();
            setShowLabels((prev) => !prev);
          }}
          className={`flex items-center gap-1 px-2 py-1 rounded-full cursor-pointer transition-colors ${
            showLabels ? 'text-gray-200 bg-white/10' : 'text-gray-400 hover:text-white'
          }`}
          title="Toggle Continent Name Labels"
        >
          <Eye className="w-3 h-3" />
          <span className="hidden xs:inline sm:inline">Labels</span>
        </button>

        <span className="text-gray-700">|</span>

        <button
          type="button"
          aria-label="Reset globe camera angle"
          onClick={() => {
            playClick();
            setResetSignal((n) => n + 1);
          }}
          className="flex items-center gap-1 px-2 py-1 rounded-full text-gold-400 hover:text-white cursor-pointer transition-colors"
          title="Reset Camera Angle"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset</span>
        </button>
      </div>
    </div>
  );
}
