import React, { useState, useEffect, Suspense, lazy } from 'react';
import { Link } from 'react-router-dom';
import { LoadingScreen } from '../components/ui/LoadingScreen.jsx';
import { HeroOverlay } from '../components/ui/HeroOverlay.jsx';
import {
  Globe,
  Flame,
  Shield,
  Users,
  Swords,
  Award,
  BookOpen,
  ArrowRight,
  Crown,
  Building2,
} from 'lucide-react';
import { useAudioContext } from '../context/AudioContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const HeroCanvas = lazy(() =>
  import('../components/3d/HeroCanvas.jsx').then((m) => ({ default: m.HeroCanvas }))
);
const GallerySection = lazy(() =>
  import('../components/ui/GallerySection.jsx').then((m) => ({ default: m.GallerySection }))
);

const PORTALS = [
  {
    title: '7 Continents & World Map',
    subtitle: 'Interactive 3D WebGL World Globe & Sovereign Atlas',
    href: '/world',
    icon: Globe,
    color: 'from-amber-500/20 via-yellow-600/10 to-void-950',
    borderColor: 'group-hover:border-amber-400',
    badge: '3D GLOBE',
    badgeColor: 'bg-amber-500/20 text-amber-300',
  },
  {
    title: '52 Sovereign Kingdoms',
    subtitle: 'Comprehensive Registry of all 52 Realms, Rulers, & Resource Indexes',
    href: '/kingdoms',
    icon: Crown,
    color: 'from-gold-500/20 via-amber-600/10 to-void-950',
    borderColor: 'group-hover:border-gold-400',
    badge: '52 REALMS',
    badgeColor: 'bg-gold-500/20 text-gold-300',
  },
  {
    title: 'The 7 Empires',
    subtitle: 'Vassal Hegemonies, Imperial Capitals, Emperors, & Allied Territory',
    href: '/empires',
    icon: Building2,
    color: 'from-emerald-500/20 via-teal-600/10 to-void-950',
    borderColor: 'group-hover:border-emerald-400',
    badge: '7 HEGEMONIES',
    badgeColor: 'bg-emerald-500/20 text-emerald-300',
  },
  {
    title: '4 Eras Historical Timeline',
    subtitle: 'Chronicle of Primordial Creation, Empire Ages, and Rune Ascensions',
    href: '/timeline',
    icon: Flame,
    color: 'from-orange-500/20 via-red-600/10 to-void-950',
    borderColor: 'group-hover:border-orange-400',
    badge: 'WORLD HISTORY',
    badgeColor: 'bg-orange-500/20 text-orange-300',
  },
  {
    title: '3D Rune Matrix System',
    subtitle: 'Elemental Matrix Powering Firearms, Barriers, & Airship Engines',
    href: '/runes',
    icon: Shield,
    color: 'from-cyan-500/20 via-blue-600/10 to-void-950',
    borderColor: 'group-hover:border-cyan-400',
    badge: 'MAGIC WHEEL',
    badgeColor: 'bg-cyan-500/20 text-cyan-300',
  },
  {
    title: 'World Leaders & Supremes',
    subtitle: '52 Sovereign Rulers, Top 7 Champions, & 0–999 Power Scaling',
    href: '/supremes',
    icon: Users,
    color: 'from-purple-500/20 via-indigo-600/10 to-void-950',
    borderColor: 'group-hover:border-purple-400',
    badge: '0–999 SYSTEM',
    badgeColor: 'bg-purple-500/20 text-purple-300',
  },
  {
    title: 'Continental War Frontlines',
    subtitle: 'Real-Time Strategic Radar Tracking Active Ground & Sky Wars',
    href: '/wars',
    icon: Swords,
    color: 'from-red-500/20 via-rose-600/10 to-void-950',
    borderColor: 'group-hover:border-red-400',
    badge: 'LIVE COMBAT',
    badgeColor: 'bg-red-500/20 text-red-300',
  },
  {
    title: '16-Rank Player Progression',
    subtitle: 'Ascend from Frontline Recruit to Planetary God with Persistent XP',
    href: '/progression',
    icon: Award,
    color: 'from-yellow-500/20 via-amber-600/10 to-void-950',
    borderColor: 'group-hover:border-yellow-400',
    badge: 'RANKS 0-15',
    badgeColor: 'bg-yellow-500/20 text-yellow-300',
  },
  {
    title: 'Webnovel Chapter Library',
    subtitle: 'Official Novel Chapters with Dedicated Reader & Lore Companion',
    href: '/chapters',
    icon: BookOpen,
    color: 'from-sky-500/20 via-blue-600/10 to-void-950',
    borderColor: 'group-hover:border-sky-400',
    badge: 'READ ONLINE',
    badgeColor: 'bg-sky-500/20 text-sky-300',
  },
  {
    title: 'The Grand Reliquary',
    subtitle: '535+ Canonical Weapons & Artifacts from Mortal Steel to Primordial Relics',
    href: '/reliquary',
    icon: Swords,
    color: 'from-amber-500/20 via-rose-600/10 to-void-950',
    borderColor: 'group-hover:border-amber-400',
    badge: '535+ RELICS',
    badgeColor: 'bg-amber-500/20 text-amber-300',
  },
];

function HeroCanvasFallback() {
  return (
    <div className="absolute inset-0 bg-[#020611] flex items-center justify-center">
      <div className="w-10 h-10 rounded-full border-2 border-gold-500/30 border-t-gold-400 animate-spin" />
    </div>
  );
}

export function HomePage() {
  const [isLoading, setIsLoading] = useState(() => {
    try {
      return sessionStorage.getItem('aetheria_entered') !== '1';
    } catch {
      return true;
    }
  });
  const [isInspectingMap, setIsInspectingMap] = useState(false);
  const { playHover, playClick } = useAudioContext();
  const { user, continueReading } = useAuth();

  // Warm the 3D HeroCanvas chunk in background during boot screen
  useEffect(() => {
    import('../components/3d/HeroCanvas.jsx');
  }, []);

  const handleEnter = () => {
    try {
      sessionStorage.setItem('aetheria_entered', '1');
    } catch {
      // Ignore storage errors
    }
    setIsLoading(false);
  };

  return (
    <main className="min-h-screen bg-void-950 text-white relative">
      {isLoading ? (
        <LoadingScreen onComplete={handleEnter} />
      ) : (
        <>
          {/* Section 1: Hero 3D Cinematic Scene */}
          <section className="banner-preserve relative w-full min-h-[600px] h-[100dvh] overflow-hidden bg-void-950">
            <Suspense fallback={<HeroCanvasFallback />}>
              <HeroCanvas onSelectionChange={setIsInspectingMap} />
            </Suspense>
            <HeroOverlay isInspecting={isInspectingMap} />
          </section>

          {/* Section 2: Dedicated Multi-Page Gateway Portals */}
          <section className="relative py-24 px-4 md:px-12 bg-void-900 border-b border-gray-900">
            <div className="max-w-7xl mx-auto">
              <div className="text-center max-w-3xl mx-auto mb-16">
                <span className="text-xs font-mono text-gold-400 uppercase tracking-[0.3em] block mb-2">
                  THE MULTI-PAGE EXPEDITION
                </span>
                <h2 className="font-serif text-3xl md:text-5xl font-extrabold text-white">
                  EXPLORE THE REALMS OF AETHERIA
                </h2>
                <p className="mt-4 text-sm md:text-base text-gray-400 font-sans">
                  Navigate directly into dedicated pages for world cartography, magical runes, supreme warlords, continental battlefields, and canonical webnovel chapters.
                </p>
              </div>

              {/* Synchronized Continue Reading Bar */}
              {user ? (
                <div className="mb-10 p-5 rounded-2xl bg-void-950/90 border border-gold-500/35 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xl">
                  <div className="space-y-1">
                    <span className="text-[10.5px] font-mono uppercase tracking-widest text-emerald-400 font-bold block">
                      Synchronized Personal Archive • {user.displayName || user.username}
                    </span>
                    <h3 className="font-serif font-bold text-lg text-white">
                      {continueReading
                        ? `${continueReading.chapterLabel}: ${continueReading.title}`
                        : 'Ready to Begin Volume One: Chapter 1'}
                    </h3>
                    {continueReading && (
                      <p className="text-xs font-mono text-gray-400">
                        Saved Progress: {continueReading.resumePercent ?? continueReading.percent}%
                        {continueReading.sectionTitle ? ` • ${continueReading.sectionTitle}` : ''}
                      </p>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    <Link
                      to={continueReading ? `/chapters/${continueReading.chapterId}?resume=1` : '/chapters/1'}
                      onClick={playClick}
                      className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 via-gold-500 to-amber-400 text-void-950 font-serif font-extrabold text-xs uppercase tracking-wider inline-flex items-center gap-2 shadow-[0_0_18px_rgba(245,158,11,0.35)]"
                    >
                      <BookOpen className="w-4 h-4" />
                      {continueReading ? 'Continue Reading' : 'Start Reading'}
                    </Link>
                    <Link
                      to="/dashboard"
                      onClick={playClick}
                      className="px-4 py-2.5 rounded-xl bg-void-900 border border-gray-800 hover:border-gold-400 text-gray-200 font-mono text-xs uppercase"
                    >
                      Open Archive
                    </Link>
                  </div>
                </div>
              ) : null}

              {/* Portal Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {PORTALS.map((portal) => {
                  const Icon = portal.icon;
                  return (
                    <Link
                      key={portal.href}
                      to={portal.href}
                      onMouseEnter={playHover}
                      onClick={playClick}
                      className={`p-6 rounded-2xl bg-void-950 border border-gray-800 ${portal.borderColor} transition-all duration-300 group relative overflow-hidden flex flex-col justify-between hover:shadow-[0_0_30px_rgba(245,158,11,0.2)]`}
                    >
                      <div className={`absolute inset-0 bg-gradient-to-br ${portal.color} opacity-25 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity`} />

                      <div className="relative z-10">
                        <div className="flex items-center justify-between mb-4">
                          <div className="w-12 h-12 rounded-xl bg-void-900 border border-gray-800 flex items-center justify-center group-hover:scale-110 group-hover:border-gold-500/50 transition-all">
                            <Icon className="w-6 h-6 text-gold-400" />
                          </div>
                          <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold ${portal.badgeColor}`}>
                            {portal.badge}
                          </span>
                        </div>

                        <h3 className="font-serif font-bold text-xl text-white group-hover:text-gold-300 transition-colors mb-2">
                          {portal.title}
                        </h3>
                        <p className="text-xs text-gray-400 font-sans leading-relaxed">
                          {portal.subtitle}
                        </p>
                      </div>

                      <div className="relative z-10 mt-6 pt-4 border-t border-gray-800/80 flex items-center justify-between text-xs font-mono text-gray-400 group-hover:text-gold-400 transition-colors">
                        <span>Enter Page</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Section 3: 3D Gallery Carousel */}
          <Suspense
            fallback={
              <div className="py-20 bg-void-900 text-center text-xs font-mono text-gray-400">
                Loading 3D Artifact Gallery...
              </div>
            }
          >
            <GallerySection />
          </Suspense>
        </>
      )}
    </main>
  );
}
