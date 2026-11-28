import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Sparkles, Volume2 } from 'lucide-react';
import { useAudioContext } from '../../context/AudioContext.jsx';

export function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const { playClick, playThunder } = useAudioContext();

  useEffect(() => {
    let rafId = null;
    const duration = 550; // Crisp 550ms boot ramp instead of 1500ms interval stall
    const start = performance.now();

    const step = (now) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        rafId = requestAnimationFrame(step);
      } else {
        setIsLoaded(true);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  const handleStart = () => {
    playThunder();
    playClick();
    if (onComplete) onComplete();
  };

  return (
    <AnimatePresence>
      <motion.div
        exit={{ opacity: 0, scale: 1.04 }}
        transition={{ duration: 0.45, ease: 'easeInOut' }}
        className="banner-preserve fixed inset-0 z-50 flex flex-col items-center justify-center bg-void-950 text-white select-none overflow-hidden"
      >
        <div className="absolute inset-0 bg-radial-gradient from-emerald-950/30 via-void-950 to-void-950 pointer-events-none" />

        {/* Pulsing Animated Rune Circle */}
        <div className="relative w-64 h-64 md:w-72 md:h-72 flex items-center justify-center mb-8">
          <div className="absolute inset-0 rounded-full border border-emerald-500/20 animate-spin-slow" />
          <div
            className="absolute inset-4 rounded-full border border-dashed border-gold-500/30 animate-spin"
            style={{ animationDirection: 'reverse', animationDuration: '15s' }}
          />
          <div className="absolute inset-10 rounded-full border border-rune-azure/20 animate-pulse" />

          <div className="flex flex-col items-center justify-center text-center z-10 p-6">
            <Shield className="w-16 h-16 text-gold-400 mb-3 drop-shadow-[0_0_15px_rgba(245,158,11,0.6)]" />
            <h1 className="font-serif text-2xl md:text-3xl font-extrabold tracking-widest bg-gradient-to-r from-gold-400 via-yellow-200 to-amber-500 bg-clip-text text-transparent">
              AETHERIA
            </h1>
            <p className="text-[10px] font-mono text-emerald-400 tracking-[0.3em] uppercase mt-1">
              ERA OF ASCENSION
            </p>
          </div>
        </div>

        {/* Progress Bar & Status */}
        <div className="w-72 md:w-96 flex flex-col items-center gap-3">
          {!isLoaded ? (
            <>
              <div className="w-full h-1.5 bg-void-900 rounded-full overflow-hidden border border-gray-800 p-0.5">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 via-gold-400 to-emerald-400 rounded-full shadow-[0_0_10px_rgba(0,255,157,0.8)] transition-[width] duration-75"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="w-full flex justify-between text-xs font-mono text-gray-400">
                <span className="flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-emerald-400 animate-spin" /> Aligning Rune Matrices...
                </span>
                <span className="text-gold-400 font-bold">{progress}%</span>
              </div>
            </>
          ) : (
            <motion.button
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={handleStart}
              className="px-8 py-3.5 rounded-full bg-gradient-to-r from-gold-500 via-amber-600 to-gold-500 text-void-950 font-serif font-extrabold text-sm tracking-widest uppercase shadow-[0_0_30px_rgba(245,158,11,0.6)] border border-yellow-300 hover:shadow-[0_0_45px_rgba(245,158,11,0.9)] transition-all flex items-center gap-2 cursor-pointer"
            >
              <Volume2 className="w-4 h-4" /> Enter Aetheria
            </motion.button>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
