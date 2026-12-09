import React, { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUp,
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  Code2,
  Compass,
  Copy,
  Cpu,
  Database,
  ExternalLink,
  FolderGit2,
  Globe,
  HelpCircle,
  Layers,
  Maximize2,
  Search,
  Server,
  Shield,
  Sparkles,
  Sword,
  Terminal,
  Users,
  X,
} from 'lucide-react';
import { CONTINENTS_DATA } from '../data/continents.js';
import { ERAS_DATA } from '../data/eras.js';
import { RUNES_DATA } from '../data/runes.js';
import {
  ARCHITECTURE_NODES,
  COMMAND_SNIPPETS,
  ENTITY_RELATIONS,
  FAQ_ITEMS,
  LIVE_REPO_METRICS,
  README_TOC_SECTIONS,
  ROADMAP_COLUMNS,
  TECH_STACK_CATEGORIES,
  WEBSITE_FEATURE_EXPLORER,
} from '../data/readmeData.js';
import { useAudioContext } from '../context/AudioContext.jsx';

const ReadmeHero3DCanvas = lazy(() =>
  import('../components/3d/ReadmeHero3DCanvas.jsx').then((m) => ({
    default: m.ReadmeHero3DCanvas,
  }))
);

function CopyCommandBlock({ title, code }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="rounded-xl bg-void-950 border border-gray-800 overflow-hidden shadow-inner">
      <div className="flex items-center justify-between px-4 py-2 bg-void-900/90 border-b border-gray-800/80 text-[11px] font-mono">
        <span className="text-gold-400 font-bold flex items-center gap-1.5">
          <Terminal className="w-3.5 h-3.5" /> {title}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-void-950 border border-gray-700 hover:border-gold-400/60 text-gray-300 hover:text-gold-300 transition-colors cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-3 h-3 text-emerald-400" />
              <span className="text-emerald-300">Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3 h-3" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="p-4 text-[11.5px] sm:text-xs font-mono text-gray-200 overflow-x-auto leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  );
}

function SectionHeading({ id, num, title, subtitle }) {
  return (
    <div id={id} className="scroll-mt-24 space-y-1.5 border-b border-gold-500/20 pb-3">
      <span className="text-[11px] font-mono uppercase tracking-[0.26em] text-emerald-400 font-bold block">
        SECTION {num}
      </span>
      <h2 className="font-serif text-2xl sm:text-3xl font-black text-white tracking-tight">
        {title}
      </h2>
      {subtitle && <p className="text-xs sm:text-sm text-gray-400 font-sans">{subtitle}</p>}
    </div>
  );
}

export function ReadmePage() {
  const { playClick, playHover } = useAudioContext();

  const [selectedContinent, setSelectedContinent] = useState(CONTINENTS_DATA[6] || CONTINENTS_DATA[0]);
  const [featureCategory, setFeatureCategory] = useState('All');
  const [expandedFeatureId, setExpandedFeatureId] = useState('world-map');
  const [activeTechTab, setActiveTechTab] = useState('frontend');
  const [selectedArchNode, setSelectedArchNode] = useState(ARCHITECTURE_NODES[0]);
  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const [devGuideTab, setDevGuideTab] = useState('artwork');
  const [searchQuery, setSearchQuery] = useState('');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('overview');
  const [lightboxImage, setLightboxImage] = useState(null);

  useEffect(() => {
    document.title = 'Interactive 3D Documentation & Archive | Aetheria';
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      setScrollProgress(pct);

      for (let i = README_TOC_SECTIONS.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(README_TOC_SECTIONS[i].id);
        if (el && el.getBoundingClientRect().top <= 145) {
          setActiveSection(README_TOC_SECTIONS[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!lightboxImage) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxImage(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxImage]);

  const scrollToSection = (id) => {
    playClick();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const featureCategories = useMemo(
    () => ['All', ...Array.from(new Set(WEBSITE_FEATURE_EXPLORER.map((f) => f.category)))],
    []
  );

  const filteredFeatures = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return WEBSITE_FEATURE_EXPLORER.filter((f) => {
      if (featureCategory !== 'All' && f.category !== featureCategory) return false;
      if (!q) return true;
      return (
        f.title.toLowerCase().includes(q) ||
        f.summary.toLowerCase().includes(q) ||
        f.details.toLowerCase().includes(q) ||
        f.route.toLowerCase().includes(q)
      );
    });
  }, [featureCategory, searchQuery]);

  const filteredFaq = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return FAQ_ITEMS;
    return FAQ_ITEMS.filter(
      (item) => item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const currentTechGroup =
    TECH_STACK_CATEGORIES.find((t) => t.id === activeTechTab) || TECH_STACK_CATEGORIES[0];

  return (
    <main className="min-h-screen bg-void-950 text-white pt-20 pb-24">
      {/* Scroll Reading Progress Hairline */}
      <div
        aria-hidden="true"
        className="fixed top-16 lg:top-[72px] left-0 right-0 h-[2px] z-40 bg-void-900/60"
      >
        <div
          className="h-full bg-gradient-to-r from-emerald-400 via-gold-400 to-amber-300 transition-all duration-100"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-gold-500/20 bg-[radial-gradient(ellipse_at_top,rgba(245,158,11,0.12),rgba(16,185,129,0.06),#04060A)] py-12 lg:py-16 px-4 sm:px-6 lg:px-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-void-900/90 border border-gold-500/35 text-[11px] font-mono uppercase tracking-[0.2em] text-gold-300">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" /> Interactive Archive &amp; Technical Codex
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl xl:text-6xl font-black tracking-tight leading-[1.06]">
              <span className="bg-gradient-to-r from-gold-300 via-amber-100 to-emerald-300 bg-clip-text text-transparent">
                AETHERIA
              </span>
              <span className="block text-xl sm:text-2xl font-bold text-gray-200 mt-2 tracking-wide">
                The Unwritten Absolute — Interactive 3D README
              </span>
            </h1>

            <p className="text-sm sm:text-base text-gray-300 font-sans leading-relaxed max-w-2xl">
              Full-stack dark-fantasy geopolitical worldbuilding portal, 3D planetary atlas, canonical encyclopedic database, and synchronized 110-chapter webnovel platform—engineered with React 19, Three.js, Express, and PostgreSQL / PGlite.
            </p>

            {/* Real Live Metric Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1 text-center">
              {[
                { label: 'Continents / Kingdoms', value: `${LIVE_REPO_METRICS.continents} / ${LIVE_REPO_METRICS.kingdoms}` },
                { label: 'Weapons & Artifacts', value: `${LIVE_REPO_METRICS.artifacts}` },
                { label: 'Indexed Characters', value: `${LIVE_REPO_METRICS.indexedIndividuals}` },
                { label: 'Published Chapters', value: `${LIVE_REPO_METRICS.publishedChapters}` },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="p-3 rounded-xl bg-void-900/90 border border-gray-800 hover:border-gold-500/40 transition-colors"
                >
                  <div className="font-serif text-xl sm:text-2xl font-black text-gold-400">{stat.value}</div>
                  <div className="text-[10px] font-mono uppercase text-gray-400 mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => scrollToSection('installation')}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-gold-500 to-amber-500 text-void-950 font-serif font-bold text-xs uppercase tracking-wider shadow-lg hover:brightness-110 transition cursor-pointer"
              >
                Quick Start Setup
              </button>
              <Link
                to="/world"
                onClick={playClick}
                className="px-4 py-2.5 rounded-xl bg-void-900 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/15 font-mono text-xs uppercase font-bold transition"
              >
                Open 3D World Globe
              </Link>
              <Link
                to="/chapters/1"
                onClick={playClick}
                className="px-4 py-2.5 rounded-xl bg-void-900 border border-gray-800 hover:border-gold-400/50 text-gray-200 font-mono text-xs uppercase transition"
              >
                Read Chapter 1
              </Link>
            </div>
          </div>

          {/* 3D Interactive Sphere + Selected Continent Inspector */}
          <div className="lg:col-span-6 space-y-3">
            <Suspense
              fallback={
                <div className="w-full h-[360px] rounded-2xl bg-void-900 border border-gray-800 flex items-center justify-center text-xs font-mono text-gold-400">
                  Initializing 3D Aetheria Archive...
                </div>
              }
            >
              <ReadmeHero3DCanvas
                selectedContinent={selectedContinent}
                onSelectContinent={(c) => {
                  playClick();
                  setSelectedContinent(c);
                }}
              />
            </Suspense>

            {selectedContinent && (
              <div className="p-4 rounded-xl bg-void-900/95 border border-gold-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: selectedContinent.primaryColor }}
                    />
                    <span className="font-serif font-bold text-sm text-white">
                      {selectedContinent.name} — {selectedContinent.title}
                    </span>
                  </div>
                  <p className="text-gray-400 font-sans truncate">
                    Capital: <strong className="text-gray-200">{selectedContinent.capitalCity}</strong> • {selectedContinent.kingdomsCount} Kingdoms • {selectedContinent.magicAffinity}
                  </p>
                </div>
                <Link
                  to="/world"
                  onClick={playClick}
                  className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-void-950 border border-gray-800 hover:border-gold-400 text-gold-300 font-mono text-[11px]"
                >
                  Open Globe <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Sidebar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Sticky Table of Contents & Live Search */}
        <aside className="lg:col-span-3 lg:sticky lg:top-24 space-y-4">
          <div className="p-4 rounded-2xl bg-void-900/90 border border-gray-800 space-y-3">
            <div className="relative">
              <Search className="w-4 h-4 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search features, FAQ..."
                aria-label="Search README documentation"
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-void-950 border border-gray-800 focus:border-gold-400 text-xs font-mono text-white placeholder-gray-500 outline-none"
              />
            </div>

            <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-gray-500 pt-1">
              Archive Index
            </div>
            <nav aria-label="README Sections" className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible pb-1 lg:pb-0">
              {README_TOC_SECTIONS.map((sec) => {
                const isActive = activeSection === sec.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => scrollToSection(sec.id)}
                    onMouseEnter={playHover}
                    className={`px-3 py-2 rounded-lg text-left text-[11.5px] font-mono whitespace-nowrap lg:whitespace-normal transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-gold-500/15 border border-gold-500/40 text-gold-300 font-bold'
                        : 'text-gray-400 hover:text-white hover:bg-void-950 border border-transparent'
                    }`}
                  >
                    {sec.label}
                  </button>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* Documentation Body */}
        <div className="lg:col-span-9 space-y-14 min-w-0">
          {/* 01. OVERVIEW */}
          <section className="space-y-5">
            <SectionHeading
              id="overview"
              num="01"
              title="Project Overview"
              subtitle="One interconnected dark-fantasy canon unifying interactive 3D cartography, character intelligence, armory lore, and serialized webnovel chapters."
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-gray-300 font-sans leading-relaxed">
              <div className="p-5 rounded-2xl bg-void-900 border border-gray-800 space-y-2.5">
                <h3 className="font-serif font-bold text-base text-gold-300">What WarGame / Aetheria Is</h3>
                <p>
                  Aetheria is a dark-fantasy military runepunk platform built around <strong>Volume One: The Unwritten Absolute</strong>. Instead of isolated wiki pages or static text chapters, every continent, kingdom, character, war, rune, and weapon shares one synchronized canonical dataset.
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-void-900 border border-gray-800 space-y-2.5">
                <h3 className="font-serif font-bold text-base text-emerald-300">Core Capabilities Implemented</h3>
                <ul className="space-y-1.5 text-xs text-gray-300 font-mono">
                  <li>✦ 3D WebGL Planetary Globe + Geospatial Kingdom Borders</li>
                  <li>✦ Classified Military Dossiers ({LIVE_REPO_METRICS.indexedIndividuals} Individuals &amp; {LIVE_REPO_METRICS.artifacts} Artifacts)</li>
                  <li>✦ Full-Stack Chapter Reader ({LIVE_REPO_METRICS.publishedWords.toLocaleString()} Words Published)</li>
                  <li>✦ Authenticated Accounts, Cross-Device Resume &amp; Android Live APK</li>
                </ul>
              </div>
            </div>
          </section>

          {/* 02. EXPLORE AETHERIA */}
          <section className="space-y-6">
            <SectionHeading
              id="world"
              num="02"
              title="Explore Aetheria"
              subtitle="Seven distinct continents, fifty-two sovereign kingdoms beneath seven empires, and four canonical historical eras."
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {CONTINENTS_DATA.map((c) => {
                const active = selectedContinent?.id === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      playClick();
                      setSelectedContinent(c);
                    }}
                    className={`p-4 rounded-xl border text-left transition-all cursor-pointer space-y-1.5 ${
                      active
                        ? 'bg-void-900 border-gold-400 shadow-[0_0_24px_rgba(245,158,11,0.14)]'
                        : 'bg-void-900/70 border-gray-800 hover:border-gold-500/40'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-serif font-bold text-sm text-white">{c.name}</span>
                      <span
                        className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold border border-white/10"
                        style={{ color: c.primaryColor }}
                      >
                        {c.kingdomsCount} Realms
                      </span>
                    </div>
                    <div className="text-[11px] font-mono text-emerald-400">{c.title}</div>
                    <p className="text-xs text-gray-400 line-clamp-2">{c.description}</p>
                  </button>
                );
              })}
            </div>

            {/* Interactive 4 Eras Timeline Strip */}
            <div className="p-5 rounded-2xl bg-void-900 border border-gray-800 space-y-3">
              <div className="text-xs font-mono uppercase tracking-widest text-gold-400 font-bold">
                Four Canonical Historical Eras ({ERAS_DATA.length})
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {ERAS_DATA.map((era) => (
                  <div
                    key={era.id}
                    className={`p-3.5 rounded-xl bg-void-950 border ${
                      era.isFuture ? 'border-purple-500/35' : 'border-gray-800'
                    } space-y-1`}
                  >
                    <div className="flex items-center justify-between text-[10px] font-mono">
                      <span className="font-bold text-gold-400">{era.roman}</span>
                      <span className="text-gray-400">{era.isFuture ? 'Prophetic' : 'Recorded'}</span>
                    </div>
                    <div className="font-serif font-bold text-sm text-white">{era.name}</div>
                    <div className="text-[11px] font-mono text-emerald-300">{era.years}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Six Elemental Runes */}
            <div className="flex flex-wrap gap-2">
              {RUNES_DATA.map((r) => (
                <Link
                  key={r.id}
                  to="/runes"
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-void-900 border border-gray-800 hover:border-gold-500/40 text-xs font-mono"
                >
                  <span className="text-base" style={{ color: r.color }}>
                    {r.glyph}
                  </span>
                  <span className="text-white font-bold">{r.name}</span>
                </Link>
              ))}
            </div>
          </section>

          {/* 03. INTERACTIVE FEATURE EXPLORER */}
          <section className="space-y-5">
            <SectionHeading
              id="features"
              num="03"
              title="Website Sections & Interactive Feature Explorer"
              subtitle="Click any module below to inspect how it works or launch the live route."
            />

            <div className="flex flex-wrap gap-2">
              {featureCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    playClick();
                    setFeatureCategory(cat);
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-mono border cursor-pointer transition-colors ${
                    featureCategory === cat
                      ? 'bg-gold-500/20 border-gold-400 text-gold-300 font-bold'
                      : 'bg-void-900 border-gray-800 text-gray-400 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredFeatures.map((feat) => {
                const isOpen = expandedFeatureId === feat.id;
                return (
                  <motion.div
                    key={feat.id}
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.18 }}
                    className={`p-5 rounded-2xl border transition-colors flex flex-col justify-between gap-4 ${
                      isOpen
                        ? 'bg-void-900 border-gold-500/50 shadow-xl'
                        : 'bg-void-900/80 border-gray-800 hover:border-gold-500/35'
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-[10px] font-mono uppercase text-emerald-400 font-bold">
                            {feat.category}
                          </span>
                          <h3 className="font-serif font-bold text-lg text-white">{feat.title}</h3>
                        </div>
                        <Link
                          to={feat.route}
                          onClick={playClick}
                          className="px-2.5 py-1 rounded-lg bg-void-950 border border-gray-800 hover:border-gold-400 text-[11px] font-mono text-gold-300 shrink-0 inline-flex items-center gap-1"
                        >
                          {feat.route} <ExternalLink className="w-3 h-3" />
                        </Link>
                      </div>

                      {feat.previewImage && (
                        <button
                          type="button"
                          onClick={() => setLightboxImage({ src: feat.previewImage, title: feat.title })}
                          className="group relative w-full h-44 rounded-xl overflow-hidden border border-gray-800 bg-void-950 cursor-pointer block"
                        >
                          <img
                            src={feat.previewImage}
                            alt={`${feat.title} canonical visual`}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                          />
                          <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-void-950/85 border border-gold-500/40 text-[10px] font-mono text-gold-300 inline-flex items-center gap-1">
                            <Maximize2 className="w-3 h-3" /> Inspect
                          </span>
                        </button>
                      )}

                      <p className="text-xs text-gray-300 font-sans leading-relaxed">{feat.summary}</p>

                      {isOpen && (
                        <div className="p-3 rounded-xl bg-void-950 border border-gray-800 text-xs text-gray-300 space-y-2">
                          <p className="leading-relaxed">{feat.details}</p>
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {feat.connections.map((conn) => (
                              <span
                                key={conn}
                                className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 font-mono text-[10px]"
                              >
                                {conn}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        playClick();
                        setExpandedFeatureId(isOpen ? null : feat.id);
                      }}
                      className="text-left text-[11px] font-mono text-gold-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
                    >
                      {isOpen ? 'Hide Technical Details' : 'Expand Technical Details'}
                      <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                    </button>
                  </motion.div>
                );
              })}
            </div>
          </section>

          {/* 04. TECHNOLOGY STACK */}
          <section className="space-y-5">
            <SectionHeading
              id="tech-stack"
              num="04"
              title="Technology Stack"
              subtitle="Verified dependencies and runtimes inspected directly from workspace package manifests."
            />

            <div className="flex flex-wrap gap-2">
              {TECH_STACK_CATEGORIES.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    playClick();
                    setActiveTechTab(tab.id);
                  }}
                  className={`px-3.5 py-2 rounded-xl text-xs font-mono border cursor-pointer transition-colors ${
                    activeTechTab === tab.id
                      ? 'bg-emerald-500/15 border-emerald-400/60 text-emerald-300 font-bold'
                      : 'bg-void-900 border-gray-800 text-gray-400 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {currentTechGroup.items.map((tech) => (
                <div key={tech.name} className="p-4 rounded-xl bg-void-900 border border-gray-800 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-serif font-bold text-sm text-white">{tech.name}</span>
                    <span className="px-2 py-0.5 rounded bg-void-950 border border-gray-800 text-[10px] font-mono text-gold-300">
                      {tech.version}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 font-sans">{tech.role}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 05. PROJECT ARCHITECTURE */}
          <section className="space-y-5">
            <SectionHeading
              id="architecture"
              num="05"
              title="Project Architecture"
              subtitle="Interactive four-workspace system architecture: click any layer to inspect responsibilities and API endpoints."
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {ARCHITECTURE_NODES.map((node, idx) => {
                const active = selectedArchNode?.id === node.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => {
                      playClick();
                      setSelectedArchNode(node);
                    }}
                    className={`p-4 rounded-xl border text-left transition-all cursor-pointer space-y-1.5 ${
                      active
                        ? 'bg-void-900 border-gold-400 shadow-lg'
                        : 'bg-void-900/70 border-gray-800 hover:border-gold-500/40'
                    }`}
                  >
                    <span className="text-[10px] font-mono text-emerald-400 font-bold">LAYER 0{idx + 1}</span>
                    <div className="font-serif font-bold text-sm text-white">{node.title}</div>
                    <div className="text-[11px] font-mono text-gray-400">{node.subtitle}</div>
                  </button>
                );
              })}
            </div>

            {selectedArchNode && (
              <div className="p-5 rounded-2xl bg-void-900 border border-gold-500/35 space-y-3">
                <div className="flex items-center gap-2 font-serif font-bold text-lg text-gold-300">
                  <Server className="w-5 h-5" /> {selectedArchNode.title}
                </div>
                <ul className="space-y-2 text-xs sm:text-sm text-gray-200 font-sans">
                  {selectedArchNode.bullets.map((b) => (
                    <li key={b} className="p-2.5 rounded-lg bg-void-950 border border-gray-800">
                      ✦ {b}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>

          {/* 06. DATA ARCHITECTURE & WORLD SYNC */}
          <section className="space-y-5">
            <SectionHeading
              id="data-sync"
              num="06"
              title="Data Architecture & Canonical Synchronization"
              subtitle="One unified graph (worldGraph.js) connects every continent, kingdom, character, war, artifact, rune, and novel chapter."
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {ENTITY_RELATIONS.map((rel) => (
                <div key={rel.entity} className="p-4 rounded-xl bg-void-900 border border-gray-800 space-y-1.5 text-xs">
                  <div className="font-serif font-bold text-base text-gold-300">{rel.entity}</div>
                  <div className="font-mono text-[11px] text-emerald-400">Source: {rel.source}</div>
                  <div className="text-gray-300 font-sans">Cross-links → {rel.linksTo}</div>
                </div>
              ))}
            </div>
          </section>

          {/* 07. INSTALLATION & GETTING STARTED */}
          <section className="space-y-5">
            <SectionHeading
              id="installation"
              num="07"
              title="Installation & Getting Started"
              subtitle="Verified copy-ready commands from root package.json and .env.example files (Node.js 18+ required)."
            />

            <div className="space-y-4">
              <CopyCommandBlock title="1. Clone & Install All Workspaces" code={COMMAND_SNIPPETS.install} />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <CopyCommandBlock title="2a. Configure backend/.env (Safe Placeholders)" code={COMMAND_SNIPPETS.envBackend} />
                <CopyCommandBlock title="2b. Configure frontend/.env" code={COMMAND_SNIPPETS.envFrontend} />
              </div>
              <CopyCommandBlock title="3. Migrate PostgreSQL / PGlite, Seed Data & Launch Dev Servers" code={COMMAND_SNIPPETS.dbAndRun} />
              <CopyCommandBlock title="4. Validate Canon, Run Backend Tests & Build Frontend" code={COMMAND_SNIPPETS.validateAndTest} />
            </div>
          </section>

          {/* 08. USER GUIDE */}
          <section className="space-y-5">
            <SectionHeading
              id="user-guide"
              num="08"
              title="User Guide"
              subtitle="How readers explore Aetheria across desktop web and Android mobile."
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm text-gray-300">
              {[
                {
                  title: 'World Atlas & Kingdoms',
                  body: 'Visit /world to spin the 3D globe, toggle borders/labels, and pick any of the 7 continents or 52 kingdoms. Visit /kingdoms or /empires for full political, military, and royal armory records.',
                },
                {
                  title: 'Characters & Weapons / Artifacts',
                  body: 'Browse /supremes to filter characters by realm or power level, and inspect classified dossiers. Open /reliquary (Weapons & Artifacts) to search 535 items by tier, creator, holder, status, or compare 3 relics side-by-side.',
                },
                {
                  title: 'Reading the Webnovel',
                  body: 'Open /chapters or click Start Reading for Chapter 1. Adjust font family, font size, line spacing, background color, and click underlined (✦) inline terms to read lore cards without losing your scroll position.',
                },
                {
                  title: 'Account & Continue Reading Sync',
                  body: 'Register or sign in via /login to sync your exact chapter scroll offset, completed chapters, bookmarks, reading streaks, achievements, and reader settings across devices inside /dashboard.',
                },
              ].map((card) => (
                <div key={card.title} className="p-4 rounded-xl bg-void-900 border border-gray-800 space-y-1.5">
                  <h3 className="font-serif font-bold text-base text-white">{card.title}</h3>
                  <p className="text-xs text-gray-400 leading-relaxed">{card.body}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 09. DEVELOPER GUIDE */}
          <section className="space-y-5">
            <SectionHeading
              id="developer-guide"
              num="09"
              title="Developer Guide"
              subtitle="How to maintain manifests, canon validation, chapters, and production builds."
            />

            <div className="flex flex-wrap gap-2">
              {[
                { id: 'artwork', label: 'Artwork & Manifests' },
                { id: 'canon', label: 'Lore & Validation' },
                { id: 'chapters', label: 'Chapters & Database' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    playClick();
                    setDevGuideTab(t.id);
                  }}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-mono border cursor-pointer ${
                    devGuideTab === t.id
                      ? 'bg-gold-500/20 border-gold-400 text-gold-300 font-bold'
                      : 'bg-void-900 border-gray-800 text-gray-400'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {devGuideTab === 'artwork' && (
              <div className="space-y-3">
                <p className="text-xs text-gray-300 font-sans leading-relaxed">
                  Drop character icons or full-body portraits into <code className="text-gold-300">images/characters/</code> or Reliquary weapon art into <code className="text-gold-300">images/reliquary/</code> using stable manifest slugs, then regenerate the slim frontend asset maps:
                </p>
                <CopyCommandBlock title="Rebuild Artwork Manifests" code={COMMAND_SNIPPETS.manifests} />
              </div>
            )}
            {devGuideTab === 'canon' && (
              <div className="p-4 rounded-xl bg-void-900 border border-gray-800 text-xs text-gray-300 space-y-2 leading-relaxed">
                <p>
                  Every edit to continents, kingdoms, leaders, wars, artifacts, or chapters must pass <code className="text-emerald-300">npm run validate</code> (<code className="text-gold-300">frontend/src/utils/validateWorldData.js</code>).
                </p>
                <p>
                  The validator enforces exact counts (52 kingdoms, 7 continents, 137 leaders, 535 artifacts, 110+ chapters), 0–999 combat scaling boundaries, chronological war dates, and disk verification for every generated image path.
                </p>
              </div>
            )}
            {devGuideTab === 'chapters' && (
              <div className="p-4 rounded-xl bg-void-900 border border-gray-800 text-xs text-gray-300 space-y-2 leading-relaxed">
                <p>
                  Chapters live modularly under <code className="text-gold-300">frontend/src/data/novel/</code> and metadata/relationships inside <code className="text-gold-300">chapters.js</code>. Admin accounts can also author/publish via <code className="text-emerald-300">/admin</code> backed by Express + PostgreSQL (<code className="text-gold-300">POST /api/chapters</code>).
                </p>
              </div>
            )}
          </section>

          {/* 10. ROADMAP */}
          <section className="space-y-5">
            <SectionHeading
              id="roadmap"
              num="10"
              title="Project Roadmap"
              subtitle="Strict separation between verified shipped features, in-progress asset generation, and planned narrative expansions."
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {ROADMAP_COLUMNS.map((col) => (
                <div key={col.status} className="p-5 rounded-2xl bg-void-900 border border-gray-800 space-y-3">
                  <span className={`inline-block px-2.5 py-0.5 rounded-full border text-[10.5px] font-mono font-bold uppercase ${col.badgeClass}`}>
                    {col.status}
                  </span>
                  <ul className="space-y-2 text-xs text-gray-300 font-sans leading-relaxed">
                    {col.items.map((item) => (
                      <li key={item} className="p-2.5 rounded-lg bg-void-950 border border-gray-800/80">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* 11. FAQ & TROUBLESHOOTING */}
          <section className="space-y-5">
            <SectionHeading
              id="faq"
              num="11"
              title="FAQ & Troubleshooting"
              subtitle="Solutions for database startup, artwork fallback, WebGL performance, and mobile builds."
            />
            <div className="space-y-2.5">
              {filteredFaq.map((item, idx) => {
                const open = openFaqIdx === idx;
                return (
                  <div key={item.q} className="rounded-xl bg-void-900 border border-gray-800 overflow-hidden">
                    <button
                      type="button"
                      onClick={() => {
                        playClick();
                        setOpenFaqIdx(open ? -1 : idx);
                      }}
                      className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left cursor-pointer hover:bg-void-950/60 transition-colors"
                    >
                      <span className="font-serif font-bold text-sm text-white flex items-center gap-2">
                        <HelpCircle className="w-4 h-4 text-gold-400 shrink-0" /> {item.q}
                      </span>
                      <ChevronDown className={`w-4 h-4 text-gray-400 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
                    </button>
                    {open && (
                      <div className="px-5 pb-4 text-xs text-gray-300 font-sans leading-relaxed border-t border-gray-800/70 pt-3">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* 12. CREDITS & MAINTENANCE */}
          <section className="space-y-4">
            <SectionHeading
              id="credits"
              num="12"
              title="Project Identity & Maintenance"
              subtitle="Workspace versioning and repository documentation guidelines."
            />
            <div className="p-5 rounded-2xl bg-void-900 border border-gray-800 text-xs text-gray-300 space-y-2 leading-relaxed">
              <p>
                <strong>Project Name:</strong> <span className="text-gold-300 font-mono">aetheria-fullstack</span> (v2.0.0) — Aetheria: OneWar Universe &amp; Volume One (The Unwritten Absolute).
              </p>
              <p>
                <strong>Documentation Sync:</strong> Every metric on this page imports live from the frontend’s canonical data modules and media manifests—paired with GitHub-compatible documentation in the repository root <code className="text-emerald-300">README.md</code>.
              </p>
            </div>
          </section>
        </div>
      </div>

      {/* Back to Top Floating Button */}
      <button
        type="button"
        onClick={() => {
          playClick();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        aria-label="Scroll back to top"
        className="fixed bottom-5 right-5 z-40 p-3 rounded-full bg-void-900/95 border border-gold-500/45 text-gold-300 hover:bg-gold-500 hover:text-void-950 shadow-2xl transition-colors cursor-pointer"
      >
        <ArrowUp className="w-4 h-4" />
      </button>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImage(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-void-950/95 backdrop-blur-lg"
          >
            <div className="relative max-w-2xl w-full flex flex-col items-center gap-3" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                aria-label="Close preview"
                className="self-end p-2 rounded-full bg-void-900 border border-gold-500/50 text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={lightboxImage.src}
                alt={lightboxImage.title}
                className="max-h-[80vh] w-auto rounded-2xl border border-gold-400/50 object-contain shadow-2xl"
              />
              <div className="px-4 py-1.5 rounded-lg bg-void-900 border border-gray-800 text-xs font-mono text-gold-300">
                {lightboxImage.title}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
