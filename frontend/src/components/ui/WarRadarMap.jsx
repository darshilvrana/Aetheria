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
  Crown,
} from 'lucide-react';

const DOMAIN_ICONS = {
  siege: Swords,
  land: Shield,
  aerial: Plane,
  naval: Anchor,
  covert: Eye,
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
  // Precompute real fractal continental SVG paths, islands, rivers & kingdom dots from worldMapData.js
  const mapGeometry = useMemo(() => {
    return CONTINENTS_WITH_AREAS.map((cont) => {
      const centerRadar = projectWorldToRadar(cont.center[0], cont.center[1]);
      return {
        id: cont.id,
        name: cont.name.toUpperCase(),
        accentGlow: cont.accentGlow || '#F59E0B',
        coastPath: outlineToSvgPath(cont.outline),
        islandPaths: (cont.islandOutlines || []).map((isl) => outlineToSvgPath(isl.outline)),
        riverPaths: (cont.rivers || []).map((riv) => polylineToSvgPath(riv)),
        center: centerRadar,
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

      {/* Authoritative SVG Continental Map, Rivers, Supply/Invasion Routes & Battle Halos */}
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

        {/* Natural 196-point Continental Coastlines, Islands & River Corridors */}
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

        {/* Capital City Reference Dots */}
        {capitalDots.map((cap) => (
          <circle
            key={cap.id}
            cx={cap.x}
            cy={cap.y}
            r="0.45"
            fill="#FCD34D"
            opacity="0.45"
          />
        ))}

        {/* Conflict Halos */}
        {markers.map((m) => {
          const meta = WARFARE_DOMAIN_META[m.category] || WARFARE_DOMAIN_META.siege;
          const isSel = m.id === selectedMarker?.id;
          return (
            <circle
              key={`halo-${m.id}`}
              cx={m.coords.x}
              cy={m.coords.y}
              r={isSel ? 10.5 : m.isActive ? 6.5 : 4.2}
              fill={`url(#war-zone-${m.category || 'siege'})`}
              opacity={m.isActive ? 1 : isSel ? 0.9 : 0.45}
            />
          );
        })}

        {/* Directional Strategic Invasion & Supply Arcs */}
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

      {/* Continent Geographic Labels */}
      {mapGeometry.map((cont) => (
        <span
          key={`lbl-${cont.id}`}
          style={{ left: `${cont.center.x}%`, top: `${cont.center.y}%` }}
          className="absolute -translate-x-1/2 -translate-y-1/2 font-serif text-[8.5px] sm:text-[10px] tracking-[0.22em] text-gold-300/30 font-bold pointer-events-none uppercase whitespace-nowrap"
        >
          {cont.name}
        </span>
      ))}

      {/* Top Overlay Strip: Radar Status + Active/Historical Toggle + Warfare Legend */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 p-3 pointer-events-auto">
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-void-950/92 border border-gold-500/35 text-[10px] font-mono text-gray-200 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#10B981]" />
            <span className="text-gold-400 font-bold tracking-wider">WAR RADAR</span>
            <span className="text-gray-400">• {markers.length} Engagement{markers.length === 1 ? '' : 's'}</span>
          </div>

          <div className="inline-flex items-center p-0.5 rounded-full bg-void-950/92 border border-gray-800 text-[10px] font-mono backdrop-blur-md">
            {[
              { id: 'all', label: 'All (Active + History)' },
              { id: 'active', label: 'Active (7)' },
              { id: 'historical', label: 'Historical' },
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
        <div className="hidden md:flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-void-950/92 border border-gray-800 text-[10px] font-mono text-gray-300 backdrop-blur-md">
          {Object.entries(WARFARE_DOMAIN_META).map(([key, meta]) => (
            <span key={key} className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: meta.hex }} />
              {meta.label}
            </span>
          ))}
        </div>
      </div>

      {/* Interactive Battle & Frontline Markers */}
      {markers.map((marker) => {
        const meta = WARFARE_DOMAIN_META[marker.category] || WARFARE_DOMAIN_META.siege;
        const Icon = DOMAIN_ICONS[marker.category] || Swords;
        const isSelected = selectedMarker?.id === marker.id;
        const isHovered = hoveredMarker?.id === marker.id;
        const era = ERAS_DATA.find((e) => e.id === marker.eraId);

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
            className={`absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer focus-visible:outline-none ${
              isSelected ? 'z-30' : isHovered ? 'z-25' : marker.isActive ? 'z-20' : 'z-10'
            }`}
          >
            <div className="relative flex items-center justify-center">
              {marker.isActive && isSelected && !isLowPerf && (
                <span
                  className="absolute w-10 h-10 rounded-full animate-ping opacity-30"
                  style={{ backgroundColor: meta.hex }}
                />
              )}

              {/* Active = Circular Node; Historical = Rotated Diamond Relic Emblem */}
              <div
                className={`flex items-center justify-center border-2 transition-all duration-200 ${
                  marker.isActive ? 'w-7 h-7 rounded-full' : 'w-5 h-5 rounded-[4px] rotate-45'
                } ${isSelected ? 'scale-125 border-white' : 'group-hover:scale-115'}`}
                style={{
                  borderColor: isSelected ? '#FFFFFF' : meta.hex,
                  backgroundColor: isSelected
                    ? meta.hex
                    : marker.isActive
                    ? 'rgba(6, 10, 20, 0.94)'
                    : 'rgba(15, 23, 42, 0.88)',
                }}
              >
                <Icon
                  className={`${marker.isActive ? 'w-3.5 h-3.5' : 'w-2.5 h-2.5 -rotate-45'} ${
                    isSelected ? 'text-void-950' : 'text-white'
                  }`}
                />
              </div>
            </div>

            {/* Marker Pill (always visible on selected/hovered/active frontlines, compact on historical) */}
            {(isSelected || isHovered || marker.isActive) && (
              <div
                className={`mt-1 px-2 py-0.5 rounded-md border text-[9px] sm:text-[9.5px] font-mono font-semibold whitespace-nowrap transition-all shadow-lg ${
                  isSelected
                    ? 'bg-void-950 text-gold-300 border-gold-400'
                    : 'bg-void-950/92 text-gray-200 border-gray-800 group-hover:border-gold-500/50'
                }`}
              >
                {marker.code ? (
                  <span className="text-red-400 mr-1 font-bold">{marker.code}</span>
                ) : (
                  <span className="text-gold-400 mr-1 font-bold">[{era?.roman || 'HIS'}]</span>
                )}
                <span className="max-w-[140px] truncate inline-block align-bottom">{marker.title}</span>
              </div>
            )}

            {/* Detailed Floating Hover Tooltip */}
            {isHovered && !isSelected && (
              <div className="hidden sm:block absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1.5 rounded-lg bg-void-950/95 border border-gold-500/50 text-left text-[10px] font-mono whitespace-nowrap shadow-2xl pointer-events-none z-40">
                <div className="text-gold-400 font-bold">{marker.isActive ? 'ACTIVE 1492 AE FRONT' : `HISTORICAL BATTLE • ${marker.date}`}</div>
                <div className="text-white font-serif font-bold text-xs">{marker.title}</div>
                <div className="text-gray-400">{meta.label} Warfare • Click to Inspect</div>
              </div>
            )}
          </button>
        );
      })}

      {/* Bottom Status & Quick Stepping Bar */}
      <div className="relative z-20 flex items-center justify-between gap-2 p-3 pointer-events-auto">
        <div className="flex items-center gap-2 bg-void-950/92 px-3 py-1 rounded-full border border-red-500/35 text-[10px] font-mono text-red-300 backdrop-blur-md">
          {selectedMarker?.isActive ? (
            <>
              <AlertTriangle className="w-3.5 h-3.5 text-red-400 shrink-0" />
              <span>ACTIVE 1492 AE COMBAT SECTOR</span>
            </>
          ) : (
            <>
              <History className="w-3.5 h-3.5 text-gold-400 shrink-0" />
              <span className="text-gold-300">HISTORICAL ARCHIVE RECORD ({selectedMarker?.date})</span>
            </>
          )}
        </div>

        {markers.length > 0 && (
          <div className="flex items-center gap-1.5 bg-void-950/92 px-2 py-1 rounded-full border border-gray-800 backdrop-blur-md">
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
