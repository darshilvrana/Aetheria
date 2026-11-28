import React from 'react';

export function CastleRuins() {
  return (
    <group position={[0, 1.4, 0]}>
      {/* Central Citadel Keep */}
      <mesh position={[0, 1.2, 0]} castShadow>
        <boxGeometry args={[2.4, 2.4, 2.4]} />
        <meshStandardMaterial color="#334155" roughness={0.7} />
      </mesh>

      {/* Main Spire Tower */}
      <mesh position={[0, 3.2, 0]} castShadow>
        <cylinderGeometry args={[0.7, 0.9, 2.2, 8]} />
        <meshStandardMaterial color="#1E293B" roughness={0.6} />
      </mesh>

      {/* Spire Roof Cone */}
      <mesh position={[0, 4.8, 0]}>
        <coneGeometry args={[0.85, 1.8, 8]} />
        <meshStandardMaterial color="#D4AF37" roughness={0.3} metalness={0.8} />
      </mesh>

      {/* Glowing Window Slots */}
      <mesh position={[0, 2.8, 0.72]}>
        <planeGeometry args={[0.3, 0.8]} />
        <meshBasicMaterial color="#FFD700" />
      </mesh>

      {/* Corner Towers */}
      {[
        [-1.3, -1.3],
        [1.3, -1.3],
        [-1.3, 1.3],
        [1.3, 1.3],
      ].map(([x, z], idx) => (
        <group key={`tower-${idx}`} position={[x, 1.0, z]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.5, 0.6, 2.0, 8]} />
            <meshStandardMaterial color="#1E293B" roughness={0.7} />
          </mesh>
          <mesh position={[0, 1.5, 0]}>
            <coneGeometry args={[0.6, 1.0, 8]} />
            <meshStandardMaterial color="#F59E0B" metalness={0.6} />
          </mesh>
        </group>
      ))}

      {/* Glowing Rune Pillar Obelisks */}
      {[
        [-2.2, 0],
        [2.2, 0],
      ].map(([x, z], idx) => (
        <group key={`obelisk-${idx}`} position={[x, 0.6, z]}>
          <mesh>
            <boxGeometry args={[0.3, 1.6, 0.3]} />
            <meshStandardMaterial color="#00FF9D" emissive="#00FF9D" emissiveIntensity={0.6} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
