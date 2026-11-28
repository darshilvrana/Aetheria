import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Compass, Swords, Sparkles, ChevronDown, Eye, Map } from 'lucide-react';
import { useAudioContext } from '../../context/AudioContext.jsx';

export function HeroOverlay({ isInspecting = false }) {
  const { playHover, playClick } = useAudioContext();
  const [isMapFocused, setIsMapFocused] = useState(false);

  const showIntroCard = !isMapFocused && !isInspecting;

  return (
    <div className="absolute inset-0 w-full h-full flex flex-col justify-between px-4 md:px-10 pt-[84px] pb-3 z-20 pointer-events-none select-none">
      {/* Top-Right Action Button (aligned cleanly beside Layers button at right-4) */}
      <div className="absolute top-[84px] right-[66px] sm:right-[118px] z-30 pointer-events-auto">
        <button
          type="button"
          onClick={() => {
            playClick();
            setIsMapFocused((prev) => !prev);
          }}
          aria-label={isMapFocused ? 'Show Title and Lore Overlay' : 'Focus 3D Map'}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-void-950/92 border border-gold-500/40 text-gold-400 hover:text-white hover:bg-gold-500/20 text-xs font-mono backdrop-blur-md shadow-lg transition-all cursor-pointer"
          title={isMapFocused ? 'Show Title & Lore Overlay' : 'Focus 3D Map (Minimize Overlay)'}
        >
          {isMapFocused ? (
            <>
              <Eye className="w-3.5 h-3.5 text-emerald-400" />
              <span className="hidden sm:inline">Show Info</span>
            </>
          ) : (
            <>
              <Map className="w-3.5 h-3.5 text-gold-400" />
              <span className="hidden sm:inline">Focus Map</span>
            </>
          )}
        </button>
      </div>

      {/* Compact Upper Hero Card positioned cleanly over the northern ocean horizon */}
      <AnimatePresence>
        {showIntroCard && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            className="max-w-lg mx-auto w-full text-center mt-12 sm:mt-2 mb-auto pointer-events-none"
          >
            <div className="px-4 py-3.5 sm:px-5 sm:py-4 rounded-2xl bg-void-950/88 border border-gold-500/35 backdrop-blur-xl shadow-[0_14px_42px_rgba(0,0,0,0.85)] pointer-events-auto transition-all">
              {/* Tagline */}
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-void-900/90 border border-gold-500/30 text-gold-400 font-mono text-[9px] uppercase tracking-wider mb-1.5">
                <Sparkles className="w-2.5 h-2.5 text-emerald-400" />
                <span>7 Continents • 52 Sovereign Kingdoms • Warpunk</span>
              </div>

              {/* Title & Subtitle */}
              <h1 className="font-serif text-xl sm:text-2xl md:text-3xl font-black tracking-tight text-white leading-none drop-shadow-md">
                ONEWAR
                <span className="block text-sm sm:text-base md:text-lg font-extrabold bg-gradient-to-r from-gold-400 via-amber-200 to-gold-500 bg-clip-text text-transparent mt-0.5">
                  AETHERIA ERA OF ASCENSION
                </span>
              </h1>

              <p className="mt-1.5 text-[11px] sm:text-xs text-gray-300 font-sans leading-relaxed max-w-md mx-auto">
                7 sovereign continents with realistic coastlines, tectonic ranges, and 52 kingdoms battling for global supremacy.
              </p>

              {/* Quick Action Navigation CTAs */}
              <div className="mt-2.5 flex flex-wrap items-center justify-center gap-2">
                <Link
                  to="/kingdoms"
                  onMouseEnter={playHover}
                  onClick={playClick}
                  className="px-3 py-1.5 rounded-full bg-gradient-to-r from-gold-500 via-amber-600 to-gold-500 text-void-950 font-serif font-black text-[10.5px] tracking-wider uppercase shadow-[0_0_15px_rgba(245,158,11,0.38)] border border-yellow-300 hover:scale-105 transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <Compass className="w-3 h-3" /> 52 Kingdoms
                </Link>

                <Link
                  to="/supremes"
                  onMouseEnter={playHover}
                  onClick={playClick}
                  className="px-3 py-1.5 rounded-full bg-void-950/90 border border-gray-700 text-gray-200 font-serif font-bold text-[10.5px] tracking-wider uppercase backdrop-blur-md hover:border-gold-500/60 hover:text-gold-400 hover:scale-105 transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <Swords className="w-3 h-3 text-gold-400" /> Supremes
                </Link>

                <Link
                  to="/chapters"
                  onMouseEnter={playHover}
                  onClick={playClick}
                  className="px-3 py-1.5 rounded-full bg-void-950/90 border border-gray-700 text-gray-200 font-serif font-bold text-[10.5px] tracking-wider uppercase backdrop-blur-md hover:border-gold-500/60 hover:text-gold-400 hover:scale-105 transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <BookOpen className="w-3 h-3" /> Read Novel
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Scroll Cue - Positioned cleanly above the 7-continent dock */}
      <motion.div
        animate={{ y: [0, 3, 0] }}
        transition={{ duration: 2.2, repeat: Infinity }}
        className="max-w-7xl mx-auto w-full flex flex-col items-center gap-0.5 text-center pointer-events-none mt-auto mb-[52px] sm:mb-[56px]"
      >
        <span className="text-[9px] font-mono text-gray-400 uppercase tracking-widest bg-void-950/85 px-2.5 py-0.5 rounded-full border border-gray-800 backdrop-blur-sm shadow">
          Scroll To Descend Into Realm
        </span>
        <ChevronDown className="w-3 h-3 text-gold-400" />
      </motion.div>
    </div>
  );
}
