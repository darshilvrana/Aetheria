import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Shield, MessageSquare, BookOpen, ExternalLink, Check, Send, Gauge } from 'lucide-react';
import { useAudioContext } from '../../context/AudioContext.jsx';
import { usePerformance } from '../../context/PerformanceContext.jsx';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const { playHover, playClick } = useAudioContext();
  const { mode, setMode, effectiveTier } = usePerformance();

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      playClick();
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="relative bg-void-950 text-white border-t border-gray-900 pt-14 md:pt-20 pb-12 px-4 md:px-12 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 md:gap-12 mb-12 md:mb-16">
        {/* Brand Column */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-void-900 border border-gold-500/40 flex items-center justify-center shadow-[0_0_15px_rgba(245,158,11,0.3)]">
              <Shield className="w-5 h-5 text-gold-400" />
            </div>
            <div>
              <span className="font-serif font-extrabold text-xl tracking-widest bg-gradient-to-r from-gold-400 to-amber-200 bg-clip-text text-transparent block">
                AETHERIA
              </span>
              <span className="text-[10px] font-mono text-emerald-400 tracking-widest uppercase">
                ERA OF ASCENSION
              </span>
            </div>
          </div>

          <p className="text-xs text-gray-400 font-sans leading-relaxed max-w-sm">
            An original dark fantasy geopolitical wargame universe featuring 7 continents, 7 empires, 52 sovereign kingdoms, apex leaders, and a 16-rank player progression system.
          </p>

          {/* Discord CTA */}
          <a
            href="https://discord.com"
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={playHover}
            onClick={playClick}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-indigo-600/20 border border-indigo-500/40 text-indigo-400 font-serif font-bold text-xs hover:bg-indigo-600 hover:text-white transition-all duration-300"
          >
            <MessageSquare className="w-4 h-4" /> Join Official Discord Sanctuary <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        {/* Quick Links Column */}
        <div className="space-y-3 font-sans text-xs">
          <h4 className="font-serif font-bold text-sm text-gold-400 uppercase tracking-widest mb-4">
            Navigation
          </h4>
          <ul className="space-y-2 text-gray-400">
            <li><Link to="/world" onMouseEnter={playHover} className="hover:text-gold-400 transition-colors">3D World & 52 Kingdoms</Link></li>
            <li><Link to="/kingdoms" onMouseEnter={playHover} className="hover:text-gold-400 transition-colors">52 Kingdoms Directory</Link></li>
            <li><Link to="/empires" onMouseEnter={playHover} className="hover:text-gold-400 transition-colors">7 Imperial Hegemonies</Link></li>
            <li><Link to="/timeline" onMouseEnter={playHover} className="hover:text-gold-400 transition-colors">4 Eras Timeline</Link></li>
            <li><Link to="/runes" onMouseEnter={playHover} className="hover:text-gold-400 transition-colors">Rune Matrix System</Link></li>
            <li><Link to="/reliquary" onMouseEnter={playHover} className="hover:text-gold-400 transition-colors">Weapons &amp; Artifacts</Link></li>
            <li><Link to="/supremes" onMouseEnter={playHover} className="hover:text-gold-400 transition-colors">World Leaders & Powers</Link></li>
            <li><Link to="/wars" onMouseEnter={playHover} className="hover:text-gold-400 transition-colors">Continental War Map</Link></li>
            <li><Link to="/progression" onMouseEnter={playHover} className="hover:text-gold-400 transition-colors">16 Player Ranks</Link></li>
            <li><Link to="/chapters" onMouseEnter={playHover} className="hover:text-gold-400 transition-colors">Chapters Library</Link></li>
            <li><Link to="/readme" onMouseEnter={playHover} className="hover:text-gold-400 transition-colors">Interactive 3D README</Link></li>
          </ul>
        </div>

        {/* Platforms Column */}
        <div className="space-y-3 font-sans text-xs">
          <h4 className="font-serif font-bold text-sm text-gold-400 uppercase tracking-widest mb-4">
            Webnovel Outlets
          </h4>
          <ul className="space-y-2 text-gray-400">
            <li><Link to="/chapters" onMouseEnter={playHover} className="hover:text-gold-400 transition-colors flex items-center gap-1"><BookOpen className="w-3 h-3 text-emerald-400" /> RoyalRoad Official</Link></li>
            <li><Link to="/chapters" onMouseEnter={playHover} className="hover:text-gold-400 transition-colors flex items-center gap-1"><BookOpen className="w-3 h-3 text-emerald-400" /> WebNovel Premium</Link></li>
            <li><Link to="/chapters" onMouseEnter={playHover} className="hover:text-gold-400 transition-colors flex items-center gap-1"><BookOpen className="w-3 h-3 text-emerald-400" /> ScribbleHub Arc</Link></li>
            <li><Link to="/chapters" onMouseEnter={playHover} className="hover:text-gold-400 transition-colors flex items-center gap-1"><BookOpen className="w-3 h-3 text-emerald-400" /> Patreon Early Access</Link></li>
          </ul>
        </div>

        {/* Newsletter Column */}
        <div className="space-y-4 font-sans">
          <h4 className="font-serif font-bold text-sm text-gold-400 uppercase tracking-widest">
            Chapter Dispatch
          </h4>
          <p className="text-xs text-gray-400">
            Subscribe to receive new chapter releases and lore expansions directly in your inbox.
          </p>

          <form onSubmit={handleSubscribe} className="space-y-2">
            <div className="relative">
              <input
                type="email"
                required
                placeholder="Enter sovereign email..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg bg-void-900 border border-gray-800 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-gold-500"
              />
              <button
                type="submit"
                aria-label="Subscribe to Chapter Dispatch"
                onMouseEnter={playHover}
                className="absolute right-1 top-1 bottom-1 px-3 rounded-md bg-gold-500 text-void-950 font-bold text-xs hover:bg-gold-400 transition-colors cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
            {subscribed && (
              <p className="text-[10px] font-mono text-emerald-400 flex items-center gap-1">
                <Check className="w-3 h-3" /> Subscribed to Aetheria Dispatch!
              </p>
            )}
          </form>
        </div>
      </div>

      {/* Bottom Copyright & Performance Mode Selector */}
      <div className="max-w-7xl mx-auto border-t border-gray-900 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono text-gray-500">
        <div>© 2026 AETHERIA: ERA OF ASCENSION. All Rights Reserved.</div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-void-900 border border-gray-800">
            <Gauge className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-[10px] uppercase text-gray-400 mr-1">
              Perf ({effectiveTier}):
            </span>
            {['auto', 'high', 'balanced', 'low'].map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => {
                  playClick();
                  setMode(m);
                }}
                className={`px-1.5 py-0.5 rounded text-[10px] uppercase cursor-pointer transition-colors ${
                  mode === m
                    ? 'bg-gold-500 text-void-950 font-bold'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {m === 'balanced' ? 'Bal' : m}
              </button>
            ))}
          </div>

          <div className="hidden sm:flex items-center gap-3">
            <span>•</span>
            <span>React & Vite & R3F WebGL</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
