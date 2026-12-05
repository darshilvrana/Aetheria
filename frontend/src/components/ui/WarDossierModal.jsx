import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { resolveWarDossier } from '../../data/worldGraph.js';
import { useAudioContext } from '../../context/AudioContext.jsx';
import {
  X,
  Crown,
  Shield,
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
} from 'lucide-react';

export function WarDossierModal({ warId, onClose, onLocateBattleOnRadar }) {
  const { playClick } = useAudioContext();
  const dossier = warId ? resolveWarDossier(warId) : null;

  useEffect(() => {
    if (!warId) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [warId, onClose]);

  if (!dossier) return null;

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

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-void-950/92 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="war-dossier-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-5xl max-h-[92vh] bg-void-900 border border-gold-500/45 rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        {/* Top Banner Header */}
        <div className="p-5 sm:p-7 border-b border-gray-800 bg-void-950/80 flex items-start justify-between gap-4 shrink-0">
          <div className="space-y-2 min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-[10.5px] font-mono">
              <span className="px-2.5 py-0.5 rounded-full bg-gold-500/15 border border-gold-500/40 text-gold-400 font-bold">
                {era ? `${era.roman} • ${era.name}` : war.eraId}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-void-900 border border-gray-800 text-gray-300">
                {war.startDate} – {war.endDate} ({war.duration})
              </span>
              <span
                className={`px-2.5 py-0.5 rounded-full border font-bold ${
                  war.isActive
                    ? 'bg-red-500/15 text-red-300 border-red-500/40'
                    : war.verificationStatus === 'Prophetic'
                    ? 'bg-purple-500/15 text-purple-300 border-purple-500/40'
                    : 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40'
                }`}
              >
                {war.status}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-void-900 border border-gray-800 text-sky-300">
                {war.canonProvenance}
              </span>
            </div>

            <h2 id="war-dossier-title" className="font-serif text-xl sm:text-3xl font-black text-white leading-tight">
              {war.name}
            </h2>

            <p className="text-xs font-mono text-emerald-400 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              <span>{war.locationSummary}</span>
            </p>
          </div>

          <button
            type="button"
            aria-label="Close war dossier"
            onClick={() => {
              playClick();
              onClose();
            }}
            className="p-2 rounded-xl bg-void-900 border border-gray-800 text-gray-400 hover:text-white cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Complete War Record Body */}
        <div className="overflow-y-auto p-5 sm:p-7 space-y-6 text-xs sm:text-sm">
          {/* Categories & Historical Overview */}
          <div className="flex flex-wrap gap-1.5">
            {(war.categories || []).map((cat) => (
              <span
                key={cat}
                className="px-2.5 py-1 rounded-lg bg-void-950 border border-gray-800 text-[11px] font-mono text-gold-300"
              >
                ✦ {cat}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-void-950 border border-gray-800 space-y-1.5">
              <span className="text-[10px] font-mono uppercase text-gold-400 font-bold block">
                Original Cause &amp; Political Background
              </span>
              <p className="text-gray-300 font-sans leading-relaxed">{war.causeAndBackground}</p>
            </div>
            <div className="p-4 rounded-xl bg-void-950 border border-red-500/25 space-y-1.5">
              <span className="text-[10px] font-mono uppercase text-red-400 font-bold flex items-center gap-1">
                <AlertTriangle className="w-3.5 h-3.5" /> Immediate Trigger
              </span>
              <p className="text-gray-300 font-sans leading-relaxed">{war.immediateTrigger}</p>
            </div>
          </div>

          {/* Strategic Objectives & Military Formations */}
          <div className="p-5 rounded-xl bg-void-950 border border-gray-800 space-y-4 text-xs">
            <div className="flex items-center gap-2 font-serif font-bold text-base text-white">
              <Target className="w-4 h-4 text-gold-400" /> Strategic Objectives, Forces &amp; Tactics
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {(war.strategicObjectives || []).map((obj, idx) => (
                <div key={idx} className="p-3 rounded-lg bg-void-900 border border-gray-800 space-y-1">
                  <span className="font-mono text-[10.5px] font-bold text-emerald-400 block">{obj.faction}</span>
                  <p className="text-gray-300 font-sans">{obj.goal}</p>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="p-3 rounded-lg bg-void-900 border border-gray-800 space-y-1">
                <span className="font-mono text-[10px] uppercase text-gray-500 block">Military Strength Comparison</span>
                <p className="text-gray-200 font-sans">{war.militaryStrengthComparison}</p>
              </div>
              <div className="p-3 rounded-lg bg-void-900 border border-gray-800 space-y-1">
                <span className="font-mono text-[10px] uppercase text-gray-500 block">Formations &amp; Doctrine</span>
                <p className="text-gray-200 font-sans">{war.militaryFormationsAndStrategies}</p>
              </div>
            </div>
          </div>

          {/* Chronological Campaign Timeline & Turning Points */}
          {war.campaignTimeline?.length > 0 && (
            <div className="p-5 rounded-xl bg-void-950 border border-gray-800 space-y-3 text-xs">
              <span className="font-serif font-bold text-base text-white flex items-center gap-2">
                <Clock className="w-4 h-4 text-sky-400" /> Chronological Campaign Progression
              </span>
              <div className="space-y-2.5">
                {war.campaignTimeline.map((step, i) => (
                  <div key={i} className="p-3 rounded-lg bg-void-900 border-l-2 border-l-gold-400 border border-gray-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <span className="font-mono text-[10.5px] text-gold-400 font-bold">{step.phase} • {step.date}</span>
                      <p className="text-gray-200 font-sans mt-0.5">{step.summary}</p>
                    </div>
                  </div>
                ))}
              </div>
              {war.turningPoints?.length > 0 && (
                <div className="pt-2 border-t border-gray-800/80 space-y-1">
                  <span className="font-mono text-[10px] uppercase text-amber-400 font-bold block">Major Turning Points</span>
                  {war.turningPoints.map((tp, i) => (
                    <p key={i} className="text-gray-300 font-sans">• {tp}</p>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Recorded Battles & Active Sectors */}
          {(battles.length > 0 || frontlines.length > 0 || war.keyBattles?.length > 0) && (
            <div className="p-5 rounded-xl bg-void-950 border border-gray-800 space-y-3 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-serif font-bold text-base text-white flex items-center gap-2">
                  <Swords className="w-4 h-4 text-red-400" /> Battles, Sieges &amp; Active Theaters
                </span>
              </div>

              {(battles.length > 0 || frontlines.length > 0) && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {[...frontlines.map((f) => ({ id: f.id, title: f.region, date: f.date, type: f.type, casualties: f.casualtyEstimate, isActive: true })),
                    ...battles.map((b) => ({ id: b.id, title: b.name, date: b.date, type: b.category, casualties: b.casualties, isActive: false }))].map((bItem) => (
                    <div key={bItem.id} className="p-3 rounded-lg bg-void-900 border border-gray-800 flex flex-col justify-between gap-2">
                      <div>
                        <div className="flex items-center justify-between gap-1 text-[10px] font-mono">
                          <span className={bItem.isActive ? 'text-red-400 font-bold' : 'text-gold-400 font-bold'}>
                            {bItem.date}
                          </span>
                          <span className="uppercase text-gray-400">{bItem.type}</span>
                        </div>
                        <div className="font-serif font-bold text-sm text-white mt-0.5">{bItem.title}</div>
                        <div className="text-[11px] text-gray-400 font-sans mt-0.5">{bItem.casualties}</div>
                      </div>
                      {onLocateBattleOnRadar && (
                        <button
                          type="button"
                          onClick={() => {
                            playClick();
                            onLocateBattleOnRadar(bItem.id);
                          }}
                          className="text-left text-[10.5px] font-mono text-emerald-400 hover:underline cursor-pointer"
                        >
                          Locate on War Radar →
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {battles.length === 0 && frontlines.length === 0 && (
                <ul className="space-y-1 text-gray-300 font-sans">
                  {war.keyBattles.map((kb, idx) => (
                    <li key={idx}>• {kb}</li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {/* Casualties, Territorial Losses, Outcome, Treaty & Long-Term Consequences */}
          <div className="p-5 rounded-xl bg-void-950 border border-gray-800 space-y-3 text-xs">
            <span className="font-serif font-bold text-base text-white flex items-center gap-2">
              <ScrollText className="w-4 h-4 text-gold-400" /> Outcome, Casualties, Treaty &amp; Consequences
            </span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="p-3 rounded-lg bg-void-900 border border-red-500/25 space-y-1">
                <span className="font-mono text-[10px] uppercase text-red-400 font-bold flex items-center gap-1">
                  <Skull className="w-3.5 h-3.5" /> Casualties &amp; Losses
                </span>
                <p className="text-gray-200 font-sans">{war.casualtyEstimate}</p>
              </div>
              <div className="p-3 rounded-lg bg-void-900 border border-emerald-500/25 space-y-1">
                <span className="font-mono text-[10px] uppercase text-emerald-400 font-bold block">Territorial Changes</span>
                <p className="text-gray-200 font-sans">{war.territorialChanges}</p>
              </div>
              <div className="p-3 rounded-lg bg-void-900 border border-gold-500/25 space-y-1">
                <span className="font-mono text-[10px] uppercase text-gold-400 font-bold block">Final Outcome</span>
                <p className="text-white font-semibold font-sans">{war.outcome}</p>
                <p className="text-[11px] text-gray-400 font-sans mt-1">
                  <strong>Winners:</strong> {(war.winners || []).join(', ')} • <strong>Losers:</strong> {(war.losers || []).join(', ')}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-void-900 border border-gray-800 space-y-1">
                <span className="font-mono text-[10px] uppercase text-sky-400 font-bold block">Treaty / Settlement</span>
                <p className="text-gray-300 font-sans">{war.treatyOrResolution}</p>
              </div>
            </div>
            <div className="p-3 rounded-lg bg-void-900 border border-gray-800 space-y-1">
              <span className="font-mono text-[10px] uppercase text-purple-400 font-bold block">Long-Term Historical Significance</span>
              <p className="text-gray-300 font-sans leading-relaxed">
                {war.majorConsequences} {war.historicalSignificance}
              </p>
            </div>
          </div>

          {/* Synchronized Cross-Links Across the Entire Aetheria Website */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            {/* Commanders */}
            <div className="p-4 rounded-xl bg-void-950 border border-gray-800 space-y-2.5">
              <span className="font-mono text-[10px] uppercase text-gold-400 font-bold flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5" /> Commanders &amp; Supreme Beings ({commanders.length})
              </span>
              <div className="flex flex-wrap gap-1.5">
                {commanders.map((c) => (
                  <Link
                    key={c.id}
                    to={`/supremes/${c.id}`}
                    onClick={playClick}
                    className="px-2.5 py-1 rounded-lg bg-void-900 border border-gray-800 hover:border-gold-400 text-gray-200 hover:text-gold-300 font-mono text-[11px]"
                  >
                    {c.name} (Lv {c.powerLevel} • {c.existenceStatus})
                  </Link>
                ))}
              </div>
            </div>

            {/* Kingdoms, Empires & Continents */}
            <div className="p-4 rounded-xl bg-void-950 border border-gray-800 space-y-2.5">
              <span className="font-mono text-[10px] uppercase text-emerald-400 font-bold flex items-center gap-1.5">
                <Crown className="w-3.5 h-3.5" /> Continents, Empires &amp; Kingdoms
              </span>
              <div className="flex flex-wrap gap-1.5">
                {continents.map((c) => (
                  <Link key={c.id} to="/world" onClick={playClick} className="px-2 py-1 rounded bg-void-900 border border-sky-500/30 text-sky-300 font-mono text-[10.5px]">
                    {c.name}
                  </Link>
                ))}
                {empires.map((e) => (
                  <Link key={e.id} to={`/empires/${e.id}`} onClick={playClick} className="px-2 py-1 rounded bg-void-900 border border-gold-500/35 text-gold-300 font-mono text-[10.5px]">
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

            {/* Weapons, Artifacts & Runes */}
            {(artifacts.length > 0 || runes.length > 0) && (
              <div className="p-4 rounded-xl bg-void-950 border border-gray-800 space-y-2.5">
                <span className="font-mono text-[10px] uppercase text-amber-400 font-bold flex items-center gap-1.5">
                  <Sword className="w-3.5 h-3.5" /> Weapons, Artifacts &amp; Runes Used
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {artifacts.map((art) => (
                    <Link
                      key={art.id}
                      to={`/reliquary/${art.slug}`}
                      onClick={playClick}
                      className="px-2.5 py-1 rounded-lg bg-void-900 border border-amber-500/30 hover:border-gold-400 text-amber-200 font-mono text-[10.5px]"
                    >
                      {art.name} (Lv {art.powerLevel})
                    </Link>
                  ))}
                  {runes.map((r) => (
                    <Link
                      key={r.id}
                      to="/runes"
                      onClick={playClick}
                      className="px-2 py-1 rounded-lg bg-purple-500/10 border border-purple-500/30 text-purple-300 font-mono text-[10.5px]"
                    >
                      <Sparkles className="w-3 h-3 inline mr-1" />{r.glyph} {r.name}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Novel Chapters & Timeline Links */}
            {(chapters.length > 0 || timelineEvents.length > 0) && (
              <div className="p-4 rounded-xl bg-void-950 border border-gray-800 space-y-2.5">
                <span className="font-mono text-[10px] uppercase text-sky-400 font-bold flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5" /> Webnovel &amp; Timeline Records
                </span>
                <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto">
                  {timelineEvents.map((ev) => (
                    <Link key={ev.id} to="/timeline" onClick={playClick} className="px-2 py-1 rounded bg-void-900 border border-gold-500/30 text-gold-300 font-mono text-[10px]">
                      [{ev.eraRoman}] {ev.title}
                    </Link>
                  ))}
                  {chapters.slice(0, 18).map((ch) => (
                    <Link key={ch.id} to={`/chapters/${ch.id}`} onClick={playClick} className="px-2 py-1 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-mono text-[10px]">
                      Ch.{ch.id}
                    </Link>
                  ))}
                  {chapters.length > 18 && (
                    <Link to="/chapters" className="px-2 py-1 text-[10px] font-mono text-gray-400 hover:text-white">
                      +{chapters.length - 18} more chapters →
                    </Link>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
