import React, { useMemo } from 'react';
import {
  CONTINENTS_WITH_AREAS,
  ALL_52_KINGDOMS,
} from '../../data/worldMapData.js';
import {
  projectWorldToRadar,
  WARFARE_DOMAIN_META,
  WAR_ROUTES_DATA,
} from '../../data/wars.js';
import { ERAS_DATA } from '../../data/eras.js';
import {
  Swords,
  Plane,
  Anchor,
  Eye,
  Shield,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  History,
  Sparkles,
} from 'lucide-react';

const DOMAIN_ICONS = {
  siege: Swords,
  land: Shield,
  aerial: Plane,
  naval: Anchor,
  covert: Eye,
};

// Carefully tuned radar watermark coordinates (kept in clean shoulder positions away from pins)
const CONTINENT_LABEL_ANCHORS = {
  kaelros: [18.5, 11.5],
  solaria: [60.5, 12.2],
  ashenfell: [13.5, 42.5],
  nadirah: [43.5, 38.8],
  aethelheim: [88.5, 29.0],
  umbralis: [20.5, 90.0],
  virendra: [67.0, 82.0],
};

function outlineToSvgPath(points = []) {
  if (!points.length) return '';
  return (
    points
      .map(([wx, wz], idx) => {
        const { x, y } = projectWorldToRadar(wx, wz);
        return `${idx === 0 ? 'M' : 'L'} ${x} ${y}`;
      })
      .join(' ') + ' Z'
  );
}

function polylineToSvgPath(points = []) {
  if (!points.length) return '';
  return points
    .map(([wx, wz], idx) => {
      const { x, y } = projectWorldToRadar(wx, wz);
      return `${idx === 0 ? 'M' : 'L'} ${x} ${y}`;
    })
    .join(' ');
}

export function WarRadarMap({
  markers,
  selectedMarker,
  hoveredMarker,
  onSelectMarker,
  onHoverMarker,
  onStepMarker,
  radarLayerMode,
  setRadarLayerMode,
  selectedContinentFilter,
  isLowPerf,
  playHover,
  playClick,
}) {
  const mapGeometry = useMemo(() => {
    return CONTINENTS_WITH_AREAS.map((cont) => {
      const lbl = CONTINENT_LABEL_ANCHORS[cont.id] || [projectWorldToRadar(cont.center[0], cont.center[1]).x, projectWorldToRadar(cont.center[0], cont.center[1]).y];
      return {
        id: cont.id,
        name: cont.name.toUpperCase(),
        accentGlow: cont.accentGlow || '#F59E0B',
        coastPath: outlineToSvgPath(cont.outline),
        islandPaths: (cont.islandOutlines || []).map((isl) => outlineToSvgPath(isl.outline)),
        riverPaths: (cont.rivers || []).map((riv) => polylineToSvgPath(riv)),
        labelPos: { x: lbl[0], y: lbl[1] },
      };
    });
  }, []);

  const capitalDots = useMemo(
    () =>
      ALL_52_KINGDOMS.filter((k) => k.isCapital).map((k) => ({
        id: k.id,
        name: k.capital.split(',')[0],
        continentId: k.continentId,
        ...projectWorldToRadar(k.coords[0], k.coords[1]),
      })),
    []
  );

  const visibleRoutes = useMemo(() => {
    return WAR_ROUTES_DATA.filter((r) => {
      if (radarLayerMode === 'active') return r.mode === 'active';
      if (radarLayerMode === 'historical') return r.mode === 'historical';
      if (radarLayerMode === 'future') return false;
      return true;
    }).filter((r) => {
      if (selectedContinentFilter === 'all') return true;
      return r.fromContinent === selectedContinentFilter || r.toContinent === selectedContinentFilter;
    });
  }, [radarLayerMode, selectedContinentFilter]);

  const selectedIndex = markers.findIndex((m) => m.id === selectedMarker?.id);

  return (
    <div className="banner-preserve rounded-2xl border border-gold-500/25 bg-[#040914] relative min-h-[380px] sm:min-h-[470px] lg:h-[560px] shadow-[0_20px_50px_rgba(0,0,0,0.75)] overflow-hidden select-none flex flex-col justify-between">
      {/* Subtle Cartographic Lat/Lon Grid & Ocean Vignette */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(56, 189, 248, 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(56, 189, 248, 0.14) 1px, transparent 1px)',
          backgroundSize: '10% 12.5%',
        }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,rgba(2,5,12,0.86)_100%)] pointer-events-none" />

      {/* Authoritative SVG Continental Map, Rivers, Invasion Routes & Battle Halos */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full pointer-events-none"
      >
        <defs>
          {Object.entries(WARFARE_DOMAIN_META).map(([key, meta]) => (
            <React.Fragment key={key}>
              <radialGradient id={`war-zone-${key}`}>
                <stop offset="0%" stopColor={meta.hex} stopOpacity="0.34" />
                <stop offset="65%" stopColor={meta.hex} stopOpacity="0.08" />
                <stop offset="100%" stopColor={meta.hex} stopOpacity="0" />
              </radialGradient>
              <marker
                id={`arrow-${key}`}
                viewBox="0 0 6 6"
                refX="5"
                refY="3"
                markerWidth="3.2"
                markerHeight="3.2"
                orient="auto-start-reverse"
              >
                <path d="M 0 0 L 6 3 L 0 6 z" fill={meta.hex} />
              </marker>
            </React.Fragment>
          ))}
        </defs>

        {mapGeometry.map((cont) => {
          const isDimmed = selectedContinentFilter !== 'all' && selectedContinentFilter !== cont.id;
          return (
            <g key={cont.id} opacity={isDimmed ? 0.32 : 1}>
              <path
                d={cont.coastPath}
                fill="rgba(16, 28, 48, 0.82)"
                stroke={cont.accentGlow}
                strokeOpacity={isDimmed ? 0.2 : 0.44}
                strokeWidth="0.28"
              />
              {cont.islandPaths.map((d, i) => (
                <path
                  key={`${cont.id}-isl-${i}`}
                  d={d}
                  fill="rgba(16, 28, 48, 0.78)"
                  stroke={cont.accentGlow}
                  strokeOpacity={0.35}
                  strokeWidth="0.2"
                />
              ))}
              {cont.riverPaths.map((rd, i) => (
                <path
                  key={`${cont.id}-riv-${i}`}
                  d={rd}
                  fill="none"
                  stroke={cont.id === 'ashenfell' ? 'rgba(239,68,68,0.28)' : 'rgba(56,189,248,0.24)'}
                  strokeWidth="0.18"
                />
              ))}
            </g>
          );
        })}

        {capitalDots.map((cap) => (
          <circle
            key={cap.id}
            cx={cap.x}
            cy={cap.y}
            r="0.42"
            fill="#FCD34D"
            opacity="0.42"
          />
        ))}

        {markers.map((m) => {
          const isSel = m.id === selectedMarker?.id;
          return (
            <circle
              key={`halo-${m.id}`}
              cx={m.coords.x}
              cy={m.coords.y}
              r={isSel ? 10.2 : m.isActive ? 6.2 : 4.0}
              fill={`url(#war-zone-${m.category || 'siege'})`}
              opacity={m.isActive ? 1 : isSel ? 0.9 : 0.42}
            />
          );
        })}

        {visibleRoutes.map((route) => {
          const meta = WARFARE_DOMAIN_META[route.category] || WARFARE_DOMAIN_META.siege;
          const midX = (route.from.x + route.to.x) / 2;
          const midY = Math.min(route.from.y, route.to.y) - 6;
          const d = `M ${route.from.x} ${route.from.y} Q ${midX} ${midY} ${route.to.x} ${route.to.y}`;
          const isSelRoute =
            selectedMarker &&
            (selectedMarker.continentId === route.fromContinent ||
              selectedMarker.continentId === route.toContinent);
          return (
            <path
              key={route.id}
              d={d}
              fill="none"
              stroke={meta.hex}
              strokeWidth={isSelRoute ? '0.38' : '0.22'}
              strokeDasharray={route.mode === 'historical' ? '0.8 1.2' : '1.4 0.8'}
              markerEnd={`url(#arrow-${route.category})`}
              opacity={isSelRoute ? 0.78 : 0.34}
            />
          );
        })}
      </svg>

      {/* Non-overlapping Continent Watermarks (positioned in clear upper/coastal shoulders) */}
      {mapGeometry.map((cont) => (
        <span
          key={`lbl-${cont.id}`}
          style={{ left: `${cont.labelPos.x}%`, top: `${cont.labelPos.y}%` }}
          className="absolute -translate-x-1/2 -translate-y-1/2 font-serif text-[8.5px] sm:text-[10px] tracking-[0.22em] text-gold-300/40 font-bold pointer-events-none uppercase whitespace-nowrap z-0"
        >
          {cont.name}
        </span>
      ))}

      {/* Top Overlay Strip */}
      <div className="relative z-30 flex flex-wrap items-center justify-between gap-2 p-3 pointer-events-none">
        <div className="flex flex-wrap items-center gap-2 pointer-events-auto">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-void-950/92 border border-gold-500/35 text-[10px] font-mono text-gray-200 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#10B981]" />
            <span className="text-gold-400 font-bold tracking-wider">WAR RADAR</span>
            <span className="text-gray-400">• {markers.length} Pin{markers.length === 1 ? '' : 's'}</span>
          </div>

          <div className="inline-flex flex-wrap items-center p-0.5 rounded-full bg-void-950/92 border border-gray-800 text-[10px] font-mono backdrop-blur-md">
            {[
              { id: 'all', label: 'All' },
              { id: 'active', label: 'Current (7)' },
              { id: 'historical', label: 'Past History' },
              { id: 'future', label: 'Possible Future' },
            ].map((mode) => (
              <button
                key={mode.id}
                type="button"
                onClick={() => {
                  playClick();
                  setRadarLayerMode(mode.id);
                }}
                className={`px-2.5 py-1 rounded-full cursor-pointer transition-colors ${
                  radarLayerMode === mode.id
                    ? 'bg-gold-500 text-void-950 font-bold'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {mode.label}
              </button>
            ))}
          </div>
        </div>

        {/* Distinct 5-Domain Legend */}
        <div className="hidden md:flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-void-950/92 border border-gray-800 text-[10px] font-mono text-gray-300 backdrop-blur-md pointer-events-auto">
          {Object.entries(WARFARE_DOMAIN_META).map(([key, meta]) => (
            <span key={key} className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: meta.hex }} />
              {meta.label}
            </span>
          ))}
        </div>
      </div>

      {/* Interactive Fixed-Hitbox Battle & Frontline Markers (Zero Layout Shift on Hover!) */}
      {markers.map((marker) => {
        const meta = WARFARE_DOMAIN_META[marker.category] || WARFARE_DOMAIN_META.siege;
        const Icon = DOMAIN_ICONS[marker.category] || Swords;
        const isSelected = selectedMarker?.id === marker.id;
        const isHovered = hoveredMarker?.id === marker.id;
        const era = ERAS_DATA.find((e) => e.id === marker.eraId);

        // Edge-aware tooltip orientation so cards never clip outside Radar borders
        const flipDown = marker.coords.y < 24;
        const alignEdge =
          marker.coords.x < 18
            ? 'left-0 translate-x-0'
            : marker.coords.x > 82
            ? 'right-0 left-auto translate-x-0'
            : 'left-1/2 -translate-x-1/2';

        return (
          <button
            key={marker.id}
            type="button"
            onMouseEnter={() => {
              playHover();
              onHoverMarker(marker);
            }}
            onMouseLeave={() => onHoverMarker(null)}
            onClick={() => {
              playClick();
              onSelectMarker(marker);
            }}
            aria-pressed={isSelected}
            aria-label={`${marker.title} (${meta.label})`}
            style={{
              left: `${marker.coords.x}%`,
              top: `${marker.coords.y}%`,
            }}
            className={`absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center group cursor-pointer focus-visible:outline-none ${
              isHovered ? 'z-50' : isSelected ? 'z-40' : marker.isActive ? 'z-20' : 'z-10'
            }`}
          >
            {marker.isActive && isSelected && !isLowPerf && (
              <span
                className="absolute w-10 h-10 rounded-full animate-ping opacity-30 pointer-events-none"
                style={{ backgroundColor: meta.hex }}
              />
            )}

            {/* Visual Pin Shape: Active Circle vs Historical Diamond vs Prophetic Future Dashed Circle */}
            <div
              className={`flex items-center justify-center transition-transform duration-150 pointer-events-none ${
                marker.isActive
                  ? 'w-7 h-7 rounded-full border-2'
                  : marker.isFuture
                  ? 'w-6 h-6 rounded-full border-2 border-dashed'
                  : 'w-5 h-5 rounded-[4px] border-2 rotate-45'
              } ${isSelected || isHovered ? 'scale-125 border-white shadow-[0_0_16px_rgba(255,255,255,0.45)]' : ''}`}
              style={{
                borderColor: isSelected || isHovered ? '#FFFFFF' : marker.isFuture ? '#C084FC' : meta.hex,
                backgroundColor: isSelected
                  ? meta.hex
                  : marker.isActive
                  ? 'rgba(6, 10, 20, 0.94)'
                  : marker.isFuture
                  ? 'rgba(59, 7, 100, 0.9)'
                  : 'rgba(15, 23, 42, 0.9)',
              }}
            >
              <Icon
                className={`${marker.isActive ? 'w-3.5 h-3.5' : marker.isFuture ? 'w-3 h-3' : 'w-2.5 h-2.5 -rotate-45'} ${
                  isSelected ? 'text-void-950' : 'text-white'
                }`}
              />
            </div>

            {/* Compact Non-Blocking Pill (only Selected or Active Sector Short Code — never overlaps!) */}
            {marker.isActive && !isHovered && !isSelected && (
              <span className="pointer-events-none absolute top-full mt-0.5 left-1/2 -translate-x-1/2 px-1.5 py-0.2 rounded bg-void-950/90 border border-gray-800 text-[8.5px] font-mono font-bold text-gray-200 whitespace-nowrap shadow">
                {marker.code}
              </span>
            )}

            {/* Selected Marker Tag */}
            {isSelected && !isHovered && (
              <div
                className={`pointer-events-none absolute ${
                  flipDown ? 'top-full mt-1.5' : 'bottom-full mb-1.5'
                } ${alignEdge} px-2.5 py-1 rounded-lg bg-void-950/95 border border-gold-400 text-[9.5px] font-mono font-bold text-gold-300 whitespace-nowrap shadow-xl`}
              >
                {marker.code ? `${marker.code} • ` : marker.isFuture ? '[ERA IV] ' : `[${era?.roman || 'HIS'}] `}
                <span className="max-w-[175px] inline-block truncate align-bottom">{marker.title}</span>
              </div>
            )}

            {/* Clean Pointer-Events-None Floating Hover Card (Zero Flicker!) */}
            {isHovered && (
              <div
                className={`pointer-events-none absolute ${
                  flipDown ? 'top-full mt-2' : 'bottom-full mb-2'
                } ${alignEdge} px-3 py-2 rounded-xl bg-void-950/95 border border-gold-400/80 text-left text-[10px] font-mono whitespace-nowrap shadow-2xl min-w-[190px]`}
              >
                <div className="flex items-center justify-between gap-2 text-[9px]">
                  <span className={marker.isActive ? 'text-red-400 font-bold' : marker.isFuture ? 'text-purple-300 font-bold' : 'text-gold-400 font-bold'}>
                    {marker.isActive ? `ACTIVE FRONT (${marker.code})` : marker.isFuture ? 'ERA IV PROPHETIC' : `${era?.roman || 'HIS'} • ${marker.date}`}
                  </span>
                  <span className="text-gray-400">{meta.label}</span>
                </div>
                <div className="text-white font-serif font-bold text-xs mt-0.5 max-w-[230px] truncate">{marker.title}</div>
                <div className="text-emerald-300 text-[9px] mt-0.5">Click pin for full tactical briefing</div>
              </div>
            )}
          </button>
        );
      })}

      {/* Bottom Status & Stepping Bar */}
      <div className="relative z-30 flex items-center justify-between gap-2 p-3 pointer-events-none">
        <div className="flex items-center gap-2 bg-void-950/92 px-3 py-1 rounded-full border border-gray-800 text-[10px] font-mono backdrop-blur-md pointer-events-auto">
          {selectedMarker?.isActive ? (
            <>
              <AlertTriangle className="w-3.5 h-3.5 text-red-400 shrink-0" />
              <span className="text-red-300">ACTIVE 1492 AE COMBAT SECTOR</span>
            </>
          ) : selectedMarker?.isFuture ? (
            <>
              <Sparkles className="w-3.5 h-3.5 text-purple-400 shrink-0" />
              <span className="text-purple-300">ERA IV PROPHETIC SCENARIO</span>
            </>
          ) : (
            <>
              <History className="w-3.5 h-3.5 text-gold-400 shrink-0" />
              <span className="text-gold-300">HISTORICAL ARCHIVE ({selectedMarker?.date || 'Record'})</span>
            </>
          )}
        </div>

        {markers.length > 0 && (
          <div className="flex items-center gap-1.5 bg-void-950/92 px-2 py-1 rounded-full border border-gray-800 backdrop-blur-md pointer-events-auto">
            <button
              type="button"
              onClick={() => onStepMarker(-1)}
              aria-label="Previous Engagement"
              className="p-1 rounded-full text-gray-400 hover:text-gold-400 hover:bg-void-900 cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <span className="text-[10px] font-mono text-gold-400 font-bold px-1">
              {(selectedIndex >= 0 ? selectedIndex : 0) + 1}/{markers.length}
            </span>
            <button
              type="button"
              onClick={() => onStepMarker(1)}
              aria-label="Next Engagement"
              className="p-1 rounded-full text-gray-400 hover:text-gold-400 hover:bg-void-900 cursor-pointer"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
