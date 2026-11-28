import React from 'react';
import { Gallery3DCanvas } from '../3d/Gallery3DCanvas.jsx';
import { Sparkles, MoveHorizontal, Compass } from 'lucide-react';

export function GallerySection() {
  return (
    <section
      id="gallery"
      className="relative py-16 md:py-20 px-4 sm:px-6 lg:px-10 bg-void-900 border-b border-gray-900 overflow-hidden"
    >
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-radial-gradient from-gold-500/5 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[11px] font-mono uppercase tracking-[0.22em] mb-3">
            <Compass className="w-3.5 h-3.5" />
            3D Imperial Archive Codex
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-wide">
            GALLERY OF AETHERIA
          </h2>
          <p className="mt-2.5 text-xs sm:text-sm text-gray-400 font-sans leading-relaxed">
            Inspect high-fidelity 3D artifact cards of fortress cities, arcane firearms, void gates, and primordial leviathans.
          </p>
        </div>

        {/* Medium-Sized 3D Gallery Canvas Wrapper */}
        <div className="banner-preserve bg-void-950/95 rounded-2xl border border-gold-500/30 p-2 sm:p-3 shadow-[0_20px_60px_rgba(0,0,0,0.75)] relative">
          {/* Top Subtle Overlay Hints */}
          <div className="absolute top-3.5 left-3.5 sm:top-4 sm:left-4 z-20 flex items-center gap-1.5 bg-void-900/90 backdrop-blur-md px-3 py-1 rounded-full border border-gold-500/35 text-[10.5px] font-mono text-gold-400 shadow-md">
            <Sparkles className="w-3 h-3 text-gold-400" />
            <span>WebGL 3D Carousel</span>
          </div>

          <div className="hidden sm:flex absolute top-4 right-4 z-20 items-center gap-1.5 bg-void-900/90 backdrop-blur-md px-3 py-1 rounded-full border border-gray-800 text-[10.5px] font-mono text-gray-400 shadow-md">
            <MoveHorizontal className="w-3 h-3 text-emerald-400" />
            <span>Click cards or use ← → keys</span>
          </div>

          <Gallery3DCanvas />
        </div>
      </div>
    </section>
  );
}
