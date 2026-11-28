import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

export function DragonMesh() {
  const dragonRef = useRef(null);
  const leftWingRef = useRef(null);
  const rightWingRef = useRef(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime * 0.8;
    // Circular flight path around the sky castle
    if (dragonRef.current) {
      dragonRef.current.position.x = Math.sin(t) * 9;
      dragonRef.current.position.z = Math.cos(t) * 9;
      dragonRef.current.position.y = 4 + Math.sin(t * 2) * 0.8;
      dragonRef.current.rotation.y = t + Math.PI / 2;
      dragonRef.current.rotation.z = Math.sin(t * 2) * 0.15;
    }

    // Wing flapping animation
    const wingFlap = Math.sin(t * 6) * 0.4;
    if (leftWingRef.current) leftWingRef.current.rotation.z = wingFlap;
    if (rightWingRef.current) rightWingRef.current.rotation.z = -wingFlap;
  });

  return (
    <group ref={dragonRef} scale={[0.7, 0.7, 0.7]}>
      {/* Dragon Head & Spine Body */}
      <mesh position={[0, 0, 0]}>
        <coneGeometry args={[0.5, 2.2, 6]} />
        <meshStandardMaterial color="#991B1B" roughness={0.4} emissive="#EF4444" emissiveIntensity={0.2} />
      </mesh>

      {/* Dragon Tail */}
      <mesh position={[0, 0, -1.8]} rotation={[0.2, 0, 0]}>
        <coneGeometry args={[0.3, 2.0, 5]} />
        <meshStandardMaterial color="#7F1D1D" roughness={0.5} />
      </mesh>

      {/* Left Wing */}
      <group ref={leftWingRef} position={[-0.4, 0.2, 0]}>
        <mesh position={[-1.6, 0, 0]} rotation={[0, 0, -0.2]}>
          <boxGeometry args={[3.0, 0.05, 1.2]} />
          <meshStandardMaterial color="#B91C1C" roughness={0.3} emissive="#EF4444" emissiveIntensity={0.3} />
        </mesh>
      </group>

      {/* Right Wing */}
      <group ref={rightWingRef} position={[0.4, 0.2, 0]}>
        <mesh position={[1.6, 0, 0]} rotation={[0, 0, 0.2]}>
          <boxGeometry args={[3.0, 0.05, 1.2]} />
          <meshStandardMaterial color="#B91C1C" roughness={0.3} emissive="#EF4444" emissiveIntensity={0.3} />
        </mesh>
      </group>

      {/* Glowing Dragon Eyes & Flame Breathing Trail */}
      <pointLight position={[0, 0.3, 1.0]} color="#FFD700" intensity={8} distance={6} />
    </group>
  );
}
