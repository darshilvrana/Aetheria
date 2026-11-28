import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

export function FloatingIsland() {
  const groupRef = useRef(null);
  const crystalsRef = useRef(null);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.3;
      groupRef.current.rotation.y += delta * 0.05;
    }
    if (crystalsRef.current) {
      crystalsRef.current.rotation.y -= delta * 0.2;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.5, 0]}>
      {/* Upper Terrain Platform */}
      <mesh position={[0, 0, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[5, 3.2, 2.5, 12]} />
        <meshStandardMaterial
          color="#1E293B"
          roughness={0.8}
          metalness={0.2}
          flatShading
        />
      </mesh>

      {/* Top Emerald Moss Layer */}
      <mesh position={[0, 1.26, 0]}>
        <cylinderGeometry args={[5.05, 5, 0.2, 12]} />
        <meshStandardMaterial
          color="#059669"
          roughness={0.6}
          emissive="#00FF9D"
          emissiveIntensity={0.15}
        />
      </mesh>

      {/* Craggy Sub-surface Staggered Rock Spikes */}
      {Array.from({ length: 9 }).map((_, i) => {
        const angle = (i / 9) * Math.PI * 2;
        const radius = 2.8 + Math.sin(i * 4) * 0.8;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        const height = 2 + (i % 3) * 1.2;

        return (
          <mesh
            key={`rock-${i}`}
            position={[x, -1.2 - height / 2, z]}
            rotation={[0.2 * (i % 2), angle, 0.1]}
          >
            <coneGeometry args={[0.9, height, 5]} />
            <meshStandardMaterial
              color="#0F172A"
              roughness={0.9}
              flatShading
            />
          </mesh>
        );
      })}

      {/* Rotating Floating Rune Crystals around bottom */}
      <group ref={crystalsRef} position={[0, -3, 0]}>
        {Array.from({ length: 5 }).map((_, i) => {
          const angle = (i / 5) * Math.PI * 2;
          const r = 3.5;
          return (
            <mesh
              key={`crystal-${i}`}
              position={[Math.cos(angle) * r, Math.sin(i * 2) * 0.5, Math.sin(angle) * r]}
              rotation={[0.4, angle, 0.2]}
            >
              <octahedronGeometry args={[0.5, 0]} />
              <meshStandardMaterial
                color="#00FF9D"
                emissive="#00FF9D"
                emissiveIntensity={0.8}
                wireframe={i % 2 === 0}
              />
            </mesh>
          );
        })}
      </group>

      {/* Central Rune Core Energy Light */}
      <pointLight position={[0, -2, 0]} color="#00FF9D" intensity={15} distance={10} />
      <pointLight position={[0, 2, 0]} color="#F59E0B" intensity={10} distance={12} />
    </group>
  );
}
