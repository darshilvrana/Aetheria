import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

export function AirshipMesh() {
  const airshipRef = useRef(null);
  const propellorRef = useRef(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime * 0.4;
    // Slow majestic cruise path
    if (airshipRef.current) {
      airshipRef.current.position.x = -6 + Math.cos(t) * 3;
      airshipRef.current.position.z = Math.sin(t) * 4;
      airshipRef.current.position.y = 2.5 + Math.sin(t * 1.5) * 0.4;
      airshipRef.current.rotation.y = Math.sin(t * 0.5) * 0.2 + 0.5;
    }
    if (propellorRef.current) {
      propellorRef.current.rotation.z += delta * 15;
    }
  });

  return (
    <group ref={airshipRef} scale={[0.8, 0.8, 0.8]}>
      {/* Airship Main Zeppelin Hull */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[1.2, 16, 16]} />
        <meshStandardMaterial color="#1E293B" metalness={0.7} roughness={0.3} />
      </mesh>

      {/* Elongated Stern & Bow */}
      <mesh position={[0, 0, 0]} scale={[1, 0.8, 2.5]}>
        <sphereGeometry args={[1.1, 16, 16]} />
        <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Glowing Anti-Gravity Rune Sails */}
      <mesh position={[0, 1.8, 0]}>
        <boxGeometry args={[0.05, 1.6, 2.8]} />
        <meshStandardMaterial
          color="#00FF9D"
          emissive="#00FF9D"
          emissiveIntensity={0.8}
          transparent
          opacity={0.85}
        />
      </mesh>

      {/* Lower Gun Deck Cabin */}
      <mesh position={[0, -1.0, 0]}>
        <boxGeometry args={[0.9, 0.6, 2.0]} />
        <meshStandardMaterial color="#B48A1B" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Rear Turbine Propellor */}
      <mesh ref={propellorRef} position={[0, 0, -2.8]}>
        <boxGeometry args={[1.4, 0.15, 0.05]} />
        <meshStandardMaterial color="#D4AF37" metalness={0.9} />
      </mesh>

      <pointLight position={[0, 0, 2]} color="#38BDF8" intensity={6} distance={5} />
    </group>
  );
}
