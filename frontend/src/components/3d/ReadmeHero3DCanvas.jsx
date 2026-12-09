import React, { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Html, OrbitControls, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { CONTINENTS_DATA } from '../../data/continents.js';
import { usePerformance } from '../../context/PerformanceContext.jsx';

const CONTINENT_SPHERE_COORDS = {
  solaria: [0.35, 0.45, 1.48],
  kaelros: [-0.95, 1.05, 0.72],
  virendra: [1.15, -0.45, 0.96],
  ashenfell: [-1.18, -0.68, 0.75],
  nadirah: [1.28, 0.85, -0.52],
  umbralis: [-0.45, -1.08, -1.02],
  aethelheim: [0.15, 0.18, -1.56],
};

function RunicOrbitalRings({ animate }) {
  const outerRing = useRef(null);
  const innerRing = useRef(null);

  useFrame((_, delta) => {
    if (!animate) return;
    if (outerRing.current) outerRing.current.rotation.z += delta * 0.18;
    if (innerRing.current) innerRing.current.rotation.z -= delta * 0.28;
  });

  return (
    <group rotation={[Math.PI / 2.6, 0.18, 0]}>
      <mesh ref={outerRing}>
        <torusGeometry args={[2.35, 0.014, 12, 96]} />
        <meshStandardMaterial color="#F59E0B" emissive="#F59E0B" emissiveIntensity={1.1} roughness={0.2} metalness={0.85} />
      </mesh>
      <mesh ref={innerRing} rotation={[0.25, -0.35, 0]}>
        <torusGeometry args={[1.95, 0.011, 10, 84]} />
        <meshStandardMaterial color="#10B981" emissive="#00FF9D" emissiveIntensity={0.95} roughness={0.25} metalness={0.75} />
      </mesh>
    </group>
  );
}

function ContinentBeacon({ continent, selectedId, onSelect }) {
  const isSelected = selectedId === continent.id;
  const rawPos = CONTINENT_SPHERE_COORDS[continent.id] || [0, 1.55, 0];
  const vec = useMemo(() => new THREE.Vector3(...rawPos).normalize().multiplyScalar(1.62), [rawPos]);

  return (
    <group position={vec}>
      <mesh onClick={() => onSelect(continent)}>
        <sphereGeometry args={[isSelected ? 0.11 : 0.075, 16, 16]} />
        <meshStandardMaterial
          color={continent.primaryColor}
          emissive={continent.primaryColor}
          emissiveIntensity={isSelected ? 2.2 : 1.15}
        />
      </mesh>
      <Html distanceFactor={8} position={[0, 0.16, 0]} center>
        <button
          type="button"
          onClick={() => onSelect(continent)}
          className={`px-2 py-0.5 rounded-full border text-[10px] font-mono font-bold whitespace-nowrap transition-all cursor-pointer backdrop-blur-md ${
            isSelected
              ? 'bg-void-950/95 border-gold-400 text-gold-300 shadow-[0_0_12px_rgba(245,158,11,0.5)] scale-105'
              : 'bg-void-950/80 border-gray-700/80 text-gray-200 hover:border-gold-400/60 hover:text-white'
          }`}
        >
          {continent.name}
        </button>
      </Html>
    </group>
  );
}

function AetheriaArchiveSphere({ selectedContinent, onSelectContinent, animate }) {
  const globeRef = useRef(null);

  useFrame((_, delta) => {
    if (animate && globeRef.current) {
      globeRef.current.rotation.y += delta * 0.14;
    }
  });

  return (
    <Float speed={animate ? 1.3 : 0} rotationIntensity={animate ? 0.12 : 0} floatIntensity={animate ? 0.25 : 0}>
      <group ref={globeRef}>
        {/* Deep Obsidian Planetary Shell */}
        <mesh>
          <sphereGeometry args={[1.55, 40, 40]} />
          <meshStandardMaterial
            color="#070B14"
            roughness={0.55}
            metalness={0.45}
            emissive="#091826"
            emissiveIntensity={0.45}
          />
        </mesh>

        {/* Wireframe Arcane Meridian Lattice */}
        <mesh>
          <sphereGeometry args={[1.568, 22, 16]} />
          <meshBasicMaterial color="#F59E0B" wireframe transparent opacity={0.14} />
        </mesh>

        {/* Emerald Atmosphere Rim */}
        <mesh>
          <sphereGeometry args={[1.64, 32, 32]} />
          <meshBasicMaterial color="#10B981" transparent opacity={0.07} side={THREE.BackSide} />
        </mesh>

        {CONTINENTS_DATA.map((c) => (
          <ContinentBeacon
            key={c.id}
            continent={c}
            selectedId={selectedContinent?.id}
            onSelect={onSelectContinent}
          />
        ))}
      </group>
      <RunicOrbitalRings animate={animate} />
    </Float>
  );
}

export function ReadmeHero3DCanvas({ selectedContinent, onSelectContinent }) {
  const { preset } = usePerformance();
  const [webglFailed, setWebglFailed] = useState(false);

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
  const animate = preset.tier !== 'low' && !reducedMotion;

  if (webglFailed) {
    return (
      <div className="w-full h-full min-h-[340px] rounded-2xl bg-[radial-gradient(circle_at_center,rgba(245,158,11,0.16),rgba(16,185,129,0.08),#04060A)] border border-gold-500/30 p-6 flex flex-col items-center justify-center gap-4 text-center">
        <div className="w-32 h-32 rounded-full border-2 border-gold-400/50 bg-void-950/90 flex items-center justify-center shadow-[0_0_45px_rgba(245,158,11,0.2)]">
          <span className="font-serif text-lg font-black tracking-widest text-gold-300">7 REALMS</span>
        </div>
        <div className="flex flex-wrap justify-center gap-1.5">
          {CONTINENTS_DATA.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => onSelectContinent(c)}
              className={`px-2.5 py-1 rounded-full border text-[11px] font-mono cursor-pointer transition-colors ${
                selectedContinent?.id === c.id
                  ? 'bg-gold-500/20 border-gold-400 text-gold-300'
                  : 'bg-void-900 border-gray-800 text-gray-300 hover:border-gold-500/40'
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-[340px] sm:h-[400px] lg:h-[440px] rounded-2xl overflow-hidden border border-gold-500/30 bg-[#04060A] shadow-[0_24px_80px_rgba(0,0,0,0.9)]">
      <Canvas
        dpr={preset.dpr}
        camera={{ position: [0, 1.15, 5.1], fov: 42 }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener('webglcontextlost', () => setWebglFailed(true));
        }}
      >
        <ambientLight intensity={0.65} />
        <directionalLight position={[5, 6, 4]} intensity={1.7} color="#FDE68A" />
        <pointLight position={[-4, -3, -4]} intensity={1.1} color="#10B981" />

        <AetheriaArchiveSphere
          selectedContinent={selectedContinent}
          onSelectContinent={onSelectContinent}
          animate={animate}
        />

        {preset.particleFactor > 0 && (
          <Sparkles
            count={Math.round(55 * preset.particleFactor)}
            scale={[6.5, 4.8, 6.5]}
            size={1.8}
            speed={animate ? 0.35 : 0}
            color="#F59E0B"
          />
        )}

        <OrbitControls
          enablePan={false}
          enableZoom={false}
          autoRotate={animate}
          autoRotateSpeed={0.55}
        />
      </Canvas>

      <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between text-[10px] font-mono text-gray-400">
        <span className="px-2.5 py-1 rounded bg-void-950/80 border border-gray-800 backdrop-blur-md">
          Drag to Rotate • Click Any Continent Beacon
        </span>
        <span className="px-2.5 py-1 rounded bg-void-950/80 border border-gold-500/30 text-gold-300 backdrop-blur-md">
          7 Continents • 52 Kingdoms
        </span>
      </div>
    </div>
  );
}
