import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';

const PERF_STORAGE_KEY = 'aetheria_perf_mode';

function detectDeviceTier() {
  if (typeof window === 'undefined') return 'high';

  try {
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    if (reducedMotion) return 'low';

    const saveData = navigator.connection?.saveData;
    if (saveData) return 'low';

    const cores = navigator.hardwareConcurrency || 4;
    const memory = navigator.deviceMemory || 4;
    const isNarrow = window.innerWidth < 768;
    const isCoarsePointer = window.matchMedia?.('(pointer: coarse)')?.matches;

    // Check WebGL renderer string for software rasterizers or known low-end GPUs
    let isSoftwareGPU = false;
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) return 'low';
      const dbg = gl.getExtension('WEBGL_debug_renderer_info');
      if (dbg) {
        const renderer = String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || '').toLowerCase();
        if (
          renderer.includes('swiftshader') ||
          renderer.includes('llvmpipe') ||
          renderer.includes('software') ||
          renderer.includes('microsoft basic render')
        ) {
          isSoftwareGPU = true;
        }
      }
    } catch {
      // Ignore WebGL probe failures
    }

    if (isSoftwareGPU || cores <= 2 || memory <= 2) {
      return 'low';
    }

    if (cores <= 4 || memory <= 4 || isNarrow || isCoarsePointer) {
      return 'balanced';
    }

    return 'high';
  } catch {
    return 'balanced';
  }
}

const TIER_PRESETS = {
  high: {
    tier: 'high',
    label: 'High',
    dpr: [1, 1.75],
    shadows: true,
    shadowMapSize: 1536,
    terrainStep: 0.23,
    enableOceanNormal: true,
    enableTrees: true,
    enableShelves: true,
    particleFactor: 1.0,
    animateMarkers: true,
    globeSegments: 48,
  },
  balanced: {
    tier: 'balanced',
    label: 'Balanced',
    dpr: [1, 1.35],
    shadows: true,
    shadowMapSize: 1024,
    terrainStep: 0.30,
    enableOceanNormal: true,
    enableTrees: true,
    enableShelves: true,
    particleFactor: 0.6,
    animateMarkers: true,
    globeSegments: 36,
  },
  low: {
    tier: 'low',
    label: 'Low',
    dpr: 1,
    shadows: false,
    shadowMapSize: 512,
    terrainStep: 0.42,
    enableOceanNormal: false,
    enableTrees: false,
    enableShelves: false,
    particleFactor: 0.25,
    animateMarkers: false,
    globeSegments: 24,
  },
};

const PerformanceContext = createContext({
  mode: 'auto',
  effectiveTier: 'high',
  detectedTier: 'high',
  quality: TIER_PRESETS.high,
  setMode: () => {},
});

export function PerformanceProvider({ children }) {
  const [detectedTier, setDetectedTier] = useState('balanced');
  const [mode, setModeState] = useState('auto');

  useEffect(() => {
    setDetectedTier(detectDeviceTier());
    try {
      const saved = localStorage.getItem(PERF_STORAGE_KEY);
      if (saved === 'auto' || saved === 'high' || saved === 'balanced' || saved === 'low') {
        setModeState(saved);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const effectiveTier = mode === 'auto' ? detectedTier : mode;

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const root = document.documentElement;
    root.classList.remove('perf-high', 'perf-balanced', 'perf-low');
    root.classList.add(`perf-${effectiveTier}`);
  }, [effectiveTier]);

  const setMode = useCallback((nextMode) => {
    setModeState(nextMode);
    try {
      localStorage.setItem(PERF_STORAGE_KEY, nextMode);
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const value = useMemo(() => {
    return {
      mode,
      effectiveTier,
      detectedTier,
      quality: TIER_PRESETS[effectiveTier] || TIER_PRESETS.balanced,
      setMode,
    };
  }, [mode, effectiveTier, detectedTier, setMode]);

  return (
    <PerformanceContext.Provider value={value}>
      {children}
    </PerformanceContext.Provider>
  );
}

export const usePerformance = () => useContext(PerformanceContext);
