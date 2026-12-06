import React, { useEffect, useState } from 'react';
import {
  Sword,
  Shield,
  Crown,
  Sparkles,
  KeyRound,
  Compass,
  Skull,
  Flame,
  Crosshair,
  Hammer,
  Maximize2,
  X,
  Clock,
  Wand2,
} from 'lucide-react';
import { getReliquaryMedia } from '../../data/reliquaryMedia.js';
import { ARTIFACT_TIER_BY_ID } from '../../data/artifactsSchema.js';

const THUMB_SIZE_MAP = {
  xs: 'w-7 h-7 rounded-lg',
  sm: 'w-10 h-10 rounded-xl',
  md: 'w-14 h-14 rounded-xl',
  lg: 'w-20 h-20 rounded-2xl',
};

const TIER_GLOW_MAP = {
  mortal: 'from-slate-600/20 via-void-900 to-void-950 border-slate-500/35',
  'enhanced-mortal': 'from-emerald-500/20 via-void-900 to-void-950 border-emerald-500/40',
  sovereign: 'from-amber-500/25 via-void-900 to-void-950 border-amber-500/45',
  emperor: 'from-purple-500/25 via-void-900 to-void-950 border-purple-500/45',
  saint: 'from-sky-500/25 via-void-900 to-void-950 border-sky-500/45',
  demigod: 'from-orange-500/25 via-void-900 to-void-950 border-orange-500/45',
  god: 'from-rose-500/25 via-void-900 to-void-950 border-rose-500/45',
  'primordial-absolute': 'from-gold-400/30 via-emerald-950/50 to-void-950 border-gold-400/60',
};

function resolveArtifactGlyphIcon(artifact) {
  const folder = getReliquaryMedia(artifact?.id)?.folder || '';
  const type = `${artifact?.typeCategory || ''} ${artifact?.name || ''}`.toLowerCase();

  if (folder === 'royal-regalia' || type.includes('crown') || type.includes('regalia')) return Crown;
  if (folder === 'cathedral-relics' || type.includes('sacred') || type.includes('cathedral')) return KeyRound;
  if (folder === 'runepunk-instruments' || type.includes('rune weapon')) return Compass;
  if (folder === 'cursed-relics' || type.includes('sealed')) return Skull;
  if (folder === 'primordial-relics' || type.includes('primordial')) return Sparkles;
  if (folder === 'divine-relics' || type.includes('creation')) return Flame;
  if (folder === 'weapons/shields' || type.includes('shield') || type.includes('armour')) return Shield;
  if (folder === 'weapons/bows' || type.includes('bow') || type.includes('ranged')) return Crosshair;
  if (folder === 'weapons/axes') return Hammer;
  if (type.includes('staff') || type.includes('wand')) return Wand2;
  return Sword;
}

export function ArtifactThumbnail({
  artifact,
  size = 'md',
  variant = 'icon', // 'icon' | 'card'
  className = '',
  eager = false,
}) {
  const media = getReliquaryMedia(artifact?.id);
  const tierMeta = ARTIFACT_TIER_BY_ID[artifact?.tierId];
  const tierSurface = TIER_GLOW_MAP[artifact?.tierId] || TIER_GLOW_MAP.mortal;
  const GlyphIcon = resolveArtifactGlyphIcon(artifact);
  const src = media?.thumbUrl || media?.primaryUrl;

  if (variant === 'card') {
    if (src) {
      return (
        <div
          className={`relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-void-950 border border-gold-500/35 shadow-inner group ${className}`}
        >
          <img
            src={src}
            alt={media?.alt || artifact?.name || 'Reliquary artifact'}
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
            className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-void-950/75 via-transparent to-void-950/25 pointer-events-none" />
          <span
            className="absolute bottom-2 left-2.5 px-2 py-0.5 rounded bg-void-950/85 border border-gold-500/40 text-[9.5px] font-mono text-gold-300 backdrop-blur-md"
          >
            {tierMeta?.shortName || `Tier ${artifact?.tierNumber || ''}`}
          </span>
        </div>
      );
    }

    return (
      <div
        className={`relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-gradient-to-br ${tierSurface} border flex flex-col items-center justify-center p-4 text-center gap-2 ${className}`}
      >
        <div
          className="w-12 h-12 rounded-2xl bg-void-950/85 border border-white/15 flex items-center justify-center shadow-lg"
          style={{ color: tierMeta?.accentColor || '#F59E0B' }}
        >
          <GlyphIcon className="w-6 h-6" />
        </div>
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-void-950/85 border border-gray-800 text-[9.5px] font-mono text-gray-400">
          <Clock className="w-2.5 h-2.5 text-amber-400" /> Visual Pending
        </span>
      </div>
    );
  }

  const sizeCls = THUMB_SIZE_MAP[size] || THUMB_SIZE_MAP.md;

  if (src) {
    return (
      <div
        className={`${sizeCls} aspect-square overflow-hidden border border-gold-400/45 bg-void-950 shadow-md shrink-0 ${className}`}
      >
        <img
          src={src}
          alt={media?.alt || artifact?.name || 'Artifact thumbnail'}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          className="w-full h-full object-cover object-center"
        />
      </div>
    );
  }

  return (
    <div
      className={`${sizeCls} aspect-square bg-gradient-to-br ${tierSurface} border flex items-center justify-center shrink-0 shadow-md ${className}`}
      style={{ color: tierMeta?.accentColor || '#F59E0B' }}
      title={`${artifact?.name || 'Relic'} — Artwork pending`}
    >
      <GlyphIcon className="w-1/2 h-1/2" />
    </div>
  );
}

export function ArtifactArtwork({ artifact, className = '' }) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const media = getReliquaryMedia(artifact?.id);
  const tierMeta = ARTIFACT_TIER_BY_ID[artifact?.tierId];
  const tierSurface = TIER_GLOW_MAP[artifact?.tierId] || TIER_GLOW_MAP.mortal;
  const GlyphIcon = resolveArtifactGlyphIcon(artifact);

  useEffect(() => {
    if (!lightboxOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxOpen]);

  if (!media?.primaryUrl) {
    return (
      <div
        className={`relative aspect-square w-full max-w-[340px] mx-auto rounded-2xl bg-gradient-to-br ${tierSurface} border flex flex-col justify-between p-5 shrink-0 overflow-hidden shadow-2xl ${className}`}
      >
        <div className="flex items-center justify-between gap-2 text-[10px] font-mono">
          <span className={`px-2 py-0.5 rounded border font-bold uppercase ${tierMeta?.badgeClass || 'bg-gold-500/15 text-gold-300 border-gold-500/40'}`}>
            TIER {artifact?.tierNumber} • {tierMeta?.shortName || 'RELIC'}
          </span>
          <span className="text-gray-400">{artifact?.conditionStatus}</span>
        </div>

        <div className="flex flex-col items-center text-center gap-3 my-auto">
          <div
            className="w-20 h-20 rounded-3xl bg-void-950/90 border border-gold-500/35 flex items-center justify-center shadow-xl"
            style={{ color: tierMeta?.accentColor || '#F59E0B' }}
          >
            <GlyphIcon className="w-10 h-10" />
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-void-950/90 border border-amber-500/35 text-[10.5px] font-mono text-amber-300">
            <Clock className="w-3 h-3" /> Relic Illustration Pending
          </div>
          <p className="text-[11px] font-sans text-gray-400 max-w-[230px] leading-snug">
            Archive Slot:{' '}
            <span className="font-mono text-gray-300 break-all">
              {media?.folder || 'reliquary'}/{media?.slug || artifact?.id}
            </span>
          </p>
        </div>

        <div className="pt-3 border-t border-gray-800/80 flex items-center justify-between text-[10.5px] font-mono">
          <span className="text-emerald-300 font-bold truncate">{artifact?.elementalAffinity || 'Canonical Steel'}</span>
          <span className="text-gold-300 font-bold shrink-0">Lv {artifact?.powerLevel}</span>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className={`relative w-full max-w-[340px] mx-auto shrink-0 ${className}`}>
        <div
          aria-hidden="true"
          className={`absolute -inset-2 rounded-3xl bg-gradient-to-br ${tierSurface} opacity-35 blur-xl pointer-events-none`}
        />

        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label={`Inspect high-resolution artwork of ${artifact?.name}`}
          className="group relative block w-full aspect-square rounded-2xl overflow-hidden border border-gold-400/50 bg-void-950 shadow-[0_20px_54px_rgba(0,0,0,0.9)] cursor-pointer text-left"
        >
          <img
            src={media.primaryUrl}
            alt={media.alt || `${artifact?.name} relic concept art`}
            loading="eager"
            decoding="async"
            className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-void-950/90 via-transparent to-void-950/40 pointer-events-none" />
          <span aria-hidden="true" className="absolute top-2.5 left-2.5 w-3 h-3 border-t-2 border-l-2 border-gold-400/80 pointer-events-none" />
          <span aria-hidden="true" className="absolute top-2.5 right-2.5 w-3 h-3 border-t-2 border-r-2 border-gold-400/80 pointer-events-none" />
          <span aria-hidden="true" className="absolute bottom-2.5 left-2.5 w-3 h-3 border-b-2 border-l-2 border-emerald-400/80 pointer-events-none" />
          <span aria-hidden="true" className="absolute bottom-2.5 right-2.5 w-3 h-3 border-b-2 border-r-2 border-emerald-400/80 pointer-events-none" />

          <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
            <span className={`px-2.5 py-0.5 rounded border backdrop-blur-md text-[10px] font-mono font-bold tracking-widest ${tierMeta?.badgeClass || 'bg-gold-500/20 text-gold-200 border-gold-400/60'}`}>
              TIER {artifact?.tierNumber}
            </span>
            <span className="px-2 py-0.5 rounded bg-void-950/80 border border-gray-700/80 text-[10px] font-mono text-gold-300 backdrop-blur-md">
              Lv {artifact?.powerLevel} • {artifact?.conditionStatus}
            </span>
          </div>

          <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2">
            <div className="min-w-0">
              <span className="text-[10.5px] font-mono font-bold text-emerald-300 block truncate">
                {artifact?.classification}
              </span>
              <span className="text-[10px] font-mono text-gray-300 truncate block">
                {artifact?.typeCategory}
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
            className="relative max-w-3xl w-full flex flex-col items-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close high-resolution relic artwork"
              className="absolute -top-2 right-0 sm:-right-4 z-10 p-2.5 rounded-full bg-void-900 border border-gold-500/50 text-gray-200 hover:text-white cursor-pointer shadow-2xl"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={media.primaryUrl}
              alt={media.alt || artifact?.name}
              className="max-h-[82vh] w-auto rounded-2xl border border-gold-400/55 shadow-[0_24px_90px_rgba(0,0,0,0.95)] object-contain"
            />
            <div className="flex flex-wrap items-center justify-center gap-3 px-4 py-2 rounded-xl bg-void-900/90 border border-gray-800 text-xs font-mono">
              <ArtifactThumbnail artifact={artifact} size="xs" />
              <span className="text-white font-bold">{artifact?.name}</span>
              <span className="px-2 py-0.5 rounded border border-gold-500/40 text-gold-300 text-[10px]">
                Tier {artifact?.tierNumber} • Lv {artifact?.powerLevel} • {artifact?.conditionStatus}
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
