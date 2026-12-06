import React, { useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { resolveWarDossier } from '../data/worldGraph.js';
import { WARS_DATA, WARFARE_DOMAIN_META, projectWorldToRadar } from '../data/wars.js';
import { CONTINENTS_WITH_AREAS } from '../data/worldMapData.js';
import { getContinentName } from '../data/continents.js';
import { useAudioContext } from '../context/AudioContext.jsx';
import { SaveToLibraryButton } from '../components/ui/SaveToLibraryButton.jsx';
import { CharacterIcon } from '../components/ui/CharacterVisual.jsx';
import { ArtifactThumbnail } from '../components/ui/ArtifactVisual.jsx';
import {
  ArrowLeft,
  Crown,
  Swords,
  Clock,
  MapPin,
  Users,
  Sword,
  Sparkles,
  BookOpen,
  ScrollText,
  Skull,
  Target,
  Building2,
  AlertTriangle,
  Radio,
  History,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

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

export function WarDetailsPage() {
  const { id } = useParams();
  const { playClick } = useAudioContext();
  const dossier = useMemo(() => resolveWarDossier(id), [id]);

  const orderedWars = useMemo(
    () => [...WARS_DATA].sort((a, b) => a.sortOrder - b.sortOrder),
    []
  );

  useEffect(() => {
    if (dossier?.war) {
      document.title = `${dossier.war.name} | War Dossier — Aetheria`;
    } else {
      document.title = 'War Record Not Found | Aetheria';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [dossier]);

  if (!dossier) {
    return (
      <main className="min-h-screen bg-void-950 text-white pt-32 pb-20 px-4 text-center">
        <div className="max-w-md mx-auto p-8 rounded-2xl bg-void-900 border border-gray-800 space-y-4">
          <Swords className="w-12 h-12 text-red-400 mx-auto" />
          <h1 className="font-serif text-2xl font-bold">War Archive Record Not Found</h1>
          <p className="text-xs text-gray-400">
            No conflict matching "{id}" exists inside Aetheria’s historical ledger.
          </p>
          <Link
            to="/wars"
            onClick={playClick}
            className="inline-block px-6 py-2.5 rounded-full bg-gold-500 text-void-950 font-serif font-bold text-xs uppercase"
          >
            Return to Wars &amp; Radar
          </Link>
        </div>
      </main>
    );
  }

  const {
    war,
    era,
    continents,
    kingdoms,
    empires,
    commanders,
    runes,
    artifacts,
    battles,
    frontlines,
    timelineEvents,
    chapters,
  } = dossier;

  const curIdx = orderedWars.findIndex((w) => w.id === war.id);
  const prevWar = curIdx > 0 ? orderedWars[curIdx - 1] : null;
  const nextWar = curIdx >= 0 && curIdx < orderedWars.length - 1 ? orderedWars[curIdx + 1] : null;

  const warMarkers = [
    ...frontlines.map((f) => ({
      id: f.id,
      title: f.region,
      date: f.date,
      category: f.category,
      isActive: true,
      coords: f.coords,
    })),
    ...battles.map((b) => ({
      id: b.id,
      title: b.name,
      date: b.date,
      category: b.category,
      isActive: false,
      isFuture: war.eraId === 'ascension',
      coords: b.coords,
    })),
  ];

  const isFuture = war.eraId === 'ascension';
  const timelineHorizonLabel = war.isActive
    ? 'Current Active Conflict (1492 AE)'
    : isFuture
    ? 'Possible Future Conflict (Era IV Horizon)'
    : 'Past Historical Conflict';

  return (
    <main className="min-h-screen bg-void-950 text-white pt-24 pb-24 px-4 md:px-10">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Top Breadcrumb Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/wars"
            onClick={playClick}
            className="inline-flex items-center gap-2 text-xs font-mono text-gray-400 hover:text-gold-400 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Wars Archive &amp; War Radar
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            <SaveToLibraryButton
              itemType="lore"
              itemId={`war:${war.id}`}
              title={war.name}
              subtitle={`${era ? era.roman : war.eraId} • ${war.startDate} – ${war.endDate}`}
              href={`/wars/${war.id}`}
            />
            <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-void-900 border border-gray-800 text-gold-300 font-bold">
              {timelineHorizonLabel}
            </span>
          </div>
        </div>

        {/* Hero Conflict Chronicle Card */}
        <div
          className={`p-6 md:p-10 rounded-3xl bg-void-900 border shadow-2xl space-y-5 ${
            war.isActive
              ? 'border-red-500/45'
              : isFuture
              ? 'border-purple-500/45'
              : 'border-gold-500/35'
          }`}
        >
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
            <span className="px-3 py-1 rounded-full bg-gold-500/15 border border-gold-500/40 text-gold-300 font-bold">
              {era ? `${era.roman} • ${era.name}` : war.eraId}
            </span>
            <span className="px-3 py-1 rounded-full bg-void-950 border border-gray-800 text-gray-200">
              {war.startDate} – {war.endDate} • {war.duration}
            </span>
            <span
              className={`px-3 py-1 rounded-full border font-bold flex items-center gap-1.5 ${
                war.isActive
                  ? 'bg-red-500/15 text-red-300 border-red-500/40'
                  : isFuture
                  ? 'bg-purple-500/15 text-purple-300 border-purple-500/40'
                  : 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40'
              }`}
            >
              {war.isActive ? <Radio className="w-3.5 h-3.5" /> : isFuture ? <Sparkles className="w-3.5 h-3.5" /> : <History className="w-3.5 h-3.5" />}
              {war.status}
            </span>
            <span className="px-3 py-1 rounded-full bg-void-950 border border-sky-500/30 text-sky-300">
              Provenance: {war.canonProvenance}
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight">
            {war.name}
          </h1>

          <p className="text-sm font-mono text-emerald-400 flex items-center gap-2">
            <MapPin className="w-4 h-4 shrink-0" /> {war.locationSummary}
          </p>

          <div className="flex flex-wrap gap-1.5">
            {(war.categories || []).map((cat) => (
              <span key={cat} className="px-3 py-1 rounded-lg bg-void-950 border border-gray-800 text-xs font-mono text-gold-300">
                ✦ {cat}
              </span>
            ))}
          </div>
        </div>

        {/* Interactive Mini Theater Map + Political Cause & Immediate Trigger */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-6">
            {/* Political Cause & Trigger */}
            <div className="p-6 rounded-2xl bg-void-900 border border-gray-800 space-y-4">
              <h2 className="font-serif text-xl font-bold text-white flex items-center gap-2">
                <ScrollText className="w-5 h-5 text-gold-400" /> Historical Cause &amp; Outbreak
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                <div className="p-4 rounded-xl bg-void-950 border border-gray-800 space-y-1.5">
                  <span className="text-[10px] font-mono uppercase text-gold-400 font-bold block">Original Cause &amp; Background</span>
                  <p className="text-gray-300 font-sans leading-relaxed">{war.causeAndBackground}</p>
                </div>
                <div className="p-4 rounded-xl bg-void-950 border border-red-500/30 space-y-1.5">
                  <span className="text-[10px] font-mono uppercase text-red-400 font-bold flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5" /> Immediate Trigger
                  </span>
                  <p className="text-gray-300 font-sans leading-relaxed">{war.immediateTrigger}</p>
                </div>
              </div>
            </div>

            {/* Strategic Objectives & Forces */}
            <div className="p-6 rounded-2xl bg-void-900 border border-gray-800 space-y-4">
              <h2 className="font-serif text-xl font-bold text-white flex items-center gap-2">
                <Target className="w-5 h-5 text-emerald-400" /> Strategic Objectives &amp; Military Doctrine
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {(war.strategicObjectives || []).map((obj, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-void-950 border border-gray-800 space-y-1">
                    <span className="font-mono text-[10.5px] font-bold text-emerald-400 block">{obj.faction}</span>
                    <p className="text-gray-300 font-sans leading-relaxed">{obj.goal}</p>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-4 rounded-xl bg-void-950 border border-gray-800 space-y-1">
                  <span className="font-mono text-[10px] uppercase text-gray-500 block">Military Strength Comparison</span>
                  <p className="text-gray-200 font-sans">{war.militaryStrengthComparison}</p>
                </div>
                <div className="p-4 rounded-xl bg-void-950 border border-gray-800 space-y-1">
                  <span className="font-mono text-[10px] uppercase text-gray-500 block">Formations &amp; Strategies</span>
                  <p className="text-gray-200 font-sans">{war.militaryFormationsAndStrategies}</p>
                </div>
              </div>
            </div>

            {/* Chronological Campaign Timeline & Turning Points */}
            <div className="p-6 rounded-2xl bg-void-900 border border-gray-800 space-y-4">
              <h2 className="font-serif text-xl font-bold text-white flex items-center gap-2">
                <Clock className="w-5 h-5 text-sky-400" /> Chronological Campaign Progression
              </h2>
              <div className="space-y-3 text-xs sm:text-sm">
                {(war.campaignTimeline || []).map((step, i) => (
                  <div key={i} className="p-4 rounded-xl bg-void-950 border border-gray-800 border-l-2 border-l-gold-400 space-y-1">
                    <span className="font-mono text-[11px] font-bold text-gold-400 block">
                      {step.phase} • {step.date}
                    </span>
                    <p className="text-gray-200 font-sans leading-relaxed">{step.summary}</p>
                  </div>
                ))}
              </div>
              {war.turningPoints?.length > 0 && (
                <div className="p-4 rounded-xl bg-void-950 border border-amber-500/30 space-y-1.5 text-xs">
                  <span className="font-mono text-[10px] uppercase text-amber-400 font-bold block">Decisive Turning Points</span>
                  {war.turningPoints.map((tp, idx) => (
                    <p key={idx} className="text-gray-300 font-sans">• {tp}</p>
                  ))}
                </div>
              )}
            </div>

            {/* Battles & Engagements Archive */}
            <div className="p-6 rounded-2xl bg-void-900 border border-gray-800 space-y-4">
              <h2 className="font-serif text-xl font-bold text-white flex items-center gap-2">
                <Swords className="w-5 h-5 text-red-400" /> Battles, Sieges &amp; Campaigns
              </h2>
              {warMarkers.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {[
                    ...frontlines.map((f) => ({
                      id: f.id,
                      name: f.region,
                      date: f.date,
                      type: f.type,
                      casualties: f.casualtyEstimate,
                      summary: f.strategicImportance,
                      isActive: true,
                    })),
                    ...battles.map((b) => ({
                      id: b.id,
                      name: b.name,
                      date: b.date,
                      type: b.category,
                      casualties: b.casualties,
                      summary: b.tacticalSummary,
                      isActive: false,
                    })),
                  ].map((item) => (
                    <div key={item.id} className="p-4 rounded-xl bg-void-950 border border-gray-800 space-y-1.5">
                      <div className="flex items-center justify-between text-[10px] font-mono">
                        <span className={item.isActive ? 'text-red-400 font-bold' : 'text-gold-400 font-bold'}>{item.date}</span>
                        <span className="uppercase text-gray-400">{item.type}</span>
                      </div>
                      <h3 className="font-serif font-bold text-sm text-white">{item.name}</h3>
                      <p className="text-gray-300 font-sans">{item.summary}</p>
                      <p className="text-[11px] text-red-300 font-mono">{item.casualties}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <ul className="space-y-1.5 text-xs text-gray-300 font-sans">
                  {(war.keyBattles || []).map((kb, idx) => (
                    <li key={idx} className="p-3 rounded-xl bg-void-950 border border-gray-800">• {kb}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* Right Column: Theater Map, Outcomes, Treaties & Website Entity Links */}
          <aside className="lg:col-span-5 space-y-6">
            {/* Dedicated Theater Map for This War */}
            <div className="banner-preserve p-4 rounded-2xl bg-[#040914] border border-gold-500/30 space-y-3">
              <div className="flex items-center justify-between text-[10.5px] font-mono">
                <span className="text-gold-400 font-bold uppercase tracking-wider">Theater Geography Map</span>
                <span className="text-gray-400">{continents.length} Continent{continents.length === 1 ? '' : 's'}</span>
              </div>
              <div className="relative aspect-[16/10] w-full rounded-xl bg-[#02060f] border border-gray-800 overflow-hidden">
                <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full">
                  {CONTINENTS_WITH_AREAS.map((cont) => {
                    const involved = war.continentIds.includes(cont.id);
                    return (
                      <path
                        key={cont.id}
                        d={outlineToSvgPath(cont.outline)}
                        fill={involved ? 'rgba(245, 158, 11, 0.16)' : 'rgba(15, 23, 42, 0.55)'}
                        stroke={involved ? cont.accentGlow || '#F59E0B' : 'rgba(148,163,184,0.2)'}
                        strokeWidth={involved ? '0.45' : '0.2'}
                      />
                    );
                  })}
                  {warMarkers.map((m) => {
                    const meta = WARFARE_DOMAIN_META[m.category] || WARFARE_DOMAIN_META.siege;
                    return (
                      <g key={m.id}>
                        <circle cx={m.coords.x} cy={m.coords.y} r="3.4" fill={meta.hex} fillOpacity="0.25" />
                        <circle cx={m.coords.x} cy={m.coords.y} r="1.4" fill={meta.hex} stroke="#FFFFFF" strokeWidth="0.4" />
                      </g>
                    );
                  })}
                </svg>
              </div>
              {warMarkers.length > 0 && (
                <div className="flex flex-wrap gap-1.5 text-[10px] font-mono text-gray-300">
                  {warMarkers.map((m) => (
                    <span key={m.id} className="px-2 py-0.5 rounded bg-void-950 border border-gray-800">
                      • {m.title}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Outcome, Casualties & Treaty Box */}
            <div className="p-6 rounded-2xl bg-void-900 border border-gray-800 space-y-3 text-xs">
              <h3 className="font-serif font-bold text-lg text-white">Outcome, Casualties &amp; Settlement</h3>
              <div className="p-3.5 rounded-xl bg-void-950 border border-red-500/25 space-y-1">
                <span className="font-mono text-[10px] uppercase text-red-400 font-bold flex items-center gap-1">
                  <Skull className="w-3.5 h-3.5" /> Casualties &amp; Losses
                </span>
                <p className="text-gray-200 font-sans">{war.casualtyEstimate}</p>
              </div>
              <div className="p-3.5 rounded-xl bg-void-950 border border-emerald-500/25 space-y-1">
                <span className="font-mono text-[10px] uppercase text-emerald-400 font-bold block">Territorial Changes</span>
                <p className="text-gray-200 font-sans">{war.territorialChanges}</p>
              </div>
              <div className="p-3.5 rounded-xl bg-void-950 border border-gold-500/30 space-y-1">
                <span className="font-mono text-[10px] uppercase text-gold-400 font-bold block">Outcome &amp; Treaty</span>
                <p className="text-white font-semibold font-sans">{war.outcome}</p>
                <p className="text-gray-400 font-sans">{war.treatyOrResolution}</p>
                <p className="text-[11px] text-gray-300 font-mono pt-1">
                  Winners: {(war.winners || []).join(', ')} • Losers: {(war.losers || []).join(', ')}
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-void-950 border border-gray-800 space-y-1">
                <span className="font-mono text-[10px] uppercase text-purple-400 font-bold block">Long-Term Consequences</span>
                <p className="text-gray-300 font-sans leading-relaxed">{war.majorConsequences} {war.historicalSignificance}</p>
              </div>
            </div>

            {/* Connected Entities */}
            <div className="p-6 rounded-2xl bg-void-900 border border-gray-800 space-y-4 text-xs">
              <h3 className="font-serif font-bold text-lg text-white">Connected Aetheria Entities</h3>

              <div className="space-y-1.5">
                <span className="font-mono text-[10px] uppercase text-gold-400 font-bold flex items-center gap-1">
                  <Users className="w-3.5 h-3.5" /> Commanders &amp; Supreme Beings ({commanders.length})
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {commanders.map((c) => (
                    <Link key={c.id} to={`/supremes/${c.id}`} onClick={playClick} className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-void-950 border border-gray-800 hover:border-gold-400 text-gray-200 hover:text-gold-300 font-mono text-[11px]">
                      <CharacterIcon character={c} size="xs" className="!w-5 !h-5 !rounded-md !text-[9px]" />
                      <span>{c.name} (Lv {c.powerLevel})</span>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="font-mono text-[10px] uppercase text-emerald-400 font-bold flex items-center gap-1">
                  <Crown className="w-3.5 h-3.5" /> Continents, Empires &amp; Kingdoms
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {continents.map((c) => (
                    <Link key={c.id} to="/world" onClick={playClick} className="px-2 py-1 rounded bg-void-950 border border-sky-500/30 text-sky-300 font-mono text-[10.5px]">
                      {c.name}
                    </Link>
                  ))}
                  {empires.map((e) => (
                    <Link key={e.id} to={`/empires/${e.id}`} onClick={playClick} className="px-2 py-1 rounded bg-void-950 border border-gold-500/35 text-gold-300 font-mono text-[10.5px]">
                      <Building2 className="w-3 h-3 inline mr-1" />{e.name}
                    </Link>
                  ))}
                  {kingdoms.map((k) => (
                    <Link key={k.id} to={`/kingdoms/${k.id}`} onClick={playClick} className="px-2 py-1 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-mono text-[10.5px]">
                      {k.name}
                    </Link>
                  ))}
                </div>
              </div>

              {(artifacts.length > 0 || runes.length > 0) && (
                <div className="space-y-1.5">
                  <span className="font-mono text-[10px] uppercase text-amber-400 font-bold flex items-center gap-1">
                    <Sword className="w-3.5 h-3.5" /> Artifacts &amp; Elemental Runes
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {artifacts.map((art) => (
                      <Link key={art.id} to={`/reliquary/${art.slug}`} onClick={playClick} className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-void-950 border border-amber-500/30 hover:border-gold-400 text-amber-200 font-mono text-[10.5px]">
                        <ArtifactThumbnail artifact={art} size="xs" className="!w-5 !h-5 !rounded" />
                        <span>{art.name} (Lv {art.powerLevel})</span>
                      </Link>
                    ))}
                    {runes.map((r) => (
                      <Link key={r.id} to="/runes" onClick={playClick} className="px-2.5 py-1 rounded-lg bg-purple-500/10 border border-purple-500/30 text-purple-300 font-mono text-[10.5px]">
                        {r.glyph} {r.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {(chapters.length > 0 || timelineEvents.length > 0) && (
                <div className="space-y-1.5">
                  <span className="font-mono text-[10px] uppercase text-sky-400 font-bold flex items-center gap-1">
                    <BookOpen className="w-3.5 h-3.5" /> Chapters &amp; Era Timeline ({chapters.length} Chapters)
                  </span>
                  <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto">
                    {timelineEvents.map((ev) => (
                      <Link key={ev.id} to="/timeline" onClick={playClick} className="px-2 py-1 rounded bg-void-950 border border-gold-500/30 text-gold-300 font-mono text-[10px]">
                        [{ev.eraRoman}] {ev.title}
                      </Link>
                    ))}
                    {chapters.map((ch) => (
                      <Link key={ch.id} to={`/chapters/${ch.id}`} onClick={playClick} className="px-2 py-1 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-mono text-[10px]">
                        Ch.{ch.id}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </aside>
        </div>

        {/* Chronological War-to-War Footer Navigation */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-gray-800">
          {prevWar ? (
            <Link
              to={`/wars/${prevWar.id}`}
              onClick={playClick}
              className="p-4 rounded-2xl bg-void-900 border border-gray-800 hover:border-gold-500/50 transition-colors flex items-center gap-3"
            >
              <ChevronLeft className="w-5 h-5 text-gold-400 shrink-0" />
              <div className="min-w-0">
                <span className="text-[10px] font-mono uppercase text-gray-500 block">Earlier Conflict ({prevWar.startDate})</span>
                <div className="font-serif font-bold text-sm text-white truncate">{prevWar.name}</div>
              </div>
            </Link>
          ) : (
            <div />
          )}

          {nextWar && (
            <Link
              to={`/wars/${nextWar.id}`}
              onClick={playClick}
              className="p-4 rounded-2xl bg-void-900 border border-gray-800 hover:border-gold-500/50 transition-colors flex items-center justify-end gap-3 text-right"
            >
              <div className="min-w-0">
                <span className="text-[10px] font-mono uppercase text-gray-500 block">Later Conflict ({nextWar.startDate})</span>
                <div className="font-serif font-bold text-sm text-white truncate">{nextWar.name}</div>
              </div>
              <ChevronRight className="w-5 h-5 text-gold-400 shrink-0" />
            </Link>
          )}
        </div>
      </div>
    </main>
  );
}
