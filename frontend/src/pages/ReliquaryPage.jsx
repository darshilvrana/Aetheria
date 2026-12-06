import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Sword,
  Shield,
  Search,
  Sparkles,
  Scale,
  X,
  BookOpen,
  Crown,
  Flame,
  ChevronRight,
  Layers,
  Filter,
  Globe,
  Clock,
  ArrowUpDown,
  Building2,
  UserCheck,
  Hammer,
  ShieldAlert,
} from 'lucide-react';
import { AetheriaSelect } from '../components/ui/AetheriaSelect.jsx';
import { ArtifactThumbnail } from '../components/ui/ArtifactVisual.jsx';
import {
  ARTIFACTS_DATA,
  ARTIFACT_TIERS,
  ARTIFACT_CATEGORIES,
  ARTIFACT_TIER_BY_ID,
} from '../data/artifacts.js';
import { CONTINENTS_DATA, getContinentName } from '../data/continents.js';
import { KINGDOMS_DATA } from '../data/worldData.js';
import { RUNES_DATA } from '../data/runes.js';
import { ERAS_DATA } from '../data/eras.js';
import { ARMORIES_DATA, ARMORIES_BY_ID } from '../data/armories.js';
import { apiClient } from '../services/api.js';
import { useAudioContext } from '../context/AudioContext.jsx';

const PAGE_SIZE = 24;

export function ReliquaryPage() {
  const { playHover, playClick } = useAudioContext();
  const [searchParams, setSearchParams] = useSearchParams();

  const [selectedTier, setSelectedTier] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedContinent, setSelectedContinent] = useState('all');
  const [selectedKingdom, setSelectedKingdom] = useState('all');
  const [selectedRune, setSelectedRune] = useState('all');
  const [selectedEra, setSelectedEra] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedCreator, setSelectedCreator] = useState('all');
  const [selectedOwner, setSelectedOwner] = useState('all');
  const [selectedArmory, setSelectedArmory] = useState(() => {
    const param = searchParams.get('armory');
    return param && ARMORIES_BY_ID[param] ? param : 'all';
  });
  const [showArmoriesPanel, setShowArmoriesPanel] = useState(() => Boolean(searchParams.get('armory')));
  const [sortBy, setSortBy] = useState('power-desc');
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);

  const [compareIds, setCompareIds] = useState([]);
  const [compareOpen, setCompareOpen] = useState(false);

  const [apiItems, setApiItems] = useState(null);
  const [apiTotal, setApiTotal] = useState(null);
  const [apiTierCounts, setApiTierCounts] = useState(null);

  useEffect(() => {
    document.title = 'The Grand Reliquary — Weapons & Artifacts | Aetheria';
  }, []);

  // Optional live PostgreSQL query with instant local fallback
  useEffect(() => {
    const controller = new AbortController();
    apiClient
      .getArtifacts(
        {
          tier: selectedTier === 'all' ? '' : selectedTier,
          category: selectedCategory === 'all' ? '' : selectedCategory,
          continent: selectedContinent === 'all' ? '' : selectedContinent,
          kingdom: selectedKingdom === 'all' ? '' : selectedKingdom,
          rune: selectedRune === 'all' ? '' : selectedRune,
          era: selectedEra === 'all' ? '' : selectedEra,
          status: selectedStatus === 'all' ? '' : selectedStatus,
          creator: selectedCreator === 'all' ? '' : selectedCreator,
          owner: selectedOwner === 'all' ? '' : selectedOwner,
          armory: selectedArmory === 'all' ? '' : selectedArmory,
          search: searchQuery.trim(),
          sort: sortBy,
          page,
          limit: PAGE_SIZE,
        },
        controller.signal
      )
      .then((res) => {
        if (Array.isArray(res?.items)) {
          setApiItems(res.items);
          setApiTotal(res.pagination?.total ?? res.items.length);
          if (res.tierCounts) setApiTierCounts(res.tierCounts);
        }
      })
      .catch(() => {
        setApiItems(null);
        setApiTotal(null);
      });

    return () => controller.abort();
  }, [
    selectedTier,
    selectedCategory,
    selectedContinent,
    selectedKingdom,
    selectedRune,
    selectedEra,
    selectedStatus,
    selectedCreator,
    selectedOwner,
    selectedArmory,
    searchQuery,
    sortBy,
    page,
  ]);

  const uniqueCreators = useMemo(
    () => Array.from(new Set(ARTIFACTS_DATA.map((a) => a.creator).filter(Boolean))).sort((a, b) => a.localeCompare(b)),
    []
  );

  const uniqueOwners = useMemo(
    () => Array.from(new Set(ARTIFACTS_DATA.map((a) => a.currentOwnerName).filter(Boolean))).sort((a, b) => a.localeCompare(b)),
    []
  );

  const uniqueStatuses = useMemo(
    () => Array.from(new Set(ARTIFACTS_DATA.map((a) => a.conditionStatus).filter(Boolean))).sort((a, b) => a.localeCompare(b)),
    []
  );

  const localTierCounts = useMemo(() => {
    const counts = {};
    for (const t of ARTIFACT_TIERS) counts[t.id] = 0;
    for (const a of ARTIFACTS_DATA) counts[a.tierId] = (counts[a.tierId] || 0) + 1;
    return counts;
  }, []);

  const tierCounts = apiTierCounts || localTierCounts;

  const localFiltered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = ARTIFACTS_DATA.filter((art) => {
      if (selectedTier !== 'all' && art.tierId !== selectedTier) return false;
      if (selectedCategory !== 'all' && !(art.categories || []).includes(selectedCategory)) return false;
      if (selectedContinent !== 'all' && !(art.associatedContinentIds || []).includes(selectedContinent)) return false;
      if (selectedKingdom !== 'all' && !(art.associatedKingdomIds || []).includes(selectedKingdom)) return false;
      if (selectedRune !== 'all' && !(art.runeIds || []).includes(selectedRune)) return false;
      if (selectedEra !== 'all' && art.creationEraId !== selectedEra) return false;
      if (selectedStatus !== 'all' && art.conditionStatus !== selectedStatus) return false;
      if (selectedCreator !== 'all' && art.creator !== selectedCreator) return false;
      if (selectedOwner !== 'all' && art.currentOwnerName !== selectedOwner) return false;
      if (selectedArmory !== 'all' && art.armoryId !== selectedArmory) return false;
      if (!q) return true;
      return (
        art.name.toLowerCase().includes(q) ||
        (art.alternateName || '').toLowerCase().includes(q) ||
        (art.creator || '').toLowerCase().includes(q) ||
        (art.currentOwnerName || '').toLowerCase().includes(q) ||
        (art.origin || '').toLowerCase().includes(q)
      );
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'power-asc') return a.powerLevel - b.powerLevel || a.name.localeCompare(b.name);
      if (sortBy === 'tier-asc') return a.tierNumber - b.tierNumber || a.powerLevel - b.powerLevel;
      if (sortBy === 'name-asc') return a.name.localeCompare(b.name);
      return b.powerLevel - a.powerLevel || a.name.localeCompare(b.name);
    });
  }, [
    selectedTier,
    selectedCategory,
    selectedContinent,
    selectedKingdom,
    selectedRune,
    selectedEra,
    selectedStatus,
    selectedCreator,
    selectedOwner,
    selectedArmory,
    searchQuery,
    sortBy,
  ]);

  const totalCount = apiTotal !== null ? apiTotal : localFiltered.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE));
  const displayedItems =
    apiItems !== null ? apiItems : localFiltered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const compareArtifacts = useMemo(
    () => ARTIFACTS_DATA.filter((a) => compareIds.includes(a.id)),
    [compareIds]
  );

  const toggleCompare = (artId) => {
    playClick();
    setCompareIds((prev) => {
      if (prev.includes(artId)) return prev.filter((x) => x !== artId);
      if (prev.length >= 3) return [...prev.slice(1), artId];
      return [...prev, artId];
    });
  };

  const resetFilters = () => {
    playClick();
    setSelectedTier('all');
    setSelectedCategory('all');
    setSelectedContinent('all');
    setSelectedKingdom('all');
    setSelectedRune('all');
    setSelectedEra('all');
    setSelectedStatus('all');
    setSelectedCreator('all');
    setSelectedOwner('all');
    setSelectedArmory('all');
    setSearchParams({}, { replace: true });
    setSearchQuery('');
    setSortBy('power-desc');
    setPage(1);
  };

  return (
    <main className="min-h-screen bg-void-950 text-white pt-24 pb-24 px-4 md:px-10">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto space-y-4">
          <span className="text-xs font-mono text-gold-400 uppercase tracking-[0.28em] block">
            CANONICAL ARMORY • TIERS I–VIII • 0–999 SCALING &amp; LEVEL 1000 HORIZON
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
            THE GRAND RELIQUARY
          </h1>
          <p className="text-sm md:text-base text-gray-300 font-sans leading-relaxed">
            Authoritative archive of Aetheria’s weapons, royal regalia, cathedral keys, runepunk instruments,
            and Primordial relics—cross-referenced live with their creators, sovereign owners, 52 kingdoms, runes, and novel chapters.
          </p>

          <div className="inline-flex flex-wrap items-center justify-center gap-3 px-5 py-2 rounded-full bg-void-900 border border-gray-800 text-xs font-mono text-gray-300">
            <span className="text-emerald-400 font-bold flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" /> {ARTIFACTS_DATA.length.toLocaleString()} Indexed Artifacts
            </span>
            <span className="text-gray-600">•</span>
            <span className="text-gold-400 font-bold">8 Power Classifications</span>
            <span className="text-gray-600">•</span>
            <span className="text-sky-300">{ARTIFACT_CATEGORIES.length} Weapon &amp; Relic Categories</span>
            <span className="text-gray-600">•</span>
            <button
              type="button"
              onClick={() => {
                playClick();
                setShowArmoriesPanel((p) => !p);
              }}
              className="text-amber-300 font-bold hover:text-gold-300 underline decoration-dotted cursor-pointer flex items-center gap-1"
            >
              <Building2 className="w-3.5 h-3.5" /> {ARMORIES_DATA.length} Royal Armories &amp; Ancient Vaults
            </button>
          </div>
        </div>

        {/* Collapsible Royal Armories, Imperial Arsenals & Ancient Vaults Registry */}
        {showArmoriesPanel && (
          <div className="p-6 rounded-2xl bg-void-900 border border-amber-500/35 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-800 pb-3">
              <div>
                <h2 className="font-serif font-bold text-lg text-white flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-gold-400" /> Royal Armories, Imperial Arsenals &amp; Ancient Vaults ({ARMORIES_DATA.length})
                </h2>
                <p className="text-xs text-gray-400 font-sans mt-0.5">
                  Click any foundry or repository to filter its forged blades, containment relics, and sovereign treasuries below.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowArmoriesPanel(false)}
                className="p-1.5 rounded-lg bg-void-950 border border-gray-800 text-gray-400 hover:text-white cursor-pointer"
                aria-label="Hide armories registry"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              {ARMORIES_DATA.map((arm) => {
                const isSelectedArm = selectedArmory === arm.id;
                return (
                  <button
                    key={arm.id}
                    type="button"
                    onClick={() => {
                      playClick();
                      const next = isSelectedArm ? 'all' : arm.id;
                      setSelectedArmory(next);
                      setSearchParams(next === 'all' ? {} : { armory: next }, { replace: true });
                      setPage(1);
                    }}
                    className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer space-y-1.5 ${
                      isSelectedArm
                        ? 'bg-amber-500/15 border-gold-400 shadow-[0_0_15px_rgba(245,158,11,0.2)]'
                        : 'bg-void-950 border-gray-800 hover:border-gold-500/40'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1 text-[10px] font-mono">
                      <span className="text-gold-400 font-bold uppercase">{arm.category}</span>
                      <span className="text-emerald-400">{arm.foundedDate}</span>
                    </div>
                    <div className="font-serif font-bold text-sm text-white leading-snug">{arm.name}</div>
                    <div className="text-[11px] text-gray-400 font-sans line-clamp-2">{arm.purpose}</div>
                    <div className="text-[10px] font-mono text-sky-300 truncate">{getContinentName(arm.continentId)} • {arm.currentCondition.split('(')[0].trim()}</div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* 8-Tier Horizontal Navigation Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-9 gap-2">
          <button
            type="button"
            onClick={() => {
              playClick();
              setSelectedTier('all');
              setPage(1);
            }}
            className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
              selectedTier === 'all'
                ? 'bg-gold-500 text-void-950 border-gold-400 font-bold shadow-[0_0_18px_rgba(245,158,11,0.3)]'
                : 'bg-void-900 border-gray-800 text-gray-300 hover:border-gold-500/40'
            }`}
          >
            <div className="text-[10px] font-mono uppercase opacity-80">All Tiers</div>
            <div className="font-serif text-sm font-extrabold mt-0.5">{ARTIFACTS_DATA.length} Items</div>
          </button>

          {ARTIFACT_TIERS.map((tier) => {
            const active = selectedTier === tier.id;
            const count = tierCounts[tier.id] ?? 0;
            return (
              <button
                key={tier.id}
                type="button"
                onClick={() => {
                  playClick();
                  setSelectedTier(tier.id);
                  setPage(1);
                }}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                  active
                    ? 'bg-gold-500 text-void-950 border-gold-400 font-bold shadow-[0_0_18px_rgba(245,158,11,0.3)]'
                    : 'bg-void-900 border-gray-800 text-gray-300 hover:border-gold-500/40'
                }`}
              >
                <div className="text-[10px] font-mono uppercase opacity-80">Tier {tier.tierNumber}</div>
                <div className="font-serif text-xs font-bold truncate mt-0.5">{tier.shortName}</div>
                <div className={`text-[10px] font-mono mt-0.5 ${active ? 'text-void-950/80' : 'text-emerald-400'}`}>
                  {count} entries
                </div>
              </button>
            );
          })}
        </div>

        {/* Multi-Dimensional Filter & Search Bar */}
        <div className="p-5 rounded-2xl bg-void-900/90 border border-gray-800 space-y-4">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setPage(1);
                }}
                placeholder="Search artifact name, alternate title, creator, current owner, or kingdom..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-void-950 border border-gray-800 text-xs sm:text-sm text-gray-100 placeholder-gray-500 focus:outline-none focus:border-gold-500/60"
              />
            </div>

            <div className="flex items-center gap-2">
              <div className="min-w-[205px] flex-1 sm:flex-initial">
                <AetheriaSelect
                  ariaLabel="Sort artifacts"
                  icon={ArrowUpDown}
                  variant="emerald"
                  value={sortBy}
                  onChange={(val) => {
                    setSortBy(val);
                    setPage(1);
                  }}
                  options={[
                    { value: 'power-desc', label: 'Sort: Power High → Low' },
                    { value: 'power-asc', label: 'Sort: Power Low → High' },
                    { value: 'tier-asc', label: 'Sort: Tier 1 → Tier 8' },
                    { value: 'name-asc', label: 'Sort: Name A → Z' },
                  ]}
                />
              </div>

              <button
                type="button"
                onClick={resetFilters}
                className="px-3.5 py-2.5 rounded-xl bg-void-950 border border-gray-800 hover:border-gold-500/50 text-xs font-mono text-gray-400 hover:text-gold-300 cursor-pointer transition-colors shrink-0"
              >
                Reset
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 text-xs font-mono">
            <AetheriaSelect
              ariaLabel="Filter by weapon category"
              icon={Sword}
              variant="compact"
              searchable
              searchPlaceholder="Filter weapon category..."
              value={selectedCategory}
              onChange={(val) => {
                setSelectedCategory(val);
                setPage(1);
              }}
              options={[
                { value: 'all', label: 'All Weapon Categories', badge: `${ARTIFACT_CATEGORIES.length}` },
                ...ARTIFACT_CATEGORIES.map((cat) => ({ value: cat, label: cat })),
              ]}
            />

            <AetheriaSelect
              ariaLabel="Filter by continent"
              icon={Globe}
              variant="compact"
              value={selectedContinent}
              onChange={(val) => {
                setSelectedContinent(val);
                setSelectedKingdom('all');
                setPage(1);
              }}
              options={[
                { value: 'all', label: 'All 7 Continents', badge: '7' },
                ...CONTINENTS_DATA.map((c) => ({
                  value: c.id,
                  label: c.name,
                  meta: c.title,
                  color: c.accentGlow || c.color,
                })),
              ]}
            />

            <AetheriaSelect
              ariaLabel="Filter by kingdom"
              icon={Crown}
              variant="compact"
              searchable
              searchPlaceholder="Search forged kingdom..."
              value={selectedKingdom}
              onChange={(val) => {
                setSelectedKingdom(val);
                setPage(1);
              }}
              options={[
                { value: 'all', label: 'All 52 Kingdoms', badge: '52' },
                ...KINGDOMS_DATA.filter(
                  (k) => selectedContinent === 'all' || k.continentId === selectedContinent
                ).map((k) => ({
                  value: k.id,
                  label: k.name,
                  meta: getContinentName(k.continentId),
                })),
              ]}
            />

            <AetheriaSelect
              ariaLabel="Filter by elemental rune"
              icon={Sparkles}
              variant="compact"
              value={selectedRune}
              onChange={(val) => {
                setSelectedRune(val);
                setPage(1);
              }}
              options={[
                { value: 'all', label: 'All Elemental Runes', badge: `${RUNES_DATA.length}` },
                ...RUNES_DATA.map((r) => ({
                  value: r.id,
                  label: r.name,
                  glyph: r.glyph,
                  color: r.color,
                })),
              ]}
            />

            <AetheriaSelect
              ariaLabel="Filter by historical era"
              icon={Clock}
              variant="compact"
              value={selectedEra}
              onChange={(val) => {
                setSelectedEra(val);
                setPage(1);
              }}
              options={[
                { value: 'all', label: 'All Historical Eras' },
                ...ERAS_DATA.filter((e) => !e.isFuture).map((e) => ({
                  value: e.id,
                  label: e.name,
                  badge: e.roman,
                })),
              ]}
            />

            <AetheriaSelect
              ariaLabel="Filter by royal armory or vault"
              icon={Building2}
              variant="compact"
              searchable
              searchPlaceholder="Search armory or forge..."
              value={selectedArmory}
              onChange={(val) => {
                setSelectedArmory(val);
                setSearchParams(val === 'all' ? {} : { armory: val }, { replace: true });
                setPage(1);
              }}
              options={[
                { value: 'all', label: 'All Royal Armories & Vaults', badge: `${ARMORIES_DATA.length}` },
                ...ARMORIES_DATA.map((arm) => ({
                  value: arm.id,
                  label: arm.name,
                  meta: `${arm.category} • ${getContinentName(arm.continentId)}`,
                })),
              ]}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-mono">
            <AetheriaSelect
              ariaLabel="Filter by relic condition status"
              icon={ShieldAlert}
              variant="compact"
              value={selectedStatus}
              onChange={(val) => {
                setSelectedStatus(val);
                setPage(1);
              }}
              options={[
                { value: 'all', label: 'All Relic Statuses', badge: `${uniqueStatuses.length}` },
                ...uniqueStatuses.map((st) => ({
                  value: st,
                  label: st,
                })),
              ]}
            />

            <AetheriaSelect
              ariaLabel="Filter by relic creator or forge"
              icon={Hammer}
              variant="compact"
              searchable
              searchPlaceholder="Search creator or artificer..."
              value={selectedCreator}
              onChange={(val) => {
                setSelectedCreator(val);
                setPage(1);
              }}
              options={[
                { value: 'all', label: 'All Creators & Artificers', badge: `${uniqueCreators.length}` },
                ...uniqueCreators.map((cr) => ({
                  value: cr,
                  label: cr,
                })),
              ]}
            />

            <AetheriaSelect
              ariaLabel="Filter by current owner or custodian"
              icon={UserCheck}
              variant="compact"
              searchable
              searchPlaceholder="Search current holder or custodian..."
              value={selectedOwner}
              onChange={(val) => {
                setSelectedOwner(val);
                setPage(1);
              }}
              options={[
                { value: 'all', label: 'All Current Holders', badge: `${uniqueOwners.length}` },
                ...uniqueOwners.map((ow) => ({
                  value: ow,
                  label: ow,
                })),
              ]}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-gray-400 border-t border-gray-800/80 pt-3">
            <span className="flex items-center gap-1.5">
              <Filter className="w-3.5 h-3.5 text-gold-400" /> Showing <strong className="text-white">{displayedItems.length}</strong> of{' '}
              <strong className="text-emerald-400">{totalCount.toLocaleString()}</strong> matching entries (Page {page} / {totalPages})
            </span>

            {compareIds.length > 0 && (
              <button
                type="button"
                onClick={() => setCompareOpen((p) => !p)}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-amber-500/20 border border-amber-500/40 text-amber-300 font-bold cursor-pointer"
              >
                <Scale className="w-3.5 h-3.5" />
                {compareOpen ? 'Hide Comparison' : `Compare Selected (${compareIds.length}/3)`}
              </button>
            )}
          </div>
        </div>

        {/* Interactive Side-by-Side Comparison Panel */}
        {compareOpen && compareArtifacts.length > 0 && (
          <div className="p-6 rounded-2xl bg-void-900 border border-gold-500/40 space-y-4">
            <div className="flex items-center justify-between border-b border-gray-800 pb-3">
              <h2 className="font-serif font-bold text-lg text-white flex items-center gap-2">
                <Scale className="w-5 h-5 text-gold-400" /> Reliquary Comparison Matrix
              </h2>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setCompareIds([]);
                    setCompareOpen(false);
                  }}
                  className="text-xs font-mono text-gray-400 hover:text-rose-400 cursor-pointer"
                >
                  Clear All
                </button>
                <button
                  type="button"
                  aria-label="Close artifact comparison"
                  onClick={() => setCompareOpen(false)}
                  className="p-1.5 rounded-lg bg-void-950 border border-gray-800 text-gray-400 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              {compareArtifacts.map((art) => (
                <div key={art.id} className="p-4 rounded-xl bg-void-950 border border-gray-800 space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <ArtifactThumbnail artifact={art} size="sm" />
                      <div className="min-w-0">
                        <span className="text-[10px] font-mono text-gold-400 uppercase font-bold block truncate">{art.classification}</span>
                        <h3 className="font-serif font-bold text-base text-white truncate">{art.name}</h3>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 font-mono text-[10px] font-bold shrink-0">
                      Lv {art.powerLevel}
                    </span>
                  </div>
                  <div className="space-y-1 text-[11px] font-sans text-gray-300">
                    <div><strong className="text-gray-400">Type:</strong> {art.typeCategory}</div>
                    <div><strong className="text-gray-400">Material:</strong> {art.materialComposition}</div>
                    <div><strong className="text-gray-400">Affinity:</strong> {art.elementalAffinity}</div>
                    <div><strong className="text-gray-400">Owner:</strong> {art.currentOwnerName}</div>
                    <div><strong className="text-gray-400">Weakness:</strong> {art.limitationsAndWeaknesses}</div>
                    <div><strong className="text-gray-400">Chapters:</strong> {art.chapterIds?.length ? art.chapterIds.map((c) => `Ch.${c}`).join(', ') : 'World Lore Archive'}</div>
                  </div>
                  <Link
                    to={`/reliquary/${art.slug}`}
                    className="inline-flex items-center gap-1 text-[11px] font-mono text-gold-400 hover:underline pt-1"
                  >
                    Inspect Full Record <ChevronRight className="w-3 h-3" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Artifact Cards Grid */}
        {displayedItems.length === 0 ? (
          <div className="p-12 rounded-2xl bg-void-900 border border-gray-800 text-center space-y-3">
            <Sword className="w-10 h-10 text-gray-600 mx-auto" />
            <h2 className="font-serif text-xl font-bold text-white">No Matching Relics Found</h2>
            <p className="text-xs text-gray-400">Adjust your tier, category, continent, or keyword filters.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedItems.map((art) => {
              const tierMeta = ARTIFACT_TIER_BY_ID[art.tierId] || ARTIFACT_TIERS[0];
              const isCompared = compareIds.includes(art.id);
              return (
                <motion.div
                  key={art.id}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="p-6 rounded-2xl bg-void-900/90 border border-gray-800 hover:border-gold-500/60 shadow-xl flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono">
                      <span className={`px-2.5 py-0.5 rounded-full border font-bold uppercase ${tierMeta.badgeClass}`}>
                        Tier {art.tierNumber} • {tierMeta.shortName}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-void-950 border border-gray-800 text-gold-300 font-bold">
                        Lv {art.powerLevel} • {art.conditionStatus}
                      </span>
                    </div>

                    <ArtifactThumbnail artifact={art} variant="card" />

                    <div>
                      <h2 className="font-serif font-extrabold text-lg text-white leading-snug">
                        {art.name}
                      </h2>
                      <p className="text-[11px] font-mono text-emerald-400 mt-0.5">{art.typeCategory}</p>
                    </div>

                    <p className="text-xs text-gray-300 font-sans leading-relaxed line-clamp-3">
                      {art.appearance}
                    </p>

                    <div className="p-3 rounded-xl bg-void-950 border border-gray-800/80 space-y-1 text-[11px] font-mono">
                      <div className="text-gray-400 truncate">
                        <span className="text-gray-500">Creator:</span> {art.creator}
                      </div>
                      <div className="text-gray-400 truncate">
                        <span className="text-gray-500">Origin:</span> {art.origin}
                      </div>
                      <div className="text-gray-300 truncate">
                        <span className="text-gray-500">Holder:</span> {art.currentOwnerName}
                      </div>
                      {art.chapterIds?.length > 0 && (
                        <div className="text-emerald-400 flex items-center gap-1">
                          <BookOpen className="w-3 h-3 shrink-0" />
                          <span className="truncate">
                            Novel: {art.chapterIds.map((cid) => `Ch.${cid}`).join(', ')}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-2 border-t border-gray-800/80">
                    <Link
                      to={`/reliquary/${art.slug}`}
                      onMouseEnter={playHover}
                      onClick={playClick}
                      className="flex-1 py-2.5 px-3 rounded-xl bg-gradient-to-r from-gold-500 to-amber-600 text-void-950 font-serif font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5"
                    >
                      Inspect Relic <ChevronRight className="w-3.5 h-3.5" />
                    </Link>

                    <button
                      type="button"
                      aria-label={`Compare ${art.name || 'relic'} side-by-side`}
                      onClick={() => toggleCompare(art.id)}
                      className={`py-2.5 px-3 rounded-xl border text-[11px] font-mono cursor-pointer transition-colors ${
                        isCompared
                          ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300 font-bold'
                          : 'bg-void-950 border-gray-800 text-gray-400 hover:border-gold-500/40'
                      }`}
                      title="Compare side-by-side"
                    >
                      <Scale className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => {
                playClick();
                setPage((p) => Math.max(1, p - 1));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-4 py-2 rounded-xl bg-void-900 border border-gray-800 text-xs font-mono text-gray-300 disabled:opacity-40 cursor-pointer"
            >
              Previous
            </button>
            <span className="px-4 py-2 text-xs font-mono text-gold-400">
              Page {page} of {totalPages}
            </span>
            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => {
                playClick();
                setPage((p) => Math.min(totalPages, p + 1));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-4 py-2 rounded-xl bg-void-900 border border-gray-800 text-xs font-mono text-gray-300 disabled:opacity-40 cursor-pointer"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
