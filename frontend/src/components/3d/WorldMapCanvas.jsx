import React, { useRef, useState, useMemo, useEffect, useCallback, memo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Html } from '@react-three/drei';
import * as THREE from 'three';
import {
  CONTINENTS_WITH_AREAS,
  WORLD_OCEANS,
  MAP_SEA_ROUTES,
  getSignedDistanceToPolygon,
  sampleContinentElevation,
  fbm2D,
} from '../../data/worldMapData.js';
import { getLeaderById } from '../../data/worldData.js';
import { getPowerClassification, getExistenceStatusMeta } from '../../data/powerSystem.js';
import { getKingdomLegendaryRoster } from '../../data/legendaryRosters.js';
import { useAudioContext } from '../../context/AudioContext.jsx';
import { usePerformance } from '../../context/PerformanceContext.jsx';
import { useCanvasVisibility } from '../../hooks/useCanvasVisibility.js';
import {
  Compass,
  Mountain,
  Ship,
  Landmark,
  Layers,
  MapPin,
  X,
  ArrowRight,
  Waves,
  Crown,
  Shield,
  Swords,
  Users,
  RotateCcw,
  Gauge,
} from 'lucide-react';
import { Link } from 'react-router-dom';

// ==========================================
// SHARED REUSABLE GEOMETRIES FOR ALL 52 KINGDOMS
// ==========================================
const MARKER_GEO = {
  capRing: new THREE.RingGeometry(0.2, 0.32, 20),
  realmRing: new THREE.RingGeometry(0.11, 0.19, 16),
  capBase: new THREE.CylinderGeometry(0.13, 0.16, 0.08, 8),
  realmBase: new THREE.CylinderGeometry(0.08, 0.1, 0.08, 6),
  turret: new THREE.CylinderGeometry(0.024, 0.03, 0.18, 6),
  capSpire: new THREE.CylinderGeometry(0.032, 0.075, 0.44, 6),
  realmSpire: new THREE.CylinderGeometry(0.02, 0.048, 0.24, 6),
  capGem: new THREE.OctahedronGeometry(0.11, 0),
  realmGem: new THREE.OctahedronGeometry(0.068, 0),
  treeLower: new THREE.ConeGeometry(0.11, 0.22, 5),
  treeUpper: new THREE.ConeGeometry(0.075, 0.16, 5),
};

// ==========================================
// PROCEDURAL OCEAN WAVE NORMAL TEXTURE
// ==========================================
function createOceanNormalTexture() {
  if (typeof document === 'undefined') return null;
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const imgData = ctx.createImageData(size, size);
  const data = imgData.data;

  const sampleH = (u, v) => {
    const a = u * Math.PI * 2;
    const b = v * Math.PI * 2;
    return (
      Math.sin(a * 3 + b * 2) * 0.35 +
      Math.cos(a * 5 - b * 4) * 0.25 +
      Math.sin(a * 9 + b * 7) * 0.12
    );
  };

  const eps = 1 / size;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const v = y / size;
      const dx = (sampleH(u + eps, v) - sampleH(u - eps, v)) * 2.2;
      const dy = (sampleH(u, v + eps) - sampleH(u, v - eps)) * 2.2;
      const len = Math.sqrt(dx * dx + dy * dy + 1);
      const nx = -dx / len;
      const ny = -dy / len;
      const nz = 1 / len;

      const idx = (y * size + x) * 4;
      data[idx] = Math.round((nx * 0.5 + 0.5) * 255);
      data[idx + 1] = Math.round((ny * 0.5 + 0.5) * 255);
      data[idx + 2] = Math.round((nz * 0.5 + 0.5) * 255);
      data[idx + 3] = 255;
    }
  }
  ctx.putImageData(imgData, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(14, 10);
  return tex;
}

// ==========================================
// 3D TERRAIN GEOMETRY BUILDER (Adaptive Resolution)
// ==========================================
function buildContinentTerrainGeometry(continent, step = 0.23) {
  const outline = continent.outline;
  let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
  for (let i = 0; i < outline.length; i++) {
    const [x, z] = outline[i];
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (z < minZ) minZ = z;
    if (z > maxZ) maxZ = z;
  }

  const pad = 0.6;
  minX -= pad;
  maxX += pad;
  minZ -= pad;
  maxZ += pad;

  const cols = Math.ceil((maxX - minX) / step) + 1;
  const rows = Math.ceil((maxZ - minZ) / step) + 1;

  const positions = new Float32Array(cols * rows * 3);
  const colors = new Float32Array(cols * rows * 3);
  const sdfs = new Float32Array(cols * rows);

  const baseC = new THREE.Color(continent.baseColor);
  const highC = new THREE.Color(continent.highlandColor);
  const peakC = new THREE.Color(continent.peakColor || '#E2E8F0');
  const coastC = new THREE.Color(continent.coastColor);
  const shelfC = new THREE.Color('#094A63');
  const desertC = new THREE.Color(continent.id === 'ashenfell' ? '#4F2823' : '#C89B4B');
  const sandC = new THREE.Color(
    continent.id === 'kaelros'
      ? '#6E93B2'
      : continent.id === 'ashenfell'
      ? '#4A2525'
      : continent.id === 'umbralis'
      ? '#3D225E'
      : '#B9985A'
  );
  const tmpColor = new THREE.Color();
  const seed = continent.seed || 1;

  for (let r = 0; r < rows; r++) {
    const z = minZ + r * step;
    for (let c = 0; c < cols; c++) {
      const x = minX + c * step;
      const idx = r * cols + c;
      const sdf = getSignedDistanceToPolygon(outline, x, z);
      sdfs[idx] = sdf;

      let y = sampleContinentElevation(continent, x, z, sdf);
      if (continent.id === 'nadirah' && sdf >= -0.05) {
        y += 0.16;
      }

      positions[idx * 3] = x;
      positions[idx * 3 + 1] = y;
      positions[idx * 3 + 2] = z;

      if (sdf < 0) {
        tmpColor.copy(coastC).lerp(shelfC, Math.min(1, -sdf / 0.35));
      } else if (sdf < 0.22) {
        const t = sdf / 0.22;
        tmpColor.copy(sandC).lerp(baseC, t);
      } else {
        const elevNorm = Math.max(0, Math.min(1, (y - 0.18) / (continent.highlandElevation || 0.75)));
        const biomeVar = fbm2D(x * 0.45, z * 0.45, seed + 41, 3) * 0.5 + 0.5;

        tmpColor.copy(baseC).lerp(highC, Math.min(1, elevNorm * 1.15));

        if (biomeVar > 0.55 && elevNorm < 0.55) {
          tmpColor.lerp(highC, (biomeVar - 0.55) * 0.5);
        }

        if (continent.desertZones) {
          for (let dIdx = 0; dIdx < continent.desertZones.length; dIdx++) {
            const dz = continent.desertZones[dIdx];
            const dist = Math.hypot(x - dz.x, z - dz.z);
            if (dist < dz.radius) {
              const dt = 1 - dist / dz.radius;
              tmpColor.lerp(desertC, dt * 0.72);
            }
          }
        }

        if (elevNorm > 0.62) {
          const pt = Math.min(1, (elevNorm - 0.62) / 0.38);
          tmpColor.lerp(peakC, pt * 0.9);
        }
      }

      colors[idx * 3] = tmpColor.r;
      colors[idx * 3 + 1] = tmpColor.g;
      colors[idx * 3 + 2] = tmpColor.b;
    }
  }

  const indices = [];
  for (let r = 0; r < rows - 1; r++) {
    for (let c = 0; c < cols - 1; c++) {
      const a = r * cols + c;
      const b = a + 1;
      const d = (r + 1) * cols + c;
      const e = d + 1;

      if (sdfs[a] > -0.35 || sdfs[b] > -0.35 || sdfs[d] > -0.35 || sdfs[e] > -0.35) {
        indices.push(a, d, b);
        indices.push(b, d, e);
      }
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

// ==========================================
// 3D INTERACTIVE KINGDOM CITADEL / CASTLE MARKER
// ==========================================
const KingdomMarker = memo(function KingdomMarker({
  kingdom,
  continent,
  isSelected,
  isHovered,
  animateMarkers,
  castShadow,
  onHover,
  onSelect,
}) {
  const gemRef = useRef(null);
  const ringRef = useRef(null);
  const { playHover, playClick } = useAudioContext();

  const [kx, kz] = kingdom.coords;

  const baseY = useMemo(() => {
    let y = sampleContinentElevation(continent, kx, kz);
    if (continent.id === 'nadirah') y += 0.16;
    return y + 0.01;
  }, [continent, kx, kz]);

  useFrame((state, delta) => {
    if (!animateMarkers) return;
    if (gemRef.current && (kingdom.isCapital || isHovered || isSelected)) {
      gemRef.current.rotation.y += delta * (kingdom.isCapital ? 1.2 : 0.9);
      gemRef.current.position.y =
        (kingdom.isCapital ? 0.64 : 0.36) +
        Math.sin(state.clock.elapsedTime * 2.0 + kx) * 0.025;
    }
    if (ringRef.current && (isHovered || isSelected)) {
      ringRef.current.rotation.z += delta * 1.4;
    }
  });

  const markerColor = kingdom.isCapital ? '#FCD34D' : continent.accentGlow || '#00FF9D';
  const emissiveColor = kingdom.isCapital ? '#F59E0B' : continent.accentGlow || '#00FF9D';

  return (
    <group
      position={[kx, baseY, kz]}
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
        ref={ringRef}
        geometry={kingdom.isCapital ? MARKER_GEO.capRing : MARKER_GEO.realmRing}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.02, 0]}
      >
        <meshBasicMaterial
          color={isSelected ? '#FFFFFF' : isHovered ? '#FDE047' : markerColor}
          transparent
          opacity={isSelected ? 0.95 : isHovered ? 0.85 : 0.42}
          side={THREE.DoubleSide}
        />
      </mesh>

      <mesh
        geometry={kingdom.isCapital ? MARKER_GEO.capBase : MARKER_GEO.realmBase}
        position={[0, 0.04, 0]}
        castShadow={castShadow}
        receiveShadow={castShadow}
      >
        <meshStandardMaterial color="#1E293B" roughness={0.65} metalness={0.35} />
      </mesh>

      {kingdom.isCapital &&
        [
          [0.11, 0.11],
          [-0.11, 0.11],
          [0.11, -0.11],
          [-0.11, -0.11],
        ].map(([tx, tz], idx) => (
          <mesh key={idx} geometry={MARKER_GEO.turret} position={[tx, 0.12, tz]} castShadow={castShadow}>
            <meshStandardMaterial color="#334155" roughness={0.5} metalness={0.45} />
          </mesh>
        ))}

      <mesh
        geometry={kingdom.isCapital ? MARKER_GEO.capSpire : MARKER_GEO.realmSpire}
        position={[0, kingdom.isCapital ? 0.24 : 0.14, 0]}
        castShadow={castShadow}
      >
        <meshStandardMaterial
          color={markerColor}
          roughness={0.22}
          metalness={0.82}
          emissive={emissiveColor}
          emissiveIntensity={isSelected ? 0.95 : isHovered ? 0.75 : 0.32}
        />
      </mesh>

      <mesh
        ref={gemRef}
        geometry={kingdom.isCapital ? MARKER_GEO.capGem : MARKER_GEO.realmGem}
        position={[0, kingdom.isCapital ? 0.64 : 0.36, 0]}
      >
        <meshStandardMaterial
          color={kingdom.isCapital ? '#FFFBEB' : markerColor}
          roughness={0.1}
          metalness={0.9}
          emissive={emissiveColor}
          emissiveIntensity={isSelected ? 1.0 : isHovered ? 0.85 : 0.5}
        />
      </mesh>

      {(isHovered || isSelected) && (
        <Html
          position={[0, kingdom.isCapital ? 1.1 : 0.78, 0]}
          center
          zIndexRange={[18, 14]}
          style={{ pointerEvents: 'none' }}
        >
          <div className="px-2.5 py-1.5 rounded-xl bg-void-950/95 border border-gold-400/90 backdrop-blur-md shadow-2xl text-left whitespace-nowrap min-w-[160px]">
            <div className="flex items-center justify-between gap-2 mb-1">
              {kingdom.isCapital ? (
                <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 flex items-center gap-1">
                  <Crown className="w-2.5 h-2.5 text-amber-400" /> Capital
                </span>
              ) : (
                <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                  Sovereign Realm
                </span>
              )}
              <span className="text-[9.5px] font-mono text-gold-400 font-bold flex items-center gap-0.5">
                <Swords className="w-2.5 h-2.5" /> {kingdom.militaryStrength}
              </span>
            </div>
            <h4 className="font-serif font-bold text-xs text-white leading-tight">
              {kingdom.name}
            </h4>
            <div className="flex items-center justify-between gap-3 text-[9.5px] font-sans text-gray-300 mt-1 pt-1 border-t border-gray-800">
              <span className="flex items-center gap-1 truncate max-w-[115px]">
                <MapPin className="w-2.5 h-2.5 text-gold-400 shrink-0" />
                <span className="truncate">{kingdom.capital.split(',')[0]}</span>
              </span>
              <span className="font-mono text-gray-400 text-[9px]">{kingdom.population}</span>
            </div>
          </div>
        </Html>
      )}
    </group>
  );
});

// ==========================================
// 3D RIVER RIBBON COMPONENT
// ==========================================
const RiverNetwork = memo(function RiverNetwork({ riverPath, continent }) {
  const geometry = useMemo(() => {
    const pts = riverPath.map(([rx, rz]) => {
      let y = sampleContinentElevation(continent, rx, rz);
      if (continent.id === 'nadirah') y += 0.16;
      return new THREE.Vector3(rx, y + 0.025, rz);
    });
    const curve = new THREE.CatmullRomCurve3(pts);
    return new THREE.TubeGeometry(curve, 18, 0.055, 5, false);
  }, [riverPath, continent]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  const isLava = continent.id === 'ashenfell';

  return (
    <mesh geometry={geometry} scale={[1, 0.35, 1]}>
      <meshStandardMaterial
        color={isLava ? '#FB923C' : '#38BDF8'}
        emissive={isLava ? '#EA580C' : '#0284C7'}
        emissiveIntensity={isLava ? 0.85 : 0.45}
        roughness={0.2}
        metalness={0.5}
      />
    </mesh>
  );
});

// ==========================================
// INSTANCED 3D BIOME FOREST CLUSTERS (2 Draw Calls per Continent!)
// ==========================================
const BiomeForests = memo(function BiomeForests({ continent }) {
  const lowerRef = useRef(null);
  const upperRef = useRef(null);

  const trees = useMemo(() => {
    if (!continent.forestZones || continent.forestZones.length === 0) return [];
    const list = [];
    continent.forestZones.forEach((zone, zIdx) => {
      for (let i = 0; i < zone.count; i++) {
        const angle = (i * 2.39996 + zIdx * 1.7) % (Math.PI * 2);
        const rad = ((i + 0.5) / zone.count) * zone.radius;
        const tx = zone.x + Math.cos(angle) * rad;
        const tz = zone.z + Math.sin(angle) * rad;
        const sdf = getSignedDistanceToPolygon(continent.outline, tx, tz);
        if (sdf > 0.28) {
          const ty = sampleContinentElevation(continent, tx, tz, sdf);
          const scale = 0.75 + ((i * 37) % 10) * 0.045;
          list.push({ x: tx, y: ty, z: tz, scale, color: zone.color });
        }
      }
    });
    return list;
  }, [continent]);

  useEffect(() => {
    if (!lowerRef.current || !upperRef.current || trees.length === 0) return;
    const dummy = new THREE.Object3D();
    const c = new THREE.Color();

    trees.forEach((t, i) => {
      c.set(t.color);
      dummy.position.set(t.x, t.y + 0.07 * t.scale, t.z);
      dummy.scale.setScalar(t.scale);
      dummy.rotation.set(0, i * 0.7, 0);
      dummy.updateMatrix();
      lowerRef.current.setMatrixAt(i, dummy.matrix);
      lowerRef.current.setColorAt(i, c);

      dummy.position.set(t.x, t.y + 0.16 * t.scale, t.z);
      dummy.updateMatrix();
      upperRef.current.setMatrixAt(i, dummy.matrix);
      upperRef.current.setColorAt(i, c);
    });

    lowerRef.current.instanceMatrix.needsUpdate = true;
    upperRef.current.instanceMatrix.needsUpdate = true;
    if (lowerRef.current.instanceColor) lowerRef.current.instanceColor.needsUpdate = true;
    if (upperRef.current.instanceColor) upperRef.current.instanceColor.needsUpdate = true;
  }, [trees]);

  if (trees.length === 0) return null;

  return (
    <group>
      <instancedMesh ref={lowerRef} args={[MARKER_GEO.treeLower, null, trees.length]}>
        <meshStandardMaterial
          roughness={0.75}
          emissive={continent.id === 'virendra' ? '#00FF9D' : '#1E293B'}
          emissiveIntensity={continent.id === 'virendra' ? 0.12 : 0.04}
        />
      </instancedMesh>
      <instancedMesh ref={upperRef} args={[MARKER_GEO.treeUpper, null, trees.length]}>
        <meshStandardMaterial roughness={0.7} />
      </instancedMesh>
    </group>
  );
});

// ==========================================
// 3D NATURAL IRREGULAR OFFSHORE ISLANDS
// ==========================================
const NaturalIsland = memo(function NaturalIsland({ isl, continent, castShadow }) {
  const { geo, shoreline } = useMemo(() => {
    const pts = [];
    const segs = 18;
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const noise =
        0.78 + 0.22 * Math.sin(a * 3 + isl.x) + 0.14 * Math.cos(a * 5 + isl.z);
      const r = isl.r * noise;
      pts.push([isl.x + Math.cos(a) * r, isl.z + Math.sin(a) * r]);
    }
    const shape = new THREE.Shape();
    pts.forEach(([px, pz], idx) => {
      if (idx === 0) shape.moveTo(px, -pz);
      else shape.lineTo(px, -pz);
    });
    shape.closePath();

    const extruded = new THREE.ExtrudeGeometry(shape, {
      depth: 0.16,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 1,
      bevelSize: 0.1,
      bevelThickness: 0.07,
    });

    const linePts = pts.map(([px, pz]) => new THREE.Vector3(px, 0.24, pz));
    linePts.push(new THREE.Vector3(pts[0][0], 0.24, pts[0][1]));

    return { geo: extruded, shoreline: linePts };
  }, [isl]);

  useEffect(() => () => geo.dispose(), [geo]);

  return (
    <group>
      <mesh position={[isl.x, -0.02, isl.z]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[isl.r * 1.45, 16]} />
        <meshStandardMaterial color="#0891B2" transparent opacity={0.2} roughness={0.4} />
      </mesh>
      <mesh
        geometry={geo}
        rotation={[-Math.PI / 2, 0, 0]}
        castShadow={castShadow}
        receiveShadow={castShadow}
      >
        <meshStandardMaterial
          color={continent.baseColor}
          roughness={0.75}
          metalness={0.14}
          emissive={continent.accentGlow}
          emissiveIntensity={0.08}
        />
      </mesh>
      <lineLoop>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={shoreline.length}
            array={new Float32Array(shoreline.flatMap((p) => [p.x, p.y, p.z]))}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color={continent.coastColor} transparent opacity={0.55} />
      </lineLoop>
    </group>
  );
});

// ==========================================
// 3D SCULPTED CONTINENT COMPONENT
// ==========================================
const RealisticContinent = memo(function RealisticContinent({
  continent,
  isHovered,
  isSelected,
  onHover,
  onSelect,
  showKingdoms,
  showCapitals,
  showMountains,
  showRivers,
  showShelves,
  selectedKingdom,
  hoveredKingdom,
  onHoverKingdom,
  onSelectKingdom,
  quality,
}) {
  const groupRef = useRef(null);
  const { playHover, playClick } = useAudioContext();

  const terrainGeometry = useMemo(
    () => buildContinentTerrainGeometry(continent, quality.terrainStep),
    [continent, quality.terrainStep]
  );
  useEffect(() => () => terrainGeometry.dispose(), [terrainGeometry]);

  const { shorelinePoints, shelfGeometry } = useMemo(() => {
    const shelf = new THREE.Shape();
    const pts = [];

    let cx = 0, cz = 0;
    continent.outline.forEach(([x, z]) => {
      cx += x;
      cz += z;
    });
    cx /= continent.outline.length;
    cz /= continent.outline.length;

    continent.outline.forEach(([x, z], i) => {
      let sy = sampleContinentElevation(continent, x, z, 0.02);
      if (continent.id === 'nadirah') sy += 0.16;
      pts.push(new THREE.Vector3(x, sy + 0.02, z));

      const dx = x - cx;
      const dz = z - cz;
      const dist = Math.hypot(dx, dz) || 1;
      const expand = 0.45;
      const sx = x + (dx / dist) * expand;
      const sz = z + (dz / dist) * expand;
      if (i === 0) shelf.moveTo(sx, -sz);
      else shelf.lineTo(sx, -sz);
    });
    shelf.closePath();

    if (pts.length > 0) {
      pts.push(pts[0].clone());
    }

    const sGeo = new THREE.ShapeGeometry(shelf);
    return { shorelinePoints: pts, shelfGeometry: sGeo };
  }, [continent]);

  useEffect(() => () => shelfGeometry.dispose(), [shelfGeometry]);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const targetY = isSelected ? 0.24 : isHovered ? 0.09 : 0;
    if (Math.abs(groupRef.current.position.y - targetY) > 0.001) {
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        targetY,
        Math.min(1, delta * 6)
      );
    }
  });

  const centerY = useMemo(() => {
    let y = sampleContinentElevation(continent, continent.center[0], continent.center[1]);
    if (continent.id === 'nadirah') y += 0.16;
    return y + 0.55;
  }, [continent]);

  return (
    <group
      ref={groupRef}
      onPointerOver={(e) => {
        e.stopPropagation();
        playHover();
        onHover(continent.id);
      }}
      onPointerOut={() => onHover(null)}
      onClick={(e) => {
        e.stopPropagation();
        playClick();
        onSelect(continent);
      }}
      cursor="pointer"
    >
      {showShelves && quality.enableShelves && (
        <mesh geometry={shelfGeometry} position={[0, -0.025, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <meshStandardMaterial
            color={continent.id === 'umbralis' ? '#4C1D95' : '#0891B2'}
            transparent
            opacity={continent.id === 'nadirah' ? 0.24 : 0.22}
            roughness={0.35}
            metalness={0.1}
          />
        </mesh>
      )}

      <mesh
        geometry={terrainGeometry}
        receiveShadow={quality.shadows}
        castShadow={quality.shadows}
      >
        <meshStandardMaterial
          vertexColors
          roughness={0.78}
          metalness={0.12}
          emissive={continent.accentGlow}
          emissiveIntensity={isSelected ? 0.18 : isHovered ? 0.09 : 0.02}
        />
      </mesh>

      <lineLoop>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={shorelinePoints.length}
            array={new Float32Array(shorelinePoints.flatMap((p) => [p.x, p.y, p.z]))}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color={isSelected ? '#FDE047' : isHovered ? '#00FF9D' : continent.coastColor}
          transparent
          opacity={isSelected ? 1.0 : isHovered ? 0.92 : 0.62}
        />
      </lineLoop>

      {showMountains &&
        continent.mountainChain?.map((m, i) => {
          let terrainY = sampleContinentElevation(continent, m.x, m.z);
          if (continent.id === 'nadirah') terrainY += 0.16;
          const rockColor =
            continent.id === 'ashenfell'
              ? '#29171A'
              : continent.id === 'umbralis'
              ? '#26183D'
              : '#222B3B';
          const capColor =
            continent.id === 'kaelros'
              ? '#F0F9FF'
              : continent.id === 'solaria'
              ? '#FEF3C7'
              : continent.id === 'ashenfell'
              ? '#EA580C'
              : continent.id === 'virendra'
              ? '#6EE7B7'
              : continent.id === 'aethelheim'
              ? '#FDE047'
              : '#E2E8F0';

          return (
            <group
              key={`mnt-${i}`}
              position={[m.x, terrainY - 0.06, m.z]}
              rotation={[0, (i * 1.1) % Math.PI, 0]}
            >
              <mesh position={[0, m.h * 0.34, 0]} castShadow={quality.shadows} receiveShadow={quality.shadows}>
                <coneGeometry args={[m.r * 0.72, m.h * 0.72, 6]} />
                <meshStandardMaterial color={rockColor} roughness={0.88} metalness={0.18} />
              </mesh>
              <mesh position={[0, m.h * 0.56, 0]}>
                <coneGeometry args={[m.r * 0.3, m.h * 0.28, 6]} />
                <meshStandardMaterial
                  color={capColor}
                  roughness={0.35}
                  metalness={0.25}
                  emissive={continent.id === 'ashenfell' ? '#EA580C' : continent.accentGlow}
                  emissiveIntensity={continent.id === 'ashenfell' ? 0.55 : 0.14}
                />
              </mesh>

              {quality.tier !== 'low' && (
                <>
                  <mesh
                    position={[m.r * 0.42, m.h * 0.22, m.r * 0.18]}
                    rotation={[0.08, 0.7, -0.1]}
                    castShadow={quality.shadows}
                  >
                    <coneGeometry args={[m.r * 0.45, m.h * 0.46, 5]} />
                    <meshStandardMaterial color={rockColor} roughness={0.9} metalness={0.15} />
                  </mesh>
                  <mesh
                    position={[-m.r * 0.38, m.h * 0.19, -m.r * 0.2]}
                    rotation={[-0.08, 1.4, 0.1]}
                    castShadow={quality.shadows}
                  >
                    <coneGeometry args={[m.r * 0.4, m.h * 0.4, 5]} />
                    <meshStandardMaterial color={rockColor} roughness={0.9} metalness={0.15} />
                  </mesh>
                </>
              )}
            </group>
          );
        })}

      {showRivers &&
        continent.rivers?.map((riverPath, i) => (
          <RiverNetwork key={`river-${i}`} riverPath={riverPath} continent={continent} />
        ))}

      {quality.enableTrees && <BiomeForests continent={continent} />}

      {continent.islands?.map((isl, i) => (
        <NaturalIsland key={`isl-${i}`} isl={isl} continent={continent} castShadow={quality.shadows} />
      ))}

      {showKingdoms &&
        continent.kingdoms?.map((k) => {
          if (!showCapitals && k.isCapital) return null;
          return (
            <KingdomMarker
              key={k.id}
              kingdom={k}
              continent={continent}
              isSelected={selectedKingdom?.id === k.id}
              isHovered={hoveredKingdom?.id === k.id}
              animateMarkers={quality.animateMarkers}
              castShadow={quality.shadows}
              onHover={onHoverKingdom}
              onSelect={onSelectKingdom}
            />
          );
        })}

      <Html
        position={[continent.center[0], centerY, continent.center[1]]}
        center
        zIndexRange={[12, 7]}
        style={{ pointerEvents: 'none' }}
      >
        <div
          className={`px-2.5 py-0.5 rounded-full border backdrop-blur-md transition-all duration-300 select-none whitespace-nowrap ${
            isSelected
              ? 'bg-gold-500/95 text-void-950 font-serif font-black text-[11px] tracking-[0.14em] scale-110 shadow-[0_0_18px_rgba(245,158,11,0.8)] border-yellow-200'
              : isHovered
              ? 'bg-void-950/92 text-gold-400 font-serif font-bold text-[10.5px] tracking-[0.12em] scale-105 border-gold-400 shadow-md'
              : 'bg-void-950/85 text-slate-200 font-serif font-semibold text-[9.5px] tracking-[0.12em] border-gold-500/35 shadow-sm'
          }`}
        >
          <span className="uppercase">{continent.name}</span>
        </div>
      </Html>
    </group>
  );
});

// ==========================================
// PROCEDURAL DEEP OCEAN TABLE & NAUTICAL CARTOGRAPHY
// ==========================================
const CoherentOceanTable = memo(function CoherentOceanTable({
  showGraticules,
  showRoutes,
  enableOceanNormal,
  receiveShadow,
}) {
  const oceanNormalMap = useMemo(
    () => (enableOceanNormal ? createOceanNormalTexture() : null),
    [enableOceanNormal]
  );
  useEffect(() => () => oceanNormalMap?.dispose(), [oceanNormalMap]);

  const graticuleGeometry = useMemo(() => {
    const pts = [];
    const minX = -32, maxX = 34, minZ = -20, maxZ = 20;
    for (let x = -30; x <= 32; x += 4) {
      pts.push(x, 0.012, minZ, x, 0.012, maxZ);
    }
    for (let z = -18; z <= 18; z += 4) {
      pts.push(minX, 0.012, z, maxX, 0.012, z);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    return g;
  }, []);

  useEffect(() => () => graticuleGeometry.dispose(), [graticuleGeometry]);

  const routeGeometries = useMemo(() => {
    return MAP_SEA_ROUTES.map((route) => {
      const pts = route.pathPts || route.path;
      if (!pts) return null;
      const points = pts.map(([x, z]) => new THREE.Vector3(x, 0.06, z));
      const curve = new THREE.CatmullRomCurve3(points);
      return new THREE.BufferGeometry().setFromPoints(curve.getPoints(24));
    });
  }, []);

  useEffect(
    () => () => routeGeometries.forEach((g) => g?.dispose()),
    [routeGeometries]
  );

  useFrame((_, delta) => {
    if (oceanNormalMap) {
      oceanNormalMap.offset.x = (oceanNormalMap.offset.x + delta * 0.008) % 1;
      oceanNormalMap.offset.y = (oceanNormalMap.offset.y + delta * 0.005) % 1;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[1, -0.02, 0]} receiveShadow={receiveShadow}>
        <planeGeometry args={[76, 50]} />
        <meshStandardMaterial
          color="#041022"
          roughness={enableOceanNormal ? 0.28 : 0.45}
          metalness={enableOceanNormal ? 0.62 : 0.4}
          normalMap={oceanNormalMap}
          normalScale={oceanNormalMap ? new THREE.Vector2(0.32, 0.32) : undefined}
        />
      </mesh>

      {showGraticules && (
        <group>
          <lineSegments geometry={graticuleGeometry}>
            <lineBasicMaterial color="#1E3A5F" transparent opacity={0.26} />
          </lineSegments>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[1, 0.015, 0]}>
            <planeGeometry args={[66, 0.04]} />
            <meshBasicMaterial color="#D97706" transparent opacity={0.28} />
          </mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 0]}>
            <planeGeometry args={[0.04, 40]} />
            <meshBasicMaterial color="#D97706" transparent opacity={0.22} />
          </mesh>
        </group>
      )}

      <group position={[-22.2, 0.025, -12.5]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.8, 1.87, 40]} />
          <meshBasicMaterial color="#F59E0B" transparent opacity={0.42} side={THREE.DoubleSide} />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.05, 1.1, 28]} />
          <meshBasicMaterial color="#D97706" transparent opacity={0.3} side={THREE.DoubleSide} />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.05, 3.8]} />
          <meshBasicMaterial color="#F59E0B" transparent opacity={0.35} />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, Math.PI / 2]}>
          <planeGeometry args={[0.05, 3.8]} />
          <meshBasicMaterial color="#F59E0B" transparent opacity={0.35} />
        </mesh>
        <Html position={[0, 0.08, -2.1]} center zIndexRange={[6, 2]} style={{ pointerEvents: 'none' }}>
          <span className="font-serif font-black text-[11px] text-gold-400 tracking-widest select-none">
            N
          </span>
        </Html>
      </group>

      {WORLD_OCEANS.map((ocean, i) => (
        <Html
          key={`ocean-${i}`}
          position={ocean.position}
          center
          zIndexRange={[5, 1]}
          style={{ pointerEvents: 'none', userSelect: 'none' }}
        >
          <div className="text-center opacity-45 whitespace-nowrap">
            <span className="font-serif italic tracking-[0.22em] text-[8.5px] text-sky-300/90 block uppercase">
              ~ {ocean.name} ~
            </span>
            <span className="font-mono text-[6.5px] text-slate-400 uppercase tracking-widest">
              {ocean.subtitle}
            </span>
          </div>
        </Html>
      ))}

      {showRoutes &&
        routeGeometries.map(
          (geom, i) =>
            geom && (
              <line key={`route-${i}`} geometry={geom}>
                <lineBasicMaterial color="#00FF9D" transparent opacity={0.42} />
              </line>
            )
        )}
    </group>
  );
});

// ==========================================
// MAIN WORLD MAP CANVAS EXPORT
// ==========================================
export function WorldMapCanvas({ onSelectionChange }) {
  const [hoveredId, setHoveredId] = useState(null);
  const [selectedContinent, setSelectedContinent] = useState(null);
  const [hoveredKingdom, setHoveredKingdom] = useState(null);
  const [selectedKingdom, setSelectedKingdom] = useState(null);

  useEffect(() => {
    onSelectionChange?.(Boolean(selectedContinent || selectedKingdom));
  }, [selectedContinent, selectedKingdom, onSelectionChange]);

  const [showKingdoms, setShowKingdoms] = useState(true);
  const [showCapitals, setShowCapitals] = useState(true);
  const [showMountains, setShowMountains] = useState(true);
  const [showRivers, setShowRivers] = useState(true);
  const [showShelves, setShowShelves] = useState(true);
  const [showRoutes, setShowRoutes] = useState(true);
  const [showGraticules, setShowGraticules] = useState(true);
  const [isLayersOpen, setIsLayersOpen] = useState(false);

  const { playClick } = useAudioContext();
  const { mode, setMode, effectiveTier, quality } = usePerformance();
  const { containerRef, isActive } = useCanvasVisibility('160px');

  const handleContinentSelect = useCallback((continent) => {
    setSelectedKingdom(null);
    setSelectedContinent((prev) => (prev?.id === continent?.id ? null : continent));
  }, []);

  const handleKingdomSelect = useCallback((kingdom, continent) => {
    setSelectedKingdom(kingdom);
    setSelectedContinent(
      continent || CONTINENTS_WITH_AREAS.find((c) => c.id === kingdom.continentId)
    );
  }, []);

  return (
    <div ref={containerRef} className="w-full h-full relative select-none overflow-hidden bg-[#020611]">
      {/* Isolated z-0 WebGL Layer: traps all <Html> map labels safely beneath UI overlays */}
      <div className="absolute inset-0 z-0 isolate">
        <Canvas
          shadows={quality.shadows}
          dpr={quality.dpr}
          frameloop={isActive ? 'always' : 'demand'}
          gl={{ antialias: quality.tier !== 'low', alpha: true, powerPreference: 'high-performance' }}
        >
          <PerspectiveCamera makeDefault position={[1.5, 33, 27]} fov={39} />
          <fog attach="fog" args={['#020611', 55, 102]} />

          <ambientLight intensity={0.62} />
          <hemisphereLight args={['#38BDF8', '#090D16', 0.45]} />
          <directionalLight
            position={[22, 30, 18]}
            intensity={2.1}
            color="#FFF7DC"
            castShadow={quality.shadows}
            shadow-mapSize-width={quality.shadowMapSize}
            shadow-mapSize-height={quality.shadowMapSize}
            shadow-camera-left={-28}
            shadow-camera-right={30}
            shadow-camera-top={20}
            shadow-camera-bottom={-20}
            shadow-bias={-0.0005}
          />
          <directionalLight position={[-20, 14, -18]} intensity={0.65} color="#38BDF8" />
          {quality.tier !== 'low' && (
            <pointLight position={[0, 8, 0]} color="#F59E0B" intensity={4.5} distance={36} />
          )}

          {CONTINENTS_WITH_AREAS.map((c) => (
            <RealisticContinent
              key={c.id}
              continent={c}
              isHovered={hoveredId === c.id}
              isSelected={selectedContinent?.id === c.id}
              onHover={setHoveredId}
              onSelect={handleContinentSelect}
              showKingdoms={showKingdoms}
              showCapitals={showCapitals}
              showMountains={showMountains}
              showRivers={showRivers}
              showShelves={showShelves}
              selectedKingdom={selectedKingdom}
              hoveredKingdom={hoveredKingdom}
              onHoverKingdom={setHoveredKingdom}
              onSelectKingdom={handleKingdomSelect}
              quality={quality}
            />
          ))}

          <CoherentOceanTable
            showGraticules={showGraticules}
            showRoutes={showRoutes}
            enableOceanNormal={quality.enableOceanNormal}
            receiveShadow={quality.shadows}
          />

          <OrbitControls
            target={[1.5, 0, -2.5]}
            enableZoom={true}
            enablePan={true}
            enableDamping={quality.tier !== 'low'}
            dampingFactor={0.06}
            minDistance={12}
            maxDistance={44}
            maxPolarAngle={Math.PI / 2.25}
            minPolarAngle={Math.PI / 5.5}
            maxAzimuthAngle={0.75}
            minAzimuthAngle={-0.75}
            rotateSpeed={0.45}
          />
        </Canvas>
      </div>

      {/* Floating Cartographic Layers & Quality Menu */}
      <div className="absolute top-[84px] right-4 z-30 pointer-events-auto">
        <button
          onClick={() => {
            playClick();
            setIsLayersOpen(!isLayersOpen);
          }}
          className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-void-950/90 border border-gold-500/40 text-gold-400 hover:text-white hover:bg-gold-500/20 text-xs font-mono backdrop-blur-md shadow-lg transition-all cursor-pointer"
          title="Toggle Atlas Layers & Graphics Quality"
        >
          <Layers className="w-3.5 h-3.5 text-gold-400" />
          <span className="hidden sm:inline">Layers</span>
          <span className="px-1.5 py-0.2 rounded-full bg-gold-500/20 text-gold-300 text-[10px] font-bold">
            {[
              showKingdoms,
              showCapitals,
              showMountains,
              showRivers,
              showShelves,
              showRoutes,
              showGraticules,
            ].filter(Boolean).length}
          </span>
        </button>

        {isLayersOpen && (
          <div className="mt-2 bg-void-950/95 border border-gold-500/40 rounded-xl p-3.5 backdrop-blur-xl shadow-2xl flex flex-col gap-2.5 text-xs min-w-[215px] max-w-[calc(100vw-2rem)]">
            <div className="flex items-center justify-between font-serif font-bold text-gold-400 border-b border-gray-800 pb-1.5">
              <span>Atlas Layers</span>
              <button
                type="button"
                aria-label="Close Atlas Layers"
                onClick={() => setIsLayersOpen(false)}
                className="text-gray-400 hover:text-white p-1 rounded"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <label className="flex items-center gap-2 cursor-pointer hover:text-gold-300 transition-colors text-gray-300">
              <input
                type="checkbox"
                checked={showKingdoms}
                onChange={() => setShowKingdoms(!showKingdoms)}
                className="accent-gold-500 rounded"
              />
              <Crown className="w-3 h-3 text-gold-400" />
              <span className="font-semibold text-white">All 52 Kingdoms</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer hover:text-gold-300 transition-colors text-gray-300">
              <input
                type="checkbox"
                checked={showCapitals}
                onChange={() => setShowCapitals(!showCapitals)}
                className="accent-gold-500 rounded"
              />
              <Landmark className="w-3 h-3 text-amber-400" />
              <span>Capitals & Beacons</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer hover:text-gold-300 transition-colors text-gray-300">
              <input
                type="checkbox"
                checked={showMountains}
                onChange={() => setShowMountains(!showMountains)}
                className="accent-gold-500 rounded"
              />
              <Mountain className="w-3 h-3 text-gray-400" />
              <span>Mountain Fold Belts</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer hover:text-gold-300 transition-colors text-gray-300">
              <input
                type="checkbox"
                checked={showRivers}
                onChange={() => setShowRivers(!showRivers)}
                className="accent-gold-500 rounded"
              />
              <Waves className="w-3 h-3 text-sky-400" />
              <span>River Networks</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer hover:text-gold-300 transition-colors text-gray-300">
              <input
                type="checkbox"
                checked={showShelves}
                onChange={() => setShowShelves(!showShelves)}
                className="accent-gold-500 rounded"
              />
              <Waves className="w-3 h-3 text-emerald-400" />
              <span>Coastal Shelves</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer hover:text-gold-300 transition-colors text-gray-300">
              <input
                type="checkbox"
                checked={showRoutes}
                onChange={() => setShowRoutes(!showRoutes)}
                className="accent-gold-500 rounded"
              />
              <Ship className="w-3 h-3 text-teal-400" />
              <span>Sea Trade Routes</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer hover:text-gold-300 transition-colors text-gray-300">
              <input
                type="checkbox"
                checked={showGraticules}
                onChange={() => setShowGraticules(!showGraticules)}
                className="accent-gold-500 rounded"
              />
              <Compass className="w-3 h-3 text-amber-400" />
              <span>Nautical Graticules</span>
            </label>

            {/* Render Quality Mode Selector */}
            <div className="pt-2 border-t border-gray-800 space-y-1.5">
              <div className="flex items-center justify-between text-[10px] font-mono text-gray-400 uppercase">
                <span className="flex items-center gap-1">
                  <Gauge className="w-3 h-3 text-emerald-400" /> Quality
                </span>
                <span className="text-emerald-400 font-bold">{effectiveTier}</span>
              </div>
              <div className="grid grid-cols-4 gap-1">
                {['auto', 'high', 'balanced', 'low'].map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => {
                      playClick();
                      setMode(m);
                    }}
                    className={`px-1.5 py-1 rounded text-[9.5px] font-mono uppercase cursor-pointer transition-colors ${
                      mode === m
                        ? 'bg-gold-500 text-void-950 font-bold'
                        : 'bg-void-900 text-gray-400 hover:text-white border border-gray-800'
                    }`}
                  >
                    {m === 'balanced' ? 'Bal' : m}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Quick 7-Continent Selector Ribbon (Bottom-Center Dock) */}
      <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 z-[25] flex items-center gap-1 sm:gap-1.5 p-1.5 rounded-full bg-void-950/92 border border-gold-500/35 backdrop-blur-md shadow-2xl pointer-events-auto max-w-[95vw] overflow-x-auto">
        <button
          onClick={() => {
            playClick();
            setSelectedContinent(null);
            setSelectedKingdom(null);
          }}
          className={`flex text-[10px] font-mono px-2.5 py-1 rounded-full uppercase tracking-wider items-center gap-1 transition-all cursor-pointer whitespace-nowrap ${
            !selectedContinent && !selectedKingdom
              ? 'bg-gold-500 text-void-950 font-bold'
              : 'text-gold-400 hover:text-white'
          }`}
          title="Reset to Full World View"
        >
          <RotateCcw className="w-2.5 h-2.5" /> All Continents
        </button>

        {CONTINENTS_WITH_AREAS.map((c) => (
          <button
            key={c.id}
            onClick={() => {
              playClick();
              handleContinentSelect(c);
            }}
            className={`px-2.5 py-1 rounded-full text-[11px] font-serif font-bold transition-all whitespace-nowrap cursor-pointer ${
              selectedContinent?.id === c.id && !selectedKingdom
                ? 'bg-gold-500 text-void-950 shadow-md scale-105'
                : 'text-gray-400 hover:text-white hover:bg-void-900'
            }`}
          >
            {c.name}
          </button>
        ))}
      </div>

      {/* Selected Kingdom or Continent Inspector Modal (Top-Left Dossier) */}
      {(selectedKingdom || selectedContinent) && (
        <div className="absolute top-[84px] left-4 md:left-6 z-30 max-w-[calc(100vw-2rem)] sm:max-w-sm w-full max-h-[calc(100vh-11rem)] overflow-y-auto bg-void-950/95 border border-gold-500/40 rounded-2xl p-4 sm:p-5 backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,0.9)] pointer-events-auto transition-all">
          {selectedKingdom ? (
            <div>
              <div className="flex items-start justify-between gap-2 mb-2">
                <div>
                  <span
                    className="text-[9.5px] uppercase font-mono font-bold px-2 py-0.5 rounded border tracking-wider"
                    style={{
                      backgroundColor: `${selectedContinent?.accentGlow || '#F59E0B'}20`,
                      color: selectedContinent?.accentGlow || '#F59E0B',
                      borderColor: `${selectedContinent?.accentGlow || '#F59E0B'}50`,
                    }}
                  >
                    {selectedContinent?.name || 'Sovereign Realm'} • Kingdom Dossier
                  </span>
                  <h3 className="font-serif font-black text-xl text-white mt-1.5 leading-snug">
                    {selectedKingdom.name}
                  </h3>
                  <p className="text-xs font-serif italic text-gold-300 flex items-center gap-1.5 mt-0.5">
                    <MapPin className="w-3 h-3 text-gold-400" />
                    <span>{selectedKingdom.capital}</span>
                  </p>
                </div>
                <button
                  type="button"
                  aria-label="Close Kingdom Dossier"
                  onClick={() => setSelectedKingdom(null)}
                  className="text-gray-400 hover:text-white p-1.5 rounded-lg hover:bg-void-900 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-xs text-gray-300 mb-3 leading-relaxed font-sans">
                {selectedKingdom.description}
              </p>

              {(() => {
                const roster = getKingdomLegendaryRoster(selectedKingdom.id);
                const ruler = roster?.monarch || getLeaderById(selectedKingdom.rulerLeaderId);
                const rulerPower = ruler ? getPowerClassification(ruler.powerLevel) : null;
                const rulerStatus = ruler ? getExistenceStatusMeta(ruler.existenceStatus || 'Alive') : null;
                const establishedSlot = roster?.slots.find((s) => s.isEstablished) || null;
                return ruler ? (
                  <div className="p-2.5 rounded-xl bg-void-900 border border-gold-500/30 mb-3 space-y-1.5 text-[11px] font-mono">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[9.5px] uppercase text-gold-400 font-bold">Sovereign Ruler</span>
                      {rulerStatus && (
                        <span className={`text-[9px] px-1.5 py-0.5 rounded-full border font-bold ${rulerStatus.badgeClass}`}>
                          {rulerStatus.label}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-serif font-bold text-white truncate">{ruler.name}</span>
                      <span className="font-black text-gold-400 shrink-0">Lv {ruler.powerLevel}</span>
                    </div>
                    {rulerPower && (
                      <div className="flex items-center justify-between text-[10px]">
                        <span style={{ color: rulerPower.badgeColor }}>{rulerPower.classification}</span>
                        {roster && (
                          <span className={roster.establishedCount > 0 ? 'text-purple-300' : 'text-amber-300/80'}>
                            {roster.establishedCount}/7 Legends
                          </span>
                        )}
                      </div>
                    )}
                    {establishedSlot && (
                      <div className="pt-1 border-t border-gray-800/80 text-[10px] text-purple-300">
                        Guardian (#{establishedSlot.rank}): {establishedSlot.entity.name} • Lv {establishedSlot.actualLevel} ({establishedSlot.existenceStatus})
                      </div>
                    )}
                  </div>
                ) : null;
              })()}

              <div className="grid grid-cols-2 gap-2 text-[11px] font-mono mb-3">
                <div className="p-2 rounded-lg bg-void-900 border border-gray-800">
                  <span className="text-gray-400 block text-[9px] uppercase">Military Strength</span>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-gold-400 font-bold text-sm">
                      {selectedKingdom.militaryStrength}
                    </span>
                    <div className="w-full h-1.5 bg-void-800 rounded-full overflow-hidden border border-gray-700">
                      <div
                        className="h-full bg-gradient-to-r from-gold-500 to-amber-500 rounded-full"
                        style={{ width: `${selectedKingdom.militaryStrength}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="p-2 rounded-lg bg-void-900 border border-gray-800">
                  <span className="text-gray-400 block text-[9px] uppercase">Population</span>
                  <span className="text-emerald-400 font-bold text-sm flex items-center gap-1 mt-0.5">
                    <Users className="w-3 h-3" /> {selectedKingdom.population}
                  </span>
                </div>

                <div className="p-2 rounded-lg bg-void-900 border border-gray-800 col-span-2">
                  <span className="text-gray-400 block text-[9px] uppercase">Royal Sigil & Crest</span>
                  <span className="text-gray-200 font-serif font-bold text-xs flex items-center gap-1.5 mt-0.5">
                    <Shield className="w-3 h-3 text-gold-400 shrink-0" />
                    {selectedKingdom.sigil}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSelectedKingdom(null)}
                  className="flex-1 py-2 rounded-xl bg-void-900 hover:bg-void-800 border border-gray-700 text-gray-200 font-serif font-bold text-xs uppercase tracking-wider text-center transition-colors"
                >
                  Continent Lore
                </button>
                <Link
                  to={`/kingdoms/${selectedKingdom.id}`}
                  className="flex-1 py-2 rounded-xl bg-gradient-to-r from-gold-500 to-amber-600 text-void-950 font-serif font-bold text-xs uppercase tracking-wider text-center shadow-md hover:scale-[1.02] transition-transform"
                >
                  Kingdom Dossier
                </Link>
              </div>
            </div>
          ) : (
            <div>
              <div className="flex items-start justify-between gap-2 mb-2">
                <div>
                  <span
                    className="text-[9.5px] uppercase font-mono font-bold px-2 py-0.5 rounded border tracking-wider"
                    style={{
                      backgroundColor: `${selectedContinent.accentGlow}20`,
                      color: selectedContinent.accentGlow,
                      borderColor: `${selectedContinent.accentGlow}50`,
                    }}
                  >
                    Continent Codex
                  </span>
                  <h3 className="font-serif font-black text-2xl text-white mt-1">
                    {selectedContinent.name}
                  </h3>
                  <p className="text-xs font-serif italic text-gold-300">
                    {selectedContinent.title}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedContinent(null)}
                  className="text-gray-400 hover:text-white p-1 rounded-lg hover:bg-void-900 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-xs text-gray-300 mb-3 leading-relaxed font-sans line-clamp-3">
                {selectedContinent.description}
              </p>

              <div className="grid grid-cols-2 gap-2 text-[11px] font-mono mb-3">
                <div className="p-2 rounded-lg bg-void-900 border border-gray-800">
                  <span className="text-gray-400 block text-[9px] uppercase">Calculated Area</span>
                  <span className="text-emerald-400 font-bold">
                    {selectedContinent.formattedArea}
                  </span>
                </div>
                <div className="p-2 rounded-lg bg-void-900 border border-gray-800">
                  <span className="text-gray-400 block text-[9px] uppercase">Sovereign Realms</span>
                  <span className="text-gold-400 font-bold">
                    {selectedContinent.kingdomsCount} Kingdoms
                  </span>
                </div>
              </div>

              <div className="mb-3 border-t border-gray-800 pt-2.5">
                <span className="text-[9.5px] font-mono uppercase text-gray-400 block mb-1.5 font-bold tracking-wider">
                  Kingdoms of {selectedContinent.name} ({selectedContinent.kingdoms?.length || 0}):
                </span>
                <div className="max-h-36 overflow-y-auto space-y-1 pr-1">
                  {selectedContinent.kingdoms?.map((k) => (
                    <button
                      key={k.id}
                      onClick={() => handleKingdomSelect(k, selectedContinent)}
                      className="w-full text-left px-2.5 py-1.5 rounded-lg bg-void-900/80 hover:bg-gold-500/15 border border-gray-800 hover:border-gold-500/40 transition-colors flex items-center justify-between text-xs group cursor-pointer"
                    >
                      <span className="font-serif font-medium text-gray-200 group-hover:text-gold-300 truncate max-w-[200px]">
                        {k.name}
                      </span>
                      <span className="font-mono text-[9px] text-gold-400 font-bold shrink-0 ml-1.5">
                        ⚔ {k.militaryStrength}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <Link
                to="/world"
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-gradient-to-r from-gold-500 to-amber-600 text-void-950 font-serif font-bold text-xs uppercase tracking-wider shadow-md hover:scale-[1.02] transition-transform"
              >
                <span>Explore in World Codex</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
