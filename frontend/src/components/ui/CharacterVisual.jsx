import React, { useState } from 'react';
import { Maximize2, X, Lock } from 'lucide-react';
import { getCharacterMedia } from '../../data/characterMedia.js';

const ICON_SIZE_MAP = {
  xs: 'w-7 h-7 rounded-lg text-xs',
  sm: 'w-10 h-10 rounded-xl text-sm',
  md: 'w-14 h-14 rounded-2xl text-xl',
  lg: 'w-16 h-16 rounded-2xl text-2xl',
  xl: 'w-28 h-28 md:w-36 md:h-36 rounded-3xl text-4xl md:text-5xl',
};

export function CharacterIcon({
  character,
  size = 'md',
  isMasked = false,
  fallbackIcon: FallbackIcon = null,
  className = '',
  eager = false,
}) {
  const media = !isMasked ? getCharacterMedia(character?.id) : null;
  const sizeCls = ICON_SIZE_MAP[size] || ICON_SIZE_MAP.md;
  const gradient = character?.avatarGradient || 'from-slate-700 to-void-950';

  if (media?.icon) {
    return (
      <div
        className={`${sizeCls} overflow-hidden border border-gold-400/45 bg-void-950 shadow-lg shrink-0 relative ${className}`}
      >
        <img
          src={media.icon}
          alt={media.iconAlt || `${character?.name || 'Character'} icon`}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          className="w-full h-full object-cover object-top"
        />
      </div>
    );
  }

  return (
    <div
      className={`${sizeCls} bg-gradient-to-br ${gradient} flex items-center justify-center font-serif font-black text-white shadow-lg shrink-0 border border-white/20 ${className}`}
    >
      {isMasked ? (
        '?'
      ) : FallbackIcon ? (
        <FallbackIcon className="w-1/2 h-1/2 text-white drop-shadow-md" />
      ) : (
        character?.name?.charAt(0) || '?'
      )}
    </div>
  );
}

export function CharacterPortrait({
  character,
  isMasked = false,
  className = '',
}) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const media = !isMasked ? getCharacterMedia(character?.id) : null;

  if (isMasked) {
    return (
      <div
        className={`aspect-[2/3] w-full max-w-[240px] rounded-2xl bg-void-950 border border-red-500/35 flex flex-col items-center justify-center p-4 text-center gap-2 shrink-0 ${className}`}
      >
        <Lock className="w-8 h-8 text-red-400/80" />
        <span className="text-[10px] font-mono uppercase tracking-widest text-red-300/90">
          Portrait Sealed
        </span>
      </div>
    );
  }

  if (!media?.portrait) {
    return (
      <CharacterIcon
        character={character}
        size="xl"
        isMasked={isMasked}
        className={className}
      />
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setLightboxOpen(true)}
        aria-label={`Inspect full portrait of ${character?.name}`}
        className={`group relative aspect-[2/3] w-full max-w-[240px] rounded-2xl overflow-hidden border border-gold-400/50 bg-void-950 shadow-[0_18px_48px_rgba(0,0,0,0.85)] shrink-0 cursor-pointer ${className}`}
      >
        <img
          src={media.portrait}
          alt={media.portraitAlt || `${character?.name} full portrait`}
          loading="eager"
          decoding="async"
          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-void-950/85 border border-gold-500/40 text-[10px] font-mono text-gold-300 opacity-90 group-hover:opacity-100">
          <Maximize2 className="w-3 h-3" /> Full View
        </span>
      </button>

      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-void-950/92 backdrop-blur-md"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative max-w-xl w-full max-h-[90vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close full portrait preview"
              className="absolute -top-3 -right-3 z-10 p-2 rounded-full bg-void-900 border border-gold-500/50 text-gray-200 hover:text-white cursor-pointer shadow-xl"
            >
              <X className="w-4 h-4" />
            </button>
            <img
              src={media.portrait}
              alt={media.portraitAlt || character?.name}
              className="max-h-[82vh] w-auto rounded-2xl border border-gold-400/50 shadow-2xl object-contain"
            />
            <span className="mt-2.5 text-xs font-mono text-gold-300 text-center">
              {character?.name}
            </span>
          </div>
        </div>
      )}
    </>
  );
}
