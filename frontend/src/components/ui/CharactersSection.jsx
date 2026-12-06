import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { resolveCharacterDossier } from '../../data/worldGraph.js';
import { useAudioContext } from '../../context/AudioContext.jsx';
import { CharacterIcon, CharacterPortrait } from './CharacterVisual.jsx';
import { User, ExternalLink } from 'lucide-react';

const FEATURED_PROTAGONIST_CONFIG = [
  { leaderId: 'ldr-sol-2', role: 'Protagonist', storyTitle: 'The Sovereign Slayer & Frontier Marksman' },
  { leaderId: 'ldr-umb-1', role: 'Deuteragonist', storyTitle: 'Shadow Sovereign of the Abyssal Gates' },
  { leaderId: 'ldr-ash-1', role: 'Antagonist', storyTitle: 'Arch-Marshal of the Basalt Forge Legions' },
];

export function CharactersSection() {
  const featuredCharacters = useMemo(() => {
    return FEATURED_PROTAGONIST_CONFIG.map((cfg) => {
      const dossier = resolveCharacterDossier(cfg.leaderId);
      if (!dossier) return null;
      return {
        id: dossier.leader.id,
        role: cfg.role,
        name: dossier.leader.name,
        title: `${dossier.leader.title} • ${cfg.storyTitle}`,
        originContinent: dossier.continent?.name || dossier.leader.continentId,
        kingdom: dossier.kingdom,
        powerLevel: dossier.leader.powerLevel,
        classification: dossier.powerInfo.classification,
        statusMeta: dossier.statusMeta,
        statusLabel: dossier.statusId,
        weapon: dossier.leader.weapon,
        ability: dossier.leader.abilities?.[0] || 'Sovereign Mastery',
        runes: dossier.runes,
        bio: dossier.leader.biography,
        gradient: dossier.leader.avatarGradient,
      };
    }).filter(Boolean);
  }, []);

  const [selectedId, setSelectedId] = useState(featuredCharacters[0]?.id || 'ldr-sol-2');
  const selectedChar = featuredCharacters.find((c) => c.id === selectedId) || featuredCharacters[0];
  const { playHover, playClick } = useAudioContext();

  if (!selectedChar) return null;

  return (
    <section className="relative py-24 px-4 md:px-12 bg-void-900 border-b border-gray-900">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono text-emerald-400 uppercase tracking-[0.3em] block mb-2">
            MAIN NOVEL PROTAGONISTS
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-extrabold text-white">
            KEY FEATURED CHARACTERS
          </h2>
          <p className="mt-4 text-sm md:text-base text-gray-400 font-sans">
            Follow the perilous journeys of warriors, assassins, and warlords who determine the fate of Aetheria.
          </p>
        </div>

        {/* Character Selector Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {featuredCharacters.map((char) => {
            const isSelected = selectedChar.id === char.id;
            return (
              <button
                key={char.id}
                onMouseEnter={playHover}
                onClick={() => {
                  playClick();
                  setSelectedId(char.id);
                }}
                className={`p-6 rounded-2xl border text-left transition-all duration-300 relative overflow-hidden group cursor-pointer ${
                  isSelected
                    ? 'bg-void-950 border-gold-500 shadow-[0_0_30px_rgba(245,158,11,0.3)] scale-102'
                    : 'bg-void-950/50 border-gray-800 hover:border-gray-700'
                }`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${char.gradient} opacity-20 group-hover:opacity-40 transition-opacity`} />
                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-gold-500/20 text-gold-400 border border-gold-500/30">
                      {char.role}
                    </span>
                    <span className="text-[10px] font-mono font-bold text-gold-300">
                      Lv {char.powerLevel}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 mt-3">
                    <CharacterIcon character={{ id: char.id, name: char.name, avatarGradient: char.gradient }} size="sm" />
                    <div className="min-w-0">
                      <h3 className="font-serif font-extrabold text-xl text-white truncate">{char.name}</h3>
                      <p className="text-xs font-mono text-emerald-400 line-clamp-1">{char.title}</p>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Character Showcase Card */}
        <motion.div
          key={selectedChar.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="p-8 md:p-12 rounded-2xl bg-void-950 border border-gray-800 shadow-2xl grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          <div className="lg:col-span-2">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono mb-2">
              <span className="text-gold-400 uppercase tracking-widest">
                {selectedChar.originContinent} Continent
              </span>
              {selectedChar.kingdom && (
                <Link
                  to={`/kingdoms/${selectedChar.kingdom.id}`}
                  className="text-emerald-400 hover:underline"
                >
                  • {selectedChar.kingdom.name}
                </Link>
              )}
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${selectedChar.statusMeta.badgeClass}`}>
                {selectedChar.statusLabel}
              </span>
            </div>
            <h3 className="font-serif text-3xl md:text-4xl font-extrabold text-white mb-2">
              {selectedChar.name}
            </h3>
            <p className="text-sm text-emerald-400 font-mono mb-6">{selectedChar.title}</p>
            <p className="text-sm md:text-base text-gray-300 font-sans leading-relaxed mb-6">
              {selectedChar.bio}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-sans text-xs mb-6">
              <div className="p-4 rounded-xl bg-void-900 border border-gray-800">
                <span className="font-mono text-gray-500 uppercase text-[10px] block">Primary Weapon</span>
                <span className="text-gold-400 font-bold">{selectedChar.weapon}</span>
              </div>
              <div className="p-4 rounded-xl bg-void-900 border border-gray-800">
                <span className="font-mono text-gray-500 uppercase text-[10px] block">Unique Arcane Ability</span>
                <span className="text-emerald-400 font-bold">{selectedChar.ability}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to={`/supremes/${selectedChar.id}`}
                onClick={playClick}
                className="px-4 py-2 rounded-xl bg-gold-500 text-void-950 font-serif font-bold text-xs uppercase tracking-wider inline-flex items-center gap-1.5"
              >
                Canonical Dossier <ExternalLink className="w-3.5 h-3.5" />
              </Link>
              {selectedChar.runes.map((rune) => (
                <Link
                  key={rune.id}
                  to="/runes"
                  className="px-3 py-1.5 rounded-xl bg-void-900 border border-gray-800 text-[11px] font-mono text-gray-300 hover:border-gold-500/40"
                >
                  {rune.glyph} {rune.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-center items-center text-center p-6 rounded-xl bg-gradient-to-br from-void-900 to-void-950 border border-gray-800">
            <CharacterPortrait
              character={{
                id: selectedChar.id,
                name: selectedChar.name,
                powerLevel: selectedChar.powerLevel,
                avatarGradient: selectedChar.gradient,
              }}
              className="!max-w-[210px] mb-4"
            />
            <h4 className="font-serif font-bold text-lg text-white">{selectedChar.name}</h4>
            <span className="text-xs font-mono text-gray-400 uppercase mt-1">{selectedChar.role}</span>
            <span className="mt-2 px-3 py-1 rounded-full bg-gold-500/15 border border-gold-500/35 text-xs font-mono text-gold-300 font-bold">
              Lv {selectedChar.powerLevel} • {selectedChar.classification}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
