import React, { useRef, useState, useMemo, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Html } from '@react-three/drei';
import * as THREE from 'three';
import { RUNES_DATA } from '../../data/runes.js';
import { useLoreContext } from '../../context/LoreContext.jsx';
import { useAudioContext } from '../../context/AudioContext.jsx';
import { usePerformance } from '../../context/PerformanceContext.jsx';
import { useCanvasVisibility } from '../../hooks/useCanvasVisibility.js';
import { RotateCcw, Play, Pause, Compass } from 'lucide-react';

// Canonical placement around the XZ horizontal reactor deck
// Arranged symmetrically every 60deg so none overlap labels or camera sightlines
const SANCTUM_LAYOUT = [
  { id: 'ignis-prime', angle: -Math.PI / 2 },       // Back-center (-Z)
  { id: 'umbra-abyss', angle: -Math.PI / 6 },       // Back-right
  { id: 'lux-celestia', angle: Math.PI / 6 },       // Front-right
  { id: 'terra-monolith', angle: Math.PI / 2 },     // Front-center (+Z)
  { id: 'zephyr-tempest', angle: (5 * Math.PI) / 6 }, // Front-left
  { id: 'cryo-frostfang', angle: (-5 * Math.PI) / 6 }, // Back-left
];

// Map primary synergy targets for conduit resonance highlighting
const SYNERGY_PAIR_BY_ID = {
  'ignis-prime': 'zephyr-tempest',
  'cryo-frostfang': 'terra-monolith',
  'zephyr-tempest': 'lux-celestia',
  'terra-monolith': 'cryo-frostfang',
  'lux-celestia': 'zephyr-tempest',
  'umbra-abyss': 'ignis-prime',
};

// ============================================================================
// 1. SHARED DAIS PEDESTAL FOR ALL 6 SANCTUMS (Upright on XZ Deck)
// ============================================================================
function SanctumDais({ color, isSelected, isHovered, sides = 8 }) {
  const glow = isSelected ? 1.45 : isHovered ? 1.0 : 0.45;
  return (
    <group position={[0, -0.34, 0]}>
      {/* Obsidian outer plinth */}
      <mesh receiveShadow castShadow>
        <cylinderGeometry args={[0.48, 0.56, 0.14, sides]} />
        <meshStandardMaterial color="#0A0D16" roughness={0.55} metalness={0.75} />
      </mesh>
      {/* Brushed brass upper bevel */}
      <mesh position={[0, 0.085, 0]} receiveShadow>
        <cylinderGeometry args={[0.38, 0.46, 0.05, sides]} />
        <meshStandardMaterial color="#926018" roughness={0.35} metalness={0.85} />
      </mesh>
      {/* Recessed glowing rune halo */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.115, 0]}>
        <ringGeometry args={[0.25, 0.36, sides]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={glow}
          roughness={0.2}
          metalness={0.4}
          transparent
          opacity={isSelected ? 0.95 : 0.65}
        />
      </mesh>
      {/* Outer containment socket rim */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]}>
        <ringGeometry args={[0.56, 0.62, sides]} />
        <meshBasicMaterial color={color} transparent opacity={isSelected ? 0.8 : 0.25} />
      </mesh>
    </group>
  );
}

// ============================================================================
// 2. SIX DISTINCT 3D ELEMENTAL SANCTUM SCULPTURES
// ============================================================================

// A. IGNIS-VULKAN — Volcanic Basalt Forge, Magma Cauldron, Flame Crown & Embers
function IgnisSanctum({ isSelected, isHovered, isLow }) {
  const crystalRef = useRef(null);
  const flameCrownRef = useRef(null);
  const plasmaRingRef = useRef(null);
  const emberRef = useRef(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (crystalRef.current) {
      crystalRef.current.rotation.y += delta * 1.4;
      const pulse = 1 + Math.sin(t * 5.2) * 0.07;
      crystalRef.current.scale.set(0.85 * pulse, 1.32 * pulse, 0.85 * pulse);
    }
    if (flameCrownRef.current) {
      flameCrownRef.current.rotation.y -= delta * 0.9;
      flameCrownRef.current.position.y = 0.02 + Math.sin(t * 6) * 0.025;
    }
    if (plasmaRingRef.current) {
      plasmaRingRef.current.rotation.z -= delta * 1.6;
      plasmaRingRef.current.rotation.x = 0.65 + Math.sin(t * 2) * 0.2;
    }
    if (emberRef.current && !isLow) {
      emberRef.current.rotation.y += delta * 2.1;
    }
  });

  const intensity = isSelected ? 1.85 : isHovered ? 1.35 : 0.9;

  return (
    <group>
      <SanctumDais color="#EF4444" isSelected={isSelected} isHovered={isHovered} sides={8} />

      {/* Molten pool surface */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.22, 0]}>
        <circleGeometry args={[0.27, 16]} />
        <meshStandardMaterial
          color="#F97316"
          emissive="#EA580C"
          emissiveIntensity={intensity}
          roughness={0.2}
        />
      </mesh>

      {/* Blazing Crimson Ruby Crystal + Incandescent Heart */}
      <group position={[0, 0.14, 0]}>
        <mesh ref={crystalRef} castShadow>
          <octahedronGeometry args={[0.21, 0]} />
          <meshStandardMaterial
            color="#EF4444"
            emissive="#DC2626"
            emissiveIntensity={intensity}
            roughness={0.14}
            metalness={0.75}
            transparent
            opacity={0.92}
          />
        </mesh>
        <mesh>
          <dodecahedronGeometry args={[0.095, 0]} />
          <meshStandardMaterial
            color="#FFFBEB"
            emissive="#FDE047"
            emissiveIntensity={isSelected ? 2.2 : 1.3}
          />
        </mesh>
      </group>

      {/* Sculpted Ring of 4 Ascending Flame Blades */}
      <group ref={flameCrownRef} position={[0, 0.02, 0]}>
        {[0, 1, 2, 3].map((i) => {
          const a = (i * Math.PI) / 2;
          return (
            <group key={i} rotation={[0, a, 0]}>
              <mesh position={[0.21, 0.12, 0]} rotation={[0, 0, -0.28]}>
                <coneGeometry args={[0.055, 0.34, 4]} />
                <meshStandardMaterial
                  color="#FB923C"
                  emissive="#EA580C"
                  emissiveIntensity={intensity * 0.9}
                  roughness={0.25}
                />
              </mesh>
            </group>
          );
        })}
      </group>

      {/* Tilted Solar-Flare Ring */}
      <mesh ref={plasmaRingRef} position={[0, 0.15, 0]}>
        <torusGeometry args={[0.35, 0.015, 8, isLow ? 20 : 32]} />
        <meshBasicMaterial color="#FDE047" transparent opacity={isSelected ? 0.9 : 0.55} />
      </mesh>

      {!isLow && (
        <group ref={emberRef} position={[0, 0.22, 0]}>
          <mesh position={[0.32, 0.08, 0]}>
            <sphereGeometry args={[0.032, 8, 8]} />
            <meshBasicMaterial color="#FEF08A" />
          </mesh>
          <mesh position={[-0.28, -0.05, 0.14]}>
            <sphereGeometry args={[0.026, 8, 8]} />
            <meshBasicMaterial color="#FB923C" />
          </mesh>
        </group>
      )}
    </group>
  );
}

// B. CRYO-GLACIUS — Hexagonal Glacial Prism & Crystalline Snowflake Crown
function CryoSanctum({ isSelected, isHovered, isLow }) {
  const crownRef = useRef(null);
  const coreRef = useRef(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (crownRef.current) {
      crownRef.current.rotation.y += delta * 0.55;
      crownRef.current.rotation.z = Math.sin(t * 1.4) * 0.08;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y -= delta * 0.75;
      coreRef.current.position.y = 0.15 + Math.sin(t * 2.1) * 0.035;
    }
  });

  const intensity = isSelected ? 1.55 : isHovered ? 1.1 : 0.7;

  return (
    <group>
      <SanctumDais color="#38BDF8" isSelected={isSelected} isHovered={isHovered} sides={6} />

      {/* Central Translucent Ice Prism */}
      <mesh ref={coreRef} position={[0, 0.15, 0]} scale={[0.9, 1.35, 0.9]} castShadow>
        <octahedronGeometry args={[0.23, 0]} />
        <meshStandardMaterial
          color="#BAE6FD"
          emissive="#38BDF8"
          emissiveIntensity={intensity}
          roughness={0.08}
          metalness={0.35}
          transparent
          opacity={0.88}
        />
      </mesh>

      {/* 6 Radial Icicle Spires Forming 3D Snowflake Crown */}
      <group ref={crownRef} position={[0, 0.08, 0]}>
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const a = (i * Math.PI) / 3;
          return (
            <group key={i} rotation={[0, a, 0]}>
              <mesh position={[0.24, 0.08, 0]} rotation={[0, 0, -Math.PI / 4]}>
                <cylinderGeometry args={[0.012, 0.042, 0.34, 4]} />
                <meshStandardMaterial
                  color="#E0F2FE"
                  emissive="#0284C7"
                  emissiveIntensity={intensity * 0.85}
                  roughness={0.1}
                  metalness={0.45}
                  transparent
                  opacity={0.86}
                />
              </mesh>
            </group>
          );
        })}
      </group>

      {!isLow && (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]}>
          <torusGeometry args={[0.38, 0.012, 8, 24]} />
          <meshBasicMaterial color="#7DD3FC" transparent opacity={isSelected ? 0.85 : 0.4} />
        </mesh>
      )}
    </group>
  );
}

// C. ZEPHYR-AERO — Triple Gyroscopic Wind Aerofoils & Anti-Gravity Core
function ZephyrSanctum({ isSelected, isHovered, isLow }) {
  const g1 = useRef(null);
  const g2 = useRef(null);
  const g3 = useRef(null);
  const gem = useRef(null);

  useFrame((_, delta) => {
    if (g1.current) g1.current.rotation.x += delta * 1.9;
    if (g2.current) g2.current.rotation.y += delta * 2.3;
    if (g3.current) g3.current.rotation.z += delta * 1.5;
    if (gem.current) {
      gem.current.rotation.y -= delta * 3.0;
      gem.current.rotation.x += delta * 1.1;
    }
  });

  const intensity = isSelected ? 1.75 : isHovered ? 1.25 : 0.85;
  const segs = isLow ? 20 : 32;

  return (
    <group>
      <SanctumDais color="#00FF9D" isSelected={isSelected} isHovered={isHovered} sides={12} />

      <mesh ref={gem} position={[0, 0.16, 0]} castShadow>
        <octahedronGeometry args={[0.16, 0]} />
        <meshStandardMaterial
          color="#00FF9D"
          emissive="#10B981"
          emissiveIntensity={intensity}
          roughness={0.18}
          metalness={0.85}
        />
      </mesh>

      <group position={[0, 0.16, 0]}>
        <mesh ref={g1}>
          <torusGeometry args={[0.34, 0.017, 8, segs]} />
          <meshStandardMaterial color="#34D399" emissive="#059669" emissiveIntensity={0.65} metalness={0.85} roughness={0.25} />
        </mesh>
        <mesh ref={g2} rotation={[Math.PI / 3, 0, 0]}>
          <torusGeometry args={[0.27, 0.015, 8, segs]} />
          <meshStandardMaterial color="#6EE7B7" emissive="#10B981" emissiveIntensity={0.65} metalness={0.85} roughness={0.25} />
        </mesh>
        {!isLow && (
          <mesh ref={g3} rotation={[0, Math.PI / 3, 0]}>
            <torusGeometry args={[0.21, 0.013, 8, segs]} />
            <meshStandardMaterial color="#A7F3D0" emissive="#34D399" emissiveIntensity={0.75} metalness={0.85} roughness={0.25} />
          </mesh>
        )}
      </group>
    </group>
  );
}

// D. TERRA-GEO — Chiseled Tectonic Monoliths & Hovering Amber Geode
function TerraSanctum({ isSelected, isHovered }) {
  const monolithsRef = useRef(null);
  const geodeRef = useRef(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (monolithsRef.current) {
      monolithsRef.current.rotation.y += delta * 0.35;
    }
    if (geodeRef.current) {
      geodeRef.current.rotation.y -= delta * 0.55;
      geodeRef.current.position.y = 0.16 + Math.sin(t * 1.6) * 0.03;
    }
  });

  const intensity = isSelected ? 1.55 : isHovered ? 1.15 : 0.75;

  return (
    <group>
      <SanctumDais color="#F59E0B" isSelected={isSelected} isHovered={isHovered} sides={4} />

      <mesh ref={geodeRef} position={[0, 0.16, 0]} castShadow>
        <dodecahedronGeometry args={[0.19, 0]} />
        <meshStandardMaterial
          color="#F59E0B"
          emissive="#D97706"
          emissiveIntensity={intensity}
          roughness={0.3}
          metalness={0.75}
        />
      </mesh>

      <group ref={monolithsRef} position={[0, 0.05, 0]}>
        {[
          [-0.24, 0.02, -0.24, 0.38],
          [0.24, 0.06, -0.24, 0.45],
          [0.24, 0.0, 0.24, 0.34],
          [-0.24, 0.04, 0.24, 0.41],
        ].map(([px, py, pz, ph], idx) => (
          <mesh key={idx} position={[px, py, pz]} castShadow>
            <boxGeometry args={[0.075, ph, 0.075]} />
            <meshStandardMaterial
              color="#3F2D19"
              emissive="#B45309"
              emissiveIntensity={isSelected ? 0.35 : 0.1}
              roughness={0.75}
              metalness={0.45}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

// E. LUX-SOL — Astral Stellated Sun Core, Wireframe Cage & Orbital Corona
function LuxSanctum({ isSelected, isHovered, isLow }) {
  const sunRef = useRef(null);
  const coronaRef = useRef(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (sunRef.current) {
      sunRef.current.rotation.y += delta * 0.85;
      sunRef.current.rotation.x += delta * 0.45;
      const s = 1 + Math.sin(t * 3.1) * 0.07;
      sunRef.current.scale.set(s, s, s);
    }
    if (coronaRef.current) {
      coronaRef.current.rotation.z -= delta * 1.1;
      coronaRef.current.rotation.y += delta * 0.6;
    }
  });

  const intensity = isSelected ? 1.9 : isHovered ? 1.35 : 0.95;

  return (
    <group>
      <SanctumDais color="#FCD34D" isSelected={isSelected} isHovered={isHovered} sides={12} />

      <group ref={sunRef} position={[0, 0.16, 0]}>
        <mesh castShadow>
          <icosahedronGeometry args={[0.17, 0]} />
          <meshStandardMaterial
            color="#FFFBEB"
            emissive="#FCD34D"
            emissiveIntensity={intensity}
            roughness={0.08}
            metalness={0.9}
          />
        </mesh>
        <mesh>
          <octahedronGeometry args={[0.24, 0]} />
          <meshStandardMaterial
            color="#FDE047"
            emissive="#F59E0B"
            emissiveIntensity={0.85}
            wireframe
          />
        </mesh>
      </group>

      <mesh ref={coronaRef} position={[0, 0.16, 0]} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[0.34, 0.015, 8, isLow ? 20 : 32]} />
        <meshBasicMaterial color="#FEF08A" transparent opacity={isSelected ? 0.92 : 0.55} />
      </mesh>
    </group>
  );
}

// F. UMBRA-VOID — Pitch-Black Singularity, Tilted Violet Accretion Disk & Shards
function UmbraSanctum({ isSelected, isHovered, isLow }) {
  const diskRef = useRef(null);
  const coreRef = useRef(null);
  const shardsRef = useRef(null);

  useFrame((_, delta) => {
    if (diskRef.current) diskRef.current.rotation.z += delta * 2.4;
    if (coreRef.current) coreRef.current.rotation.y -= delta * 0.5;
    if (shardsRef.current) shardsRef.current.rotation.y += delta * 1.25;
  });

  const intensity = isSelected ? 1.7 : isHovered ? 1.25 : 0.85;

  return (
    <group>
      <SanctumDais color="#C084FC" isSelected={isSelected} isHovered={isHovered} sides={8} />

      {/* Event-horizon void singularity */}
      <mesh ref={coreRef} position={[0, 0.16, 0]} castShadow>
        <dodecahedronGeometry args={[0.17, 0]} />
        <meshStandardMaterial
          color="#05020A"
          roughness={0.06}
          metalness={0.95}
          emissive="#7E22CE"
          emissiveIntensity={isSelected ? 0.7 : 0.3}
        />
      </mesh>

      {/* Violet accretion disk */}
      <mesh ref={diskRef} position={[0, 0.16, 0]} rotation={[Math.PI / 2.6, Math.PI / 7, 0]}>
        <ringGeometry args={[0.21, 0.34, isLow ? 20 : 32]} />
        <meshStandardMaterial
          color="#C084FC"
          emissive="#9333EA"
          emissiveIntensity={intensity}
          transparent
          opacity={0.85}
          side={THREE.DoubleSide}
        />
      </mesh>

      {!isLow && (
        <group ref={shardsRef} position={[0, 0.16, 0]}>
          <mesh position={[0.32, 0.06, 0]}>
            <octahedronGeometry args={[0.06, 0]} />
            <meshStandardMaterial color="#A855F7" emissive="#6B21A8" emissiveIntensity={0.85} metalness={0.9} roughness={0.2} />
          </mesh>
          <mesh position={[-0.32, -0.05, 0.04]}>
            <octahedronGeometry args={[0.06, 0]} />
            <meshStandardMaterial color="#A855F7" emissive="#6B21A8" emissiveIntensity={0.85} metalness={0.9} roughness={0.2} />
          </mesh>
        </group>
      )}
    </group>
  );
}

// ============================================================================
// 3. CENTRAL IMPERIAL REACTOR CORE (Gyroscopic Rings, Pylons & Energy Spire)
// ============================================================================
function PrimordialCore({ selectedRune, isLow }) {
  const crystalCoreRef = useRef(null);
  const gyro1Ref = useRef(null);
  const gyro2Ref = useRef(null);
  const gyro3Ref = useRef(null);
  const chassisRingRef = useRef(null);
  const spireRef = useRef(null);

  const activeColor = selectedRune?.color || '#00FF9D';

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (gyro1Ref.current) {
      gyro1Ref.current.rotation.x += delta * 0.55;
      gyro1Ref.current.rotation.y += delta * 0.35;
    }
    if (gyro2Ref.current) {
      gyro2Ref.current.rotation.y -= delta * 0.7;
      gyro2Ref.current.rotation.z += delta * 0.45;
    }
    if (gyro3Ref.current) {
      gyro3Ref.current.rotation.z += delta * 0.4;
      gyro3Ref.current.rotation.x -= delta * 0.5;
    }
    if (crystalCoreRef.current) {
      crystalCoreRef.current.rotation.y += delta * 0.85;
      const s = 1 + Math.sin(t * 2.8) * 0.05;
      crystalCoreRef.current.scale.set(s, s, s);
    }
    if (chassisRingRef.current) {
      chassisRingRef.current.rotation.y += delta * 0.14;
    }
    if (spireRef.current) {
      spireRef.current.material.opacity = 0.14 + Math.sin(t * 3.5) * 0.05;
    }
  });

  const ringSegs = isLow ? 32 : 56;

  return (
    <group position={[0, 0, 0]}>
      {/* Single dynamic core reactor point light */}
      <pointLight position={[0, 0.55, 0]} color={activeColor} intensity={8.5} distance={9} />

      {/* Heavy Stepped Obsidian & Brass Reactor Base on XZ plane */}
      <group position={[0, -0.45, 0]}>
        <mesh receiveShadow>
          <cylinderGeometry args={[1.42, 1.65, 0.16, 6]} />
          <meshStandardMaterial color="#090D16" roughness={0.5} metalness={0.82} />
        </mesh>
        <mesh position={[0, 0.1, 0]} receiveShadow>
          <cylinderGeometry args={[1.1, 1.32, 0.08, 12]} />
          <meshStandardMaterial color="#9A6719" roughness={0.32} metalness={0.88} />
        </mesh>
        {/* Glowing Core Chamber Pool */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.145, 0]}>
          <ringGeometry args={[0.35, 1.05, 32]} />
          <meshBasicMaterial color={activeColor} transparent opacity={0.28} />
        </mesh>

        {/* 6 Vertical Containment Pylons */}
        {SANCTUM_LAYOUT.map((s) => {
          const px = Math.cos(s.angle) * 1.24;
          const pz = Math.sin(s.angle) * 1.24;
          return (
            <group key={`pylon-${s.id}`} position={[px, 0.28, pz]} rotation={[0, -s.angle, 0]}>
              <mesh castShadow>
                <boxGeometry args={[0.14, 0.48, 0.18]} />
                <meshStandardMaterial color="#1E293B" roughness={0.4} metalness={0.85} />
              </mesh>
              <mesh position={[-0.075, 0.06, 0]}>
                <boxGeometry args={[0.025, 0.34, 0.06]} />
                <meshBasicMaterial color={activeColor} />
              </mesh>
            </group>
          );
        })}
      </group>

      {/* Outer Rotating Hexagonal Brass Resonator Ring */}
      <group ref={chassisRingRef} position={[0, -0.22, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.42, 1.56, 6]} />
          <meshStandardMaterial
            color="#D97706"
            emissive="#B45309"
            emissiveIntensity={0.38}
            roughness={0.28}
            metalness={0.85}
            side={THREE.DoubleSide}
          />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
          <ringGeometry args={[1.18, 1.22, 6]} />
          <meshBasicMaterial color="#FCD34D" transparent opacity={0.75} side={THREE.DoubleSide} />
        </mesh>
      </group>

      {/* Floating Dimensional Gyroscope Rings (lifted above deck at y=0.22) */}
      <group position={[0, 0.24, 0]}>
        <mesh ref={gyro1Ref}>
          <torusGeometry args={[0.92, 0.032, 14, ringSegs]} />
          <meshStandardMaterial
            color="#334155"
            emissive={activeColor}
            emissiveIntensity={0.48}
            roughness={0.22}
            metalness={0.88}
          />
        </mesh>

        <mesh ref={gyro2Ref} rotation={[Math.PI / 3, 0, 0]}>
          <torusGeometry args={[0.73, 0.026, 14, ringSegs]} />
          <meshStandardMaterial
            color="#1E293B"
            emissive={activeColor}
            emissiveIntensity={0.6}
            roughness={0.2}
            metalness={0.9}
          />
        </mesh>

        <mesh ref={gyro3Ref} rotation={[0, Math.PI / 3, Math.PI / 4]}>
          <torusGeometry args={[0.54, 0.02, 12, ringSegs]} />
          <meshStandardMaterial
            color="#475569"
            emissive={activeColor}
            emissiveIntensity={0.75}
            roughness={0.18}
            metalness={0.92}
          />
        </mesh>

        {/* Central Faceted Primordial Energy Crystal */}
        <group ref={crystalCoreRef}>
          <mesh castShadow>
            <icosahedronGeometry args={[0.33, 0]} />
            <meshStandardMaterial
              color={activeColor}
              emissive={activeColor}
              emissiveIntensity={1.05}
              roughness={0.1}
              metalness={0.82}
              transparent
              opacity={0.84}
            />
          </mesh>
          <mesh>
            <octahedronGeometry args={[0.18, 0]} />
            <meshStandardMaterial
              color="#FFFBEB"
              emissive="#FFFFFF"
              emissiveIntensity={1.7}
              roughness={0.05}
              metalness={0.95}
            />
          </mesh>
        </group>

        {/* Vertical Controlled Reactor Energy Column */}
        {!isLow && (
          <mesh ref={spireRef} position={[0, 0.1, 0]}>
            <cylinderGeometry args={[0.04, 0.24, 1.9, 16, 1, true]} />
            <meshBasicMaterial
              color={activeColor}
              transparent
              opacity={0.16}
              side={THREE.DoubleSide}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        )}
      </group>
    </group>
  );
}

// ============================================================================
// 4. OUTER CELESTIAL REACTOR RING CHASSIS (XZ Horizontal Deck)
// ============================================================================
function CelestialRings({ selectedRune, radius, isLow }) {
  const outerRingRef = useRef(null);
  const middleRingRef = useRef(null);
  const energyArcRef = useRef(null);

  const activeColor = selectedRune?.color || '#00FF9D';

  useFrame((_, delta) => {
    if (outerRingRef.current) outerRingRef.current.rotation.y -= delta * 0.06;
    if (middleRingRef.current) middleRingRef.current.rotation.y += delta * 0.09;
    if (energyArcRef.current) energyArcRef.current.rotation.y += delta * 0.9;
  });

  return (
    <group position={[0, -0.35, 0]}>
      {/* Main Heavy Beveled Containment Conduit Torus */}
      <mesh rotation={[Math.PI / 2, 0, 0]} receiveShadow>
        <torusGeometry args={[radius, 0.07, 14, isLow ? 48 : 88]} />
        <meshStandardMaterial
          color="#0F172A"
          emissive="#1E293B"
          emissiveIntensity={0.25}
          roughness={0.28}
          metalness={0.88}
        />
      </mesh>

      {/* Outer Gilded Calibration Ring + 24 Raised Markers */}
      <group ref={outerRingRef}>
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[radius + 0.34, radius + 0.4, isLow ? 48 : 84]} />
          <meshStandardMaterial
            color="#D97706"
            emissive="#F59E0B"
            emissiveIntensity={0.45}
            roughness={0.3}
            metalness={0.8}
            side={THREE.DoubleSide}
          />
        </mesh>
        {Array.from({ length: isLow ? 12 : 24 }).map((_, i, arr) => {
          const a = (i / arr.length) * Math.PI * 2;
          const rx = Math.cos(a) * (radius + 0.37);
          const rz = Math.sin(a) * (radius + 0.37);
          return (
            <mesh key={i} position={[rx, 0.025, rz]} rotation={[0, -a, 0]}>
              <boxGeometry args={[0.1, 0.025, 0.022]} />
              <meshBasicMaterial color="#FCD34D" />
            </mesh>
          );
        })}
      </group>

      {/* Inner Emerald Resonator Track with Crystal Nodes */}
      <group ref={middleRingRef}>
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[radius - 0.4, radius - 0.34, isLow ? 40 : 64]} />
          <meshStandardMaterial
            color="#047857"
            emissive="#10B981"
            emissiveIntensity={0.38}
            roughness={0.35}
            metalness={0.75}
            side={THREE.DoubleSide}
          />
        </mesh>
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i / 12) * Math.PI * 2;
          const rx = Math.cos(a) * (radius - 0.37);
          const rz = Math.sin(a) * (radius - 0.37);
          return (
            <mesh key={i} position={[rx, 0.03, rz]}>
              <octahedronGeometry args={[0.036, 0]} />
              <meshBasicMaterial color="#34D399" />
            </mesh>
          );
        })}
      </group>

      {/* Inner Elemental Tuning Halo */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 0]}>
        <ringGeometry args={[1.92, 1.96, isLow ? 32 : 56]} />
        <meshBasicMaterial color={activeColor} transparent opacity={0.48} side={THREE.DoubleSide} />
      </mesh>

      {/* Sweeping Active Reactor Energy Arc */}
      <group ref={energyArcRef}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, 0]}>
          <ringGeometry args={[radius - 0.04, radius + 0.04, 48, 1, 0, Math.PI / 2.6]} />
          <meshBasicMaterial color={activeColor} transparent opacity={0.92} side={THREE.DoubleSide} />
        </mesh>
      </group>
    </group>
  );
}

// ============================================================================
// 5. 3D CURVED LEYLINE CONDUIT TUBES & FLOWING ENERGY PACKETS
// ============================================================================
function LeylineConduits({ sanctums, selectedRune, isLow }) {
  const pulseGroupRef = useRef(null);
  const synergyId = selectedRune ? SYNERGY_PAIR_BY_ID[selectedRune.id] : null;

  const { curves, tubeGeoms } = useMemo(() => {
    const cList = sanctums.map((s) => {
      const start = new THREE.Vector3(Math.cos(s.angle) * 1.15, -0.25, Math.sin(s.angle) * 1.15);
      const mid = new THREE.Vector3(Math.cos(s.angle) * 2.05, -0.02, Math.sin(s.angle) * 2.05);
      const end = new THREE.Vector3(s.x, -0.26, s.z);
      return new THREE.QuadraticBezierCurve3(start, mid, end);
    });
    const geoms = cList.map((curve) => new THREE.TubeGeometry(curve, isLow ? 10 : 18, 0.024, 6, false));
    return { curves: cList, tubeGeoms: geoms };
  }, [sanctums, isLow]);

  useEffect(() => () => tubeGeoms.forEach((g) => g.dispose()), [tubeGeoms]);

  const tmpPos = useMemo(() => new THREE.Vector3(), []);

  useFrame((state) => {
    if (!pulseGroupRef.current) return;
    pulseGroupRef.current.children.forEach((child, idx) => {
      const s = sanctums[idx];
      const isSelected = selectedRune?.id === s.rune.id;
      const speed = isSelected ? 1.55 : 0.9;
      const progress = (state.clock.elapsedTime * speed + idx * 0.22) % 1;
      curves[idx].getPointAt(progress, tmpPos);
      child.position.copy(tmpPos);
      const scale = isSelected ? 1.3 + Math.sin(progress * Math.PI) * 0.65 : 0.8 + Math.sin(progress * Math.PI) * 0.35;
      child.scale.setScalar(scale);
    });
  });

  return (
    <group>
      {sanctums.map((s, idx) => {
        const isSelected = selectedRune?.id === s.rune.id;
        const isSynergy = synergyId === s.rune.id;
        return (
          <mesh key={s.rune.id} geometry={tubeGeoms[idx]}>
            <meshStandardMaterial
              color={s.rune.color}
              emissive={s.rune.color}
              emissiveIntensity={isSelected ? 1.65 : isSynergy ? 1.0 : 0.35}
              transparent
              opacity={isSelected ? 0.96 : isSynergy ? 0.72 : 0.32}
              roughness={0.25}
              metalness={0.6}
            />
          </mesh>
        );
      })}

      {/* Traveling Mana Packets Gliding Along 3D Curves */}
      <group ref={pulseGroupRef}>
        {sanctums.map((s) => {
          const isSelected = selectedRune?.id === s.rune.id;
          return (
            <mesh key={`packet-${s.rune.id}`}>
              <sphereGeometry args={[0.055, 8, 8]} />
              <meshBasicMaterial
                color={isSelected ? '#FFFFFF' : s.rune.color}
                transparent
                opacity={isSelected ? 1 : 0.72}
              />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

// ============================================================================
// 6. AMBIENT ARCANE PARTICLES (Controlled Spiral Rising Around Reactor)
// ============================================================================
function ArcaneDust({ factor = 1 }) {
  const pointsRef = useRef(null);

  const { positions, colors } = useMemo(() => {
    const count = Math.max(18, Math.round(96 * factor));
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [
      new THREE.Color('#38BDF8'),
      new THREE.Color('#00FF9D'),
      new THREE.Color('#FCD34D'),
      new THREE.Color('#C084FC'),
      new THREE.Color('#EF4444'),
    ];

    for (let i = 0; i < count; i++) {
      const radius = 0.65 + Math.random() * 3.8;
      const angle = Math.random() * Math.PI * 2;
      pos[i * 3] = Math.cos(angle) * radius;
      pos[i * 3 + 1] = -0.35 + Math.random() * 1.9;
      pos[i * 3 + 2] = Math.sin(angle) * radius;

      const c = palette[Math.floor(Math.random() * palette.length)];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }

    return { positions: pos, colors: col };
  }, [factor]);

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.045;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={colors.length / 3}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.055}
        vertexColors
        transparent
        opacity={0.62}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

// ============================================================================
// 7. MAIN 3D ELEMENTAL REACTOR ASSEMBLY
// ============================================================================
function RuneMatrixWheel({ particleFactor = 1, isLow = false }) {
  const { selectedRune, setSelectedRune } = useLoreContext();
  const { playHover, playClick } = useAudioContext();
  const [hoveredId, setHoveredId] = useState(null);

  useEffect(() => {
    return () => {
      if (typeof document !== 'undefined') {
        document.body.style.cursor = 'auto';
      }
    };
  }, []);

  const RADIUS = 3.05;
  const sanctums = useMemo(() => {
    return SANCTUM_LAYOUT.map((cfg) => {
      const rune = RUNES_DATA.find((r) => r.id === cfg.id) || RUNES_DATA[0];
      return {
        ...cfg,
        rune,
        x: Math.cos(cfg.angle) * RADIUS,
        z: Math.sin(cfg.angle) * RADIUS,
      };
    });
  }, [RADIUS]);

  return (
    <group position={[0, 0.05, 0]}>
      {/* Outer Celestial Containment Track */}
      <CelestialRings selectedRune={selectedRune} radius={RADIUS} isLow={isLow} />

      {/* 3D Curved Energy Conduits & Flowing Mana Packets */}
      <LeylineConduits sanctums={sanctums} selectedRune={selectedRune} isLow={isLow} />

      {/* Central Imperial Primordial Reactor Core */}
      <PrimordialCore selectedRune={selectedRune} isLow={isLow} />

      {/* Ambient Elemental Particles */}
      <ArcaneDust factor={particleFactor} />

      {/* Six Upright Elemental Sanctums */}
      {sanctums.map((s) => {
        const isSelected = selectedRune?.id === s.rune.id;
        const isHovered = hoveredId === s.rune.id;

        return (
          <group
            key={s.rune.id}
            position={[s.x, 0, s.z]}
            onPointerOver={(e) => {
              e.stopPropagation();
              setHoveredId(s.rune.id);
              document.body.style.cursor = 'pointer';
              playHover();
            }}
            onPointerOut={() => {
              setHoveredId(null);
              document.body.style.cursor = 'auto';
            }}
            onClick={(e) => {
              e.stopPropagation();
              playClick();
              setSelectedRune(s.rune);
            }}
          >
            {s.rune.id === 'ignis-prime' && <IgnisSanctum isSelected={isSelected} isHovered={isHovered} isLow={isLow} />}
            {s.rune.id === 'cryo-frostfang' && <CryoSanctum isSelected={isSelected} isHovered={isHovered} isLow={isLow} />}
            {s.rune.id === 'zephyr-tempest' && <ZephyrSanctum isSelected={isSelected} isHovered={isHovered} isLow={isLow} />}
            {s.rune.id === 'terra-monolith' && <TerraSanctum isSelected={isSelected} isHovered={isHovered} />}
            {s.rune.id === 'lux-celestia' && <LuxSanctum isSelected={isSelected} isHovered={isHovered} isLow={isLow} />}
            {s.rune.id === 'umbra-abyss' && <UmbraSanctum isSelected={isSelected} isHovered={isHovered} isLow={isLow} />}

            {/* Non-Obstructing Label Badge Positioned Cleanly Below the Dais Rim */}
            <Html
              position={[Math.cos(s.angle) * 0.42, -0.58, Math.sin(s.angle) * 0.42]}
              center
              style={{ pointerEvents: 'auto', userSelect: 'none' }}
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  playClick();
                  setSelectedRune(s.rune);
                }}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full font-serif font-bold text-[10.5px] tracking-wider uppercase border transition-all duration-200 cursor-pointer whitespace-nowrap shadow-xl ${
                  isSelected
                    ? 'bg-void-950 text-white scale-105'
                    : isHovered
                    ? 'bg-void-950/95 text-gold-300 border-gold-400'
                    : 'bg-void-950/88 text-gray-300 border-gray-800 hover:border-gray-600'
                }`}
                style={{
                  borderColor: isSelected ? s.rune.color : undefined,
                  boxShadow: isSelected ? `0 0 18px ${s.rune.color}70` : undefined,
                }}
              >
                <span
                  className="w-3.5 h-3.5 rounded-full flex items-center justify-center text-[9.5px] font-serif font-black"
                  style={{
                    backgroundColor: `${s.rune.color}25`,
                    color: s.rune.color,
                  }}
                >
                  {s.rune.glyph}
                </span>
                <span>{s.rune.name}</span>
              </button>
            </Html>
          </group>
        );
      })}
    </group>
  );
}

// Responsive camera helper so all 6 Sanctums & lower labels stay framed cleanly on 320px–430px screens
function ResponsiveRuneCamera() {
  const { camera, size } = useThree();

  useEffect(() => {
    const isNarrow = size.width < 520;
    camera.position.set(0, isNarrow ? 5.1 : 4.7, isNarrow ? 9.2 : 7.6);
    camera.fov = isNarrow ? 46 : 43;
    camera.updateProjectionMatrix();
  }, [camera, size.width]);

  return null;
}

// ============================================================================
// 8. EXPORTED CANVAS CONTAINER WITH CONTROLS
// ============================================================================
export function RuneCircleCanvas({ isAutoCycle = false, onToggleAutoCycle }) {
  const controlsRef = useRef(null);
  const { selectedRune, setSelectedRune } = useLoreContext();
  const { playClick } = useAudioContext();
  const { quality } = usePerformance();
  const { containerRef, isActive } = useCanvasVisibility('140px');
  const [internalAutoCycle, setInternalAutoCycle] = useState(false);

  const cycleActive = typeof onToggleAutoCycle === 'function' ? isAutoCycle : internalAutoCycle;
  const toggleCycle = () => {
    playClick();
    if (typeof onToggleAutoCycle === 'function') {
      onToggleAutoCycle();
    } else {
      setInternalAutoCycle((p) => !p);
    }
  };

  const selectedRuneRef = useRef(selectedRune);
  selectedRuneRef.current = selectedRune;

  // Auto-Cycle cleanly resets whenever selection changes manually
  useEffect(() => {
    if (!cycleActive) return;
    const interval = setInterval(() => {
      const currentIndex = RUNES_DATA.findIndex((r) => r.id === selectedRuneRef.current?.id);
      const nextIndex = (currentIndex + 1) % RUNES_DATA.length;
      setSelectedRune(RUNES_DATA[nextIndex]);
    }, 4800);
    return () => clearInterval(interval);
  }, [cycleActive, selectedRune?.id, setSelectedRune]);

  const handleResetCamera = () => {
    playClick();
    if (controlsRef.current) {
      controlsRef.current.reset();
    }
  };

  const isLow = quality.tier === 'low';

  return (
    <div
      ref={containerRef}
      className="w-full h-[380px] sm:h-[470px] lg:h-[540px] relative select-none bg-gradient-to-b from-[#02050D] via-[#040B1A] to-[#02050D] rounded-2xl overflow-hidden"
    >
      <Canvas
        shadows={quality.shadows}
        dpr={quality.dpr}
        frameloop={isActive ? 'always' : 'demand'}
        gl={{ antialias: !isLow, alpha: true, powerPreference: 'high-performance' }}
      >
        <PerspectiveCamera makeDefault position={[0, 4.7, 7.6]} fov={43} />
        <ResponsiveRuneCamera />

        {/* Three-point cinematic forge + astral lighting */}
        <ambientLight intensity={0.62} />
        <directionalLight
          position={[4.5, 8, 6]}
          intensity={1.55}
          color="#FFFBEB"
          castShadow={quality.shadows}
        />
        <directionalLight position={[-6, 3, -5]} intensity={0.6} color="#38BDF8" />

        <RuneMatrixWheel particleFactor={quality.particleFactor} isLow={isLow} />

        <OrbitControls
          ref={controlsRef}
          enableZoom={true}
          minDistance={5.8}
          maxDistance={12.0}
          enablePan={false}
          minPolarAngle={Math.PI / 5.5}
          maxPolarAngle={Math.PI / 2.25}
          rotateSpeed={0.48}
          enableDamping
          dampingFactor={0.06}
        />
      </Canvas>

      {/* Top-Right Reactor HUD Controls */}
      <div className="absolute top-3.5 right-3.5 z-10 flex items-center gap-2 pointer-events-auto">
        <button
          type="button"
          aria-label={cycleActive ? 'Pause auto-cycle through elemental sanctums' : 'Start auto-cycle through elemental sanctums'}
          onClick={toggleCycle}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-mono backdrop-blur-md border transition-all cursor-pointer ${
            cycleActive
              ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50 shadow-[0_0_14px_rgba(0,255,157,0.3)]'
              : 'bg-void-950/85 text-gray-300 border-gray-800 hover:text-white hover:border-gray-600'
          }`}
          title="Auto-Cycle through the 6 Elemental Sanctums"
        >
          {cycleActive ? <Pause className="w-3 h-3 text-emerald-400" /> : <Play className="w-3 h-3 text-gold-400" />}
          <span>{cycleActive ? 'Cycling' : 'Auto-Cycle'}</span>
        </button>

        <button
          type="button"
          aria-label="Reset 3D Reactor View"
          onClick={handleResetCamera}
          className="flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-void-950/85 border border-gray-800 text-gray-300 hover:text-gold-400 hover:border-gold-500/40 text-[11px] font-mono backdrop-blur-md transition-all cursor-pointer"
          title="Reset 3D Reactor View"
        >
          <RotateCcw className="w-3 h-3" />
          <span className="hidden sm:inline">Reset</span>
        </button>
      </div>

      {/* Bottom Interaction Hint */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 flex items-center justify-center gap-1.5 text-[9.5px] font-mono text-gray-400 uppercase tracking-widest bg-void-950/85 px-3 py-1 rounded-full border border-gray-800/90 pointer-events-none max-w-[calc(100%-1.5rem)] text-center sm:whitespace-nowrap">
        <Compass className="w-2.5 h-2.5 text-gold-400 shrink-0" />
        <span className="sm:hidden">Drag • Zoom • Tap sanctum</span>
        <span className="hidden sm:inline">Drag to orbit • Scroll to zoom • Click sanctums</span>
      </div>
    </div>
  );
}
