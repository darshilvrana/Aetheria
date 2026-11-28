import React, { useRef, useState, useEffect, useMemo, useCallback, memo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Html } from '@react-three/drei';
import * as THREE from 'three';
import { GALLERY_DATA } from '../../data/gallery.js';
import { useAudioContext } from '../../context/AudioContext.jsx';
import { usePerformance } from '../../context/PerformanceContext.jsx';
import { useCanvasVisibility } from '../../hooks/useCanvasVisibility.js';
import {
  ChevronLeft,
  ChevronRight,
  Sparkles,
  MapPin,
  ShieldCheck,
  Eye,
  Swords,
  TreePine,
  Anchor,
  Zap,
  Compass,
} from 'lucide-react';

// Icon mapping per gallery item ID
const ICON_MAP = {
  'art-1': Compass,
  'art-2': Swords,
  'art-3': Zap,
  'art-4': Anchor,
  'art-5': ShieldCheck,
  'art-6': TreePine,
};

// Responsive camera adjustment so the medium-sized card fits comfortably on mobile, tablet, and desktop
function ResponsiveCameraRig() {
  const { camera, size } = useThree();

  useEffect(() => {
    const isMobile = size.width < 520;
    const isTablet = size.width >= 520 && size.width < 840;
    camera.position.set(0, 0.25, isMobile ? 12.2 : isTablet ? 10.6 : 9.6);
    camera.fov = isMobile ? 41 : 38;
    camera.updateProjectionMatrix();
  }, [camera, size.width]);

  return null;
}

// Shared card geometries across carousel slots
const CARD_BACKING_GEO = new THREE.BoxGeometry(3.44, 3.04, 0.08);
const CARD_EDGES_GEO = new THREE.EdgesGeometry(new THREE.BoxGeometry(3.46, 3.06, 0.09));

// Single 3D Carousel Card with aligned 3D metallic frame and crisp medium-sized overlay
const CarouselCard = memo(function CarouselCard({ item, index, activeIndex, onSelect }) {
  const groupRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const { playHover, playClick } = useAudioContext();

  const total = GALLERY_DATA.length;
  let offset = index - activeIndex;
  while (offset > total / 2) offset -= total;
  while (offset < -total / 2) offset += total;

  const isCurrent = offset === 0;
  const isDirectNeighbor = Math.abs(offset) === 1;
  const isVisible = Math.abs(offset) <= 2;

  // Medium-sized 3D carousel depth slots
  let targetX = 0;
  let targetY = 0.24;
  let targetZ = 1.6;
  let targetRotY = 0;
  let targetScale = 1.0;

  if (offset === 0) {
    targetX = 0;
    targetY = 0.28;
    targetZ = 1.6;
    targetRotY = 0;
    targetScale = 1.0;
  } else if (offset === 1) {
    targetX = 3.05;
    targetY = 0.22;
    targetZ = 0.1;
    targetRotY = -0.34;
    targetScale = 0.78;
  } else if (offset === -1) {
    targetX = -3.05;
    targetY = 0.22;
    targetZ = 0.1;
    targetRotY = 0.34;
    targetScale = 0.78;
  } else if (offset === 2) {
    targetX = 5.35;
    targetY = 0.16;
    targetZ = -1.5;
    targetRotY = -0.56;
    targetScale = 0.58;
  } else if (offset === -2) {
    targetX = -5.35;
    targetY = 0.16;
    targetZ = -1.5;
    targetRotY = 0.56;
    targetScale = 0.58;
  } else {
    targetX = 0;
    targetY = 0;
    targetZ = -6.0;
    targetRotY = 0;
    targetScale = 0.001;
  }

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const speed = Math.min(1, delta * 7.5);
    const hoverLift = isHovered && !isCurrent ? 0.1 : 0;

    groupRef.current.position.x = THREE.MathUtils.lerp(
      groupRef.current.position.x,
      targetX,
      speed
    );
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      targetY + hoverLift,
      speed
    );
    groupRef.current.position.z = THREE.MathUtils.lerp(
      groupRef.current.position.z,
      targetZ,
      speed
    );
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetRotY,
      speed
    );

    const currentScale = groupRef.current.scale.x;
    const nextScale = THREE.MathUtils.lerp(currentScale, targetScale, speed);
    groupRef.current.scale.set(nextScale, nextScale, nextScale);
  });

  if (!isVisible) return null;

  const ItemIcon = ICON_MAP[item.id] || Sparkles;

  return (
    <group
      ref={groupRef}
      position={[targetX, targetY, targetZ]}
      rotation={[0, targetRotY, 0]}
      scale={[targetScale, targetScale, targetScale]}
    >
      {/* 3D Metallic Card Backing Plate */}
      <mesh
        geometry={CARD_BACKING_GEO}
        onPointerOver={(e) => {
          e.stopPropagation();
          setIsHovered(true);
          playHover();
        }}
        onPointerOut={() => setIsHovered(false)}
        onClick={(e) => {
          e.stopPropagation();
          playClick();
          onSelect(index);
        }}
      >
        <meshStandardMaterial
          color={isCurrent ? '#0D1424' : '#080C15'}
          metalness={0.82}
          roughness={0.28}
          emissive={item.accentColor || '#F59E0B'}
          emissiveIntensity={isCurrent ? 0.25 : isHovered ? 0.12 : 0.04}
        />
      </mesh>

      {/* Clean Perimeter Gold/Accent Frame */}
      <lineSegments geometry={CARD_EDGES_GEO}>
        <lineBasicMaterial
          color={isCurrent ? '#FCD34D' : isHovered ? '#00FF9D' : item.accentColor || '#334155'}
          transparent
          opacity={isCurrent ? 0.9 : isDirectNeighbor ? 0.45 : 0.25}
        />
      </lineSegments>

      {/* HTML Content Card (distanceFactor=4 -> 1 world unit = 100px, exact 340x300 alignment) */}
      <Html
        transform
        distanceFactor={4}
        position={[0, 0, 0.06]}
        style={{
          backfaceVisibility: 'hidden',
          pointerEvents: 'auto',
          userSelect: 'none',
        }}
      >
        <div
          onMouseEnter={() => {
            setIsHovered(true);
            playHover();
          }}
          onMouseLeave={() => setIsHovered(false)}
          onClick={() => {
            if (!isCurrent) {
              playClick();
              onSelect(index);
            }
          }}
          className={`w-[340px] h-[300px] p-4 rounded-xl border backdrop-blur-xl transition-all duration-300 cursor-pointer select-none text-left flex flex-col justify-between ${
            isCurrent
              ? 'bg-[#060A13]/95 border-gold-500/80 shadow-[0_0_32px_rgba(245,158,11,0.3)] ring-1 ring-gold-400/40'
              : isDirectNeighbor
              ? 'bg-[#080D18]/92 border-slate-700/80 hover:border-gold-500/60 opacity-85 hover:opacity-100'
              : 'bg-[#05080F]/85 border-slate-800/70 opacity-50 hover:opacity-80'
          }`}
        >
          {/* Top Illustration Banner */}
          <div>
            <div
              className={`h-[72px] rounded-lg mb-3 relative overflow-hidden bg-gradient-to-br ${
                item.gradient || 'from-void-900 to-void-950'
              } border border-white/10 flex items-center justify-center`}
            >
              <div
                className="absolute inset-0 opacity-45 pointer-events-none"
                style={{
                  background: `radial-gradient(circle at center, ${item.accentColor} 0%, transparent 72%)`,
                }}
              />
              <div className="relative z-10 w-10 h-10 rounded-full bg-void-950/85 border border-white/20 shadow-lg flex items-center justify-center">
                <ItemIcon className="w-5 h-5" style={{ color: item.accentColor }} />
              </div>
              <div className="absolute top-1.5 left-2.5 text-[8.5px] font-mono text-white/60 tracking-widest uppercase">
                CODEX // {item.id.toUpperCase()}
              </div>
              <div className="absolute bottom-1.5 right-2.5 text-[8.5px] font-mono text-emerald-400/90 font-semibold tracking-wider">
                AETHERIA ARCHIVE
              </div>
            </div>

            {/* Category & Location Row */}
            <div className="flex items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-1.5 min-w-0">
                <span
                  className="text-[10px] uppercase font-mono font-bold px-2 py-0.5 rounded border tracking-wider shrink-0"
                  style={{
                    backgroundColor: `${item.accentColor || '#F59E0B'}22`,
                    color: item.accentColor || '#F59E0B',
                    borderColor: `${item.accentColor || '#F59E0B'}55`,
                  }}
                >
                  {item.category}
                </span>
                <span className="text-[10px] font-sans text-slate-300 flex items-center gap-1 bg-void-900/90 px-2 py-0.5 rounded border border-slate-800 truncate">
                  <MapPin className="w-2.5 h-2.5 text-gold-400 shrink-0" />
                  <span className="truncate">{item.location || 'Aetheria'}</span>
                </span>
              </div>
              <Sparkles
                className="w-3.5 h-3.5 shrink-0 opacity-85"
                style={{ color: item.accentColor || '#F59E0B' }}
              />
            </div>

            {/* Artifact Title */}
            <h3 className="font-serif font-extrabold text-[15px] text-white mb-1.5 tracking-wide leading-snug line-clamp-1">
              {item.title}
            </h3>

            {/* Description */}
            <p className="text-[11.5px] text-slate-300/90 leading-relaxed line-clamp-2 font-sans">
              {item.description}
            </p>
          </div>

          {/* Bottom Tags & Footer */}
          <div className="pt-2">
            <div className="flex flex-wrap gap-1 mb-2.5">
              {item.tags?.map((tag) => (
                <span
                  key={tag}
                  className="text-[9.5px] font-mono text-slate-400 bg-void-900/90 px-1.5 py-0.5 rounded border border-slate-800/90"
                >
                  #{tag}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between gap-2 text-[10px] font-mono border-t border-white/10 pt-2">
              <div className="flex items-center gap-1.5 text-emerald-400 font-semibold truncate">
                <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{item.specs}</span>
              </div>
              {isCurrent ? (
                <span className="text-[9.5px] font-serif text-gold-400 font-bold uppercase tracking-widest flex items-center gap-1.5 shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-400 shadow-[0_0_8px_rgba(252,211,77,0.9)]" />
                  Active
                </span>
              ) : (
                <span className="text-[9.5px] text-slate-400 hover:text-gold-400 flex items-center gap-1 shrink-0">
                  <Eye className="w-3 h-3" /> Focus
                </span>
              )}
            </div>
          </div>
        </div>
      </Html>
    </group>
  );
});

// 3D Arcane Stage Platform beneath cards
function ArcaneStagePlatform() {
  const ringRef = useRef(null);

  useFrame((_, delta) => {
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.14;
    }
  });

  return (
    <group position={[0, -1.52, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <mesh ref={ringRef}>
        <ringGeometry args={[3.75, 3.88, 64]} />
        <meshBasicMaterial color="#F59E0B" transparent opacity={0.3} side={THREE.DoubleSide} />
      </mesh>
      <mesh>
        <circleGeometry args={[3.72, 48]} />
        <meshBasicMaterial color="#09101D" transparent opacity={0.62} side={THREE.DoubleSide} />
      </mesh>
      <mesh>
        <ringGeometry args={[1.85, 1.9, 36]} />
        <meshBasicMaterial color="#00FF9D" transparent opacity={0.34} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

// Floating Arcane Embers in 3D Space
function FloatingEmbers({ factor = 1 }) {
  const pointsRef = useRef(null);
  const particleCount = Math.max(8, Math.round(36 * factor));

  const positions = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 12;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 4.5;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    return pos;
  }, [particleCount]);

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.04;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        color="#FCD34D"
        transparent
        opacity={0.55}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export function Gallery3DCanvas() {
  const [activeIndex, setActiveIndex] = useState(0);
  const { playClick } = useAudioContext();
  const { quality } = usePerformance();
  const { containerRef, isActive } = useCanvasVisibility('140px');

  const handlePrev = useCallback(() => {
    playClick();
    setActiveIndex((prev) => (prev === 0 ? GALLERY_DATA.length - 1 : prev - 1));
  }, [playClick]);

  const handleNext = useCallback(() => {
    playClick();
    setActiveIndex((prev) => (prev === GALLERY_DATA.length - 1 ? 0 : prev + 1));
  }, [playClick]);

  // Keyboard navigation support (ignored when typing in inputs)
  useEffect(() => {
    const handleKeyDown = (e) => {
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handlePrev, handleNext]);

  return (
    <div
      ref={containerRef}
      className="w-full h-[430px] sm:h-[470px] lg:h-[500px] relative select-none overflow-hidden rounded-xl bg-gradient-to-b from-[#03050A] via-[#070C17] to-[#03050A]"
    >
      {/* 3D WebGL Canvas */}
      <Canvas
        dpr={quality.dpr}
        frameloop={isActive ? 'always' : 'demand'}
        gl={{ antialias: quality.tier !== 'low', alpha: true, powerPreference: 'high-performance' }}
      >
        <PerspectiveCamera makeDefault position={[0, 0.25, 9.6]} fov={38} />
        <ResponsiveCameraRig />

        {/* Cinematic Stage Lighting */}
        <ambientLight intensity={0.85} />
        <directionalLight position={[0, 9, 8]} intensity={1.85} color="#FEF3C7" />
        <pointLight position={[0, 0.5, 4.5]} color="#F59E0B" intensity={4.5} distance={12} />
        {quality.tier !== 'low' && (
          <pointLight position={[0, -2, 2.5]} color="#00FF9D" intensity={3.2} distance={9} />
        )}

        {/* 3D Arcane Stage & Embers */}
        <ArcaneStagePlatform />
        {quality.tier !== 'low' && <FloatingEmbers factor={quality.particleFactor} />}

        {/* 3D Cards */}
        {GALLERY_DATA.map((item, idx) => (
          <CarouselCard
            key={item.id}
            item={item}
            index={idx}
            activeIndex={activeIndex}
            onSelect={(newIdx) => setActiveIndex(newIdx)}
          />
        ))}

        {/* Constrained viewing cone so cards stay balanced & front-facing */}
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableDamping={true}
          dampingFactor={0.07}
          maxPolarAngle={Math.PI / 2 + 0.06}
          minPolarAngle={Math.PI / 2 - 0.08}
          maxAzimuthAngle={0.28}
          minAzimuthAngle={-0.28}
          rotateSpeed={0.28}
        />
      </Canvas>

      {/* Bottom Navigation Controls Overlay */}
      <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-30 pointer-events-auto">
        <div className="flex items-center gap-3 bg-void-950/92 px-3.5 py-1.5 rounded-full border border-gold-500/45 shadow-[0_8px_28px_rgba(0,0,0,0.85)] backdrop-blur-md">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous Artifact"
            className="p-2 rounded-full bg-void-900 hover:bg-gold-500 text-gold-400 hover:text-void-950 border border-gold-500/30 transition-all duration-200 cursor-pointer hover:scale-105 active:scale-95"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-1.5 px-2">
            <span className="font-serif font-bold text-gold-400 text-sm">
              {activeIndex + 1}
            </span>
            <span className="text-gray-500 text-[11px]">/</span>
            <span className="font-mono text-gray-400 text-[11px]">
              {GALLERY_DATA.length}
            </span>
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next Artifact"
            className="p-2 rounded-full bg-void-900 hover:bg-gold-500 text-gold-400 hover:text-void-950 border border-gold-500/30 transition-all duration-200 cursor-pointer hover:scale-105 active:scale-95"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Item Dots Indicator */}
        <div className="flex items-center gap-1.5">
          {GALLERY_DATA.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                playClick();
                setActiveIndex(idx);
              }}
              aria-label={`Jump to ${item.title}`}
              title={item.title}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                idx === activeIndex
                  ? 'w-6 bg-gold-400 shadow-[0_0_8px_rgba(245,158,11,0.85)]'
                  : 'w-1.5 bg-gray-700 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
