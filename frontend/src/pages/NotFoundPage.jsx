import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Shield, Compass, BookOpen, Crown, ArrowLeft } from 'lucide-react';
import { useAudioContext } from '../context/AudioContext.jsx';

export function NotFoundPage() {
  const { playHover, playClick } = useAudioContext();

  useEffect(() => {
    document.title = '404 - Realm Lost in the Void | Aetheria';
  }, []);

  return (
    <main className="min-h-screen bg-void-950 text-white flex flex-col items-center justify-center px-4 py-24 text-center relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gold-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-lg p-8 md:p-12 rounded-3xl bg-void-900/90 border border-gold-500/30 shadow-[0_0_50px_rgba(245,158,11,0.2)]">
        <div className="w-16 h-16 rounded-2xl bg-void-950 border border-gold-500/50 flex items-center justify-center mx-auto mb-6 shadow-xl">
          <Shield className="w-8 h-8 text-gold-400" />
        </div>

        <span className="text-xs font-mono text-gold-400 uppercase tracking-[0.3em] block mb-2">
          ERROR 404 • UNCHARTED TERRITORY
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-black text-white mb-3">
          REALM LOST IN THE VOID
        </h1>
        <p className="text-sm text-gray-300 font-sans leading-relaxed mb-8">
          The coordinates you entered do not correspond to any known continent, sovereign kingdom, or imperial stronghold in the celestial archives of Aetheria.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/"
            onMouseEnter={playHover}
            onClick={playClick}
            className="w-full sm:w-auto px-6 py-3 rounded-full bg-gradient-to-r from-gold-500 to-amber-600 text-void-950 font-serif font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(245,158,11,0.4)] hover:scale-105 transition-all"
          >
            <ArrowLeft className="w-4 h-4" /> Return to Citadel
          </Link>
          <Link
            to="/world"
            onMouseEnter={playHover}
            onClick={playClick}
            className="w-full sm:w-auto px-6 py-3 rounded-full bg-void-950 border border-gray-800 text-gray-300 hover:text-gold-400 hover:border-gold-500/50 font-serif font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all"
          >
            <Compass className="w-4 h-4" /> World Atlas
          </Link>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-800/80 flex items-center justify-center gap-6 text-xs font-mono text-gray-500">
          <Link to="/kingdoms" className="hover:text-gold-400 transition-colors flex items-center gap-1">
            <Crown className="w-3.5 h-3.5" /> 52 Kingdoms
          </Link>
          <Link to="/chapters" className="hover:text-gold-400 transition-colors flex items-center gap-1">
            <BookOpen className="w-3.5 h-3.5" /> Webnovel
          </Link>
        </div>
      </div>
    </main>
  );
}
