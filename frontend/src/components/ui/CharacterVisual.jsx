import React, { useEffect, useState } from 'react';
import { Maximize2, X, Lock, Unlock, ShieldAlert, Clock } from 'lucide-react';
import { getCharacterMedia } from '../../data/characterMedia.js';
import { getPowerClassification } from '../../data/powerSystem.js';

const ICON_SIZE_MAP = {
  xs: 'w-7 h-7 rounded-lg text-xs',
  sm: 'w-10 h-10 rounded-xl text-sm',
  md: 'w-14 h-14 rounded-2xl text-xl',
  lg: 'w-16 h-16 rounded-2xl text-2xl',
  xl: 'w-28 h-28 md:w-36 md:h-36 rounded-3xl text-4xl md:text-5xl',
};

export function getDossierClassificationStamp(powerLevel = 0) {
  const lv = Number(powerLevel) || 0;
  if (lv === 999) {
    return {
      label: 'ABSOLUTE APEX',
      badgeClass: 'bg-amber-400/20 border-amber-300/65 text-amber-200',
    };
  }
  if (lv >= 900) {
    return {
      label: 'PRIMORDIAL',
      badgeClass: 'bg-rose-500/20 border-rose-400/60 text-rose-200',
    };
  }
  if (lv >= 700) {
    return {
      label: 'GOD',
      badgeClass: 'bg-purple-500/20 border-purple-400/60 text-purple-200',
    };
  }
  if (lv >= 450) {
    return {
      label: 'DEMIGOD',
      badgeClass: 'bg-indigo-500/20 border-indigo-400/60 text-indigo-200',
    };
  }
  if (lv >= 250) {
    return {
      label: 'SAINT',
      badgeClass: 'bg-sky-500/20 border-sky-400/60 text-sky-200',
    };
  }
  if (lv >= 101) {
    return {
      label: 'EMPEROR',
      badgeClass: 'bg-orange-500/20 border-orange-400/60 text-orange-200',
    };
  }
  if (lv >= 65) {
    return {
      label: 'SOVEREIGN',
      badgeClass: 'bg-gold-500/20 border-gold-400/60 text-gold-200',
    };
  }
  return {
    label: 'MORTAL',
    badgeClass: 'bg-emerald-500/20 border-emerald-400/60 text-emerald-200',
  };
}

export function CharacterIcon({
  character,
  size = 'md',
  shape = 'square',
  isMasked = false,
  fallbackIcon: FallbackIcon = null,
  className = '',
  eager = false,
}) {
  const media = !isMasked ? getCharacterMedia(character?.id) : null;
  const sizeCls = ICON_SIZE_MAP[size] || ICON_SIZE_MAP.md;
  const shapeCls = shape === 'circle' ? '!rounded-full' : '';
  const gradient = character?.avatarGradient || 'from-slate-700 to-void-950';

  if (media?.icon) {
    return (
      <div
        className={`${sizeCls} ${shapeCls} aspect-square overflow-hidden border border-gold-400/50 bg-void-950 shadow-lg shrink-0 relative group-hover:border-gold-300 transition-colors ${className}`}
      >
        <img
          src={media.icon}
          alt={media.iconAlt || `${character?.name || 'Character'} icon`}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
        />
      </div>
    );
  }

  return (
    <div
      className={`${sizeCls} ${shapeCls} aspect-square bg-gradient-to-br ${gradient} flex items-center justify-center font-serif font-black text-white shadow-lg shrink-0 border border-white/20 ${className}`}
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
  onDecrypt = null,
  className = '',
}) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const media = !isMasked ? getCharacterMedia(character?.id) : null;
  const stamp = getDossierClassificationStamp(character?.powerLevel);
  const powerInfo = character?.powerLevel !== undefined ? getPowerClassification(character.powerLevel) : null;

  useEffect(() => {
    if (!lightboxOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxOpen]);

  if (isMasked) {
    return (
      <div
        className={`relative aspect-[2/3] w-full max-w-[300px] sm:max-w-[320px] mx-auto rounded-2xl bg-void-950 border border-rose-500/40 flex flex-col items-center justify-center p-6 text-center gap-3 shrink-0 overflow-hidden shadow-2xl ${className}`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(244,63,94,0.12)_0,transparent_70%)]" />
        <span className="relative z-10 px-2.5 py-0.5 rounded border border-rose-500/45 bg-rose-500/15 text-[10px] font-mono uppercase tracking-[0.2em] text-rose-300 font-bold">
          CLASSIFIED RECORD
        </span>
        <div className="relative z-10 w-16 h-16 rounded-2xl bg-void-900 border border-rose-500/35 flex items-center justify-center">
          <Lock className="w-7 h-7 text-rose-400" />
        </div>
        <div className="relative z-10 space-y-1">
          <p className="font-serif font-bold text-sm text-white">Visual Identity Sealed</p>
          <p className="text-[11px] font-mono text-gray-400 leading-relaxed">
            Clearance required to view {character?.powerLevel ? 'transcendent' : 'restricted'} artwork.
          </p>
        </div>
        {onDecrypt && (
          <button
            type="button"
            onClick={onDecrypt}
            className="relative z-10 mt-1 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-500/20 border border-rose-400/50 text-rose-200 hover:bg-rose-500 hover:text-white font-mono text-xs uppercase font-bold transition-colors cursor-pointer"
          >
            <Unlock className="w-3.5 h-3.5" /> Decrypt Portrait
          </button>
        )}
      </div>
    );
  }

  if (!media?.portrait) {
    const gradient = character?.avatarGradient || 'from-slate-800 via-void-900 to-void-950';
    return (
      <div
        className={`relative aspect-[2/3] w-full max-w-[300px] sm:max-w-[320px] mx-auto rounded-2xl bg-void-950 border border-gold-500/30 flex flex-col justify-between p-5 shrink-0 overflow-hidden shadow-2xl ${className}`}
      >
        <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-20`} />
        <div className="relative z-10 flex items-center justify-between gap-2">
          <span className={`px-2 py-0.5 rounded border text-[9.5px] font-mono font-bold tracking-widest ${stamp.badgeClass}`}>
            {stamp.label}
          </span>
          <span className="text-[10px] font-mono text-gray-400">
            {character?.id?.toUpperCase()}
          </span>
        </div>

        <div className="relative z-10 flex flex-col items-center text-center gap-3 my-auto">
          <CharacterIcon character={character} size="xl" />
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-void-900/90 border border-amber-500/35 text-[10.5px] font-mono text-amber-300">
            <Clock className="w-3 h-3" /> Full-Body Artwork Pending
          </div>
          <p className="text-[11px] font-sans text-gray-400 max-w-[210px] leading-snug">
            Assigned slot: <span className="font-mono text-gray-300 break-all">{media?.slug || character?.id}</span>
          </p>
        </div>

        <div className="relative z-10 pt-3 border-t border-gray-800/80 flex items-center justify-between text-[10.5px] font-mono">
          <span style={{ color: powerInfo?.badgeColor || '#F59E0B' }} className="font-bold truncate">
            {powerInfo?.classification || 'Canon Record'}
          </span>
          <span className="text-gold-300 font-bold shrink-0">Lv {character?.powerLevel}</span>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className={`relative w-full max-w-[300px] sm:max-w-[320px] mx-auto shrink-0 ${className}`}>
        {/* Atmospheric glow behind portrait */}
        <div
          aria-hidden="true"
          className={`absolute -inset-2 rounded-3xl bg-gradient-to-br ${
            character?.avatarGradient || 'from-gold-500/20 to-emerald-500/15'
          } opacity-25 blur-xl pointer-events-none`}
        />

        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label={`Inspect full-screen artwork of ${character?.name}`}
          className="group relative block w-full aspect-[2/3] rounded-2xl overflow-hidden border border-gold-400/50 bg-void-950 shadow-[0_20px_54px_rgba(0,0,0,0.9)] cursor-pointer text-left"
        >
          <img
            src={media.portrait}
            alt={media.portraitAlt || `${character?.name} full-body artwork`}
            loading="eager"
            decoding="async"
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />

          {/* Subtle gradient scrims & intelligence reticle corners */}
          <div className="absolute inset-0 bg-gradient-to-t from-void-950/90 via-transparent to-void-950/45 pointer-events-none" />
          <span aria-hidden="true" className="absolute top-2.5 left-2.5 w-3 h-3 border-t-2 border-l-2 border-gold-400/80 pointer-events-none" />
          <span aria-hidden="true" className="absolute top-2.5 right-2.5 w-3 h-3 border-t-2 border-r-2 border-gold-400/80 pointer-events-none" />
          <span aria-hidden="true" className="absolute bottom-2.5 left-2.5 w-3 h-3 border-b-2 border-l-2 border-emerald-400/80 pointer-events-none" />
          <span aria-hidden="true" className="absolute bottom-2.5 right-2.5 w-3 h-3 border-b-2 border-r-2 border-emerald-400/80 pointer-events-none" />

          {/* Top classification stamp */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
            <span className={`px-2.5 py-0.5 rounded border backdrop-blur-md text-[10px] font-mono font-bold tracking-widest ${stamp.badgeClass}`}>
              {stamp.label}
            </span>
            <span className="px-2 py-0.5 rounded bg-void-950/80 border border-gray-700/80 text-[10px] font-mono text-gray-300 backdrop-blur-md">
              Lv {character?.powerLevel}
            </span>
          </div>

          {/* Bottom power classification & enlarge cue */}
          <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2">
            <div className="min-w-0">
              <span
                className="text-[10.5px] font-mono font-bold block truncate"
                style={{ color: powerInfo?.badgeColor || '#FBBF24' }}
              >
                {powerInfo?.classification || stamp.label}
              </span>
              <span className="text-[10px] font-mono text-gray-300 truncate block">
                {media.category?.replace('_', ' ').toUpperCase()} DOSSIER
              </span>
            </div>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-void-950/85 border border-gold-500/45 text-[10px] font-mono text-gold-300 shrink-0 group-hover:bg-gold-500 group-hover:text-void-950 transition-colors">
              <Maximize2 className="w-3 h-3" /> Enlarge
            </span>
          </div>
        </button>
      </div>

      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-void-950/95 backdrop-blur-lg"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative max-w-2xl w-full flex flex-col items-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close full-screen character artwork"
              className="absolute -top-2 right-0 sm:-right-4 z-10 p-2.5 rounded-full bg-void-900 border border-gold-500/50 text-gray-200 hover:text-white cursor-pointer shadow-2xl"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={media.portrait}
              alt={media.portraitAlt || character?.name}
              className="max-h-[82vh] w-auto rounded-2xl border border-gold-400/55 shadow-[0_24px_90px_rgba(0,0,0,0.95)] object-contain"
            />
            <div className="flex items-center gap-3 px-4 py-2 rounded-xl bg-void-900/90 border border-gray-800 text-xs font-mono">
              <CharacterIcon character={character} size="xs" />
              <span className="text-white font-bold">{character?.name}</span>
              <span className={`px-2 py-0.5 rounded border text-[10px] ${stamp.badgeClass}`}>
                {stamp.label} • Lv {character?.powerLevel}
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
