import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Bookmark,
  SlidersHorizontal,
  Bell,
  Settings,
  User,
  LogOut,
  FileEdit,
  Menu,
  X,
  ChevronDown,
  Sun,
  Moon,
  Volume2,
  VolumeX,
  Shield,
  BookOpen,
  Globe,
  Flame,
  Users,
  Swords,
  Award,
  Crown,
  Building2,
} from 'lucide-react';
import { useAudioContext } from '../../context/AudioContext.jsx';
import { useTheme } from '../../context/ThemeContext.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { UserAvatar } from './UserAvatar.jsx';

const NAV_GROUPS = [
  {
    id: 'realms',
    label: 'Realms',
    drawerTitle: 'Realms & Atlas',
    items: [
      { name: 'World', href: '/world', icon: Globe, desc: '7 Continents & 3D Map' },
      { name: 'Kingdoms', href: '/kingdoms', icon: Crown, desc: '52 Sovereign Realms' },
      { name: 'Empires', href: '/empires', icon: Building2, desc: '7 Imperial Hegemonies' },
    ],
  },
  {
    id: 'lore',
    label: 'Lore',
    drawerTitle: 'Lore & Supremacy',
    items: [
      { name: 'Timeline', href: '/timeline', icon: Flame, desc: '4 Eras of History' },
      { name: 'Runes', href: '/runes', icon: Shield, desc: 'Elemental Magic Matrix' },
      { name: 'Reliquary', href: '/reliquary', icon: Crown, desc: '535+ Weapons & Relics' },
      { name: 'Supremes', href: '/supremes', icon: Users, desc: 'Apex Leaders & Tiers' },
    ],
  },
  {
    id: 'chronicles',
    label: 'Chronicles',
    drawerTitle: 'War & Chronicle',
    items: [
      { name: 'Wars', href: '/wars', icon: Swords, desc: 'Continental Frontlines' },
      { name: 'Progression', href: '/progression', icon: Award, desc: '16-Rank Ascension' },
      { name: 'Chapters', href: '/chapters', icon: BookOpen, desc: 'Webnovel Library' },
    ],
  },
];

// Compact laptop/tablet-landscape (lg through xl) structure using grouped dropdowns to prevent crowding
const COMPACT_NAV_ITEMS = [
  { type: 'group', group: NAV_GROUPS[0] }, // Realms
  { type: 'group', group: NAV_GROUPS[1] }, // Lore (includes Timeline, Runes, Reliquary, Supremes)
  { type: 'link', item: NAV_GROUPS[1].items[2] }, // Direct Reliquary quick access
  { type: 'group', group: NAV_GROUPS[2] }, // Chronicles (Wars, Progression, Chapters)
];

export function Navigation() {
  const { isMuted, toggleMute, playHover, playClick } = useAudioContext();
  const { theme, toggleTheme } = useTheme();
  const { user, logout, continueReading, unreadNotifications } = useAuth();
  const { pathname } = useLocation();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const navRef = useRef(null);

  const isLinkActive = (href) =>
    pathname === href || (href !== '/' && pathname.startsWith(href));

  const isGroupActive = (group) =>
    group.items.some((item) => isLinkActive(item.href));

  // Close menus on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  // Subtle scroll depth state
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close dropdowns/drawer on Escape or outside click
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setIsMobileMenuOpen(false);
      }
    };
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <header
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 nav-header transition-all duration-300 ${
        isScrolled ? 'nav-header-scrolled' : ''
      }`}
    >
      {/* Top subtle emerald-to-gold micro shimmer */}
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-emerald-400/25 to-transparent pointer-events-none" />

      <div className="w-full max-w-[1560px] mx-auto px-3 sm:px-6 lg:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-2 sm:gap-4">
        {/* Left: Brand Identity */}
        <Link
          to="/"
          onMouseEnter={playHover}
          onClick={() => {
            playClick();
            setIsMobileMenuOpen(false);
            setOpenDropdown(null);
          }}
          className="flex items-center gap-2 sm:gap-3 group flex-shrink-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400/70"
        >
          <div className="nav-crest relative w-9 h-9 rounded-lg bg-void-900/95 border border-gold-500/40 flex items-center justify-center shadow-[0_0_14px_rgba(245,158,11,0.18)] group-hover:border-gold-400/80 group-hover:shadow-[0_0_20px_rgba(245,158,11,0.35)] transition-all duration-300 overflow-hidden">
            <span className="absolute inset-0 bg-gradient-to-tr from-emerald-500/10 via-transparent to-gold-400/15 opacity-60 group-hover:opacity-100 transition-opacity" />
            <Shield className="w-4 h-4 text-gold-400 relative z-10 transition-transform duration-300 group-hover:scale-105" />
          </div>
          <div className="flex flex-col select-none">
            <span className="nav-brand-title font-serif font-extrabold text-[15px] sm:text-base tracking-[0.2em] leading-none bg-gradient-to-b from-gold-400 via-amber-200 to-gold-500 bg-clip-text text-transparent drop-shadow-[0_0_12px_rgba(245,158,11,0.3)]">
              AETHERIA
            </span>
            <span className="nav-brand-sub text-[8px] sm:text-[8.5px] font-mono text-emerald-400/90 tracking-[0.24em] font-semibold uppercase mt-1 leading-none">
              ONEWAR UNIVERSE
            </span>
          </div>
        </Link>

        {/* Center (Wide Desktop 2xl+): All 10 links in 3 clean editorial clusters */}
        <nav
          aria-label="Primary Navigation"
          className="hidden 2xl:flex items-center justify-center flex-1 min-w-0 px-2"
        >
          <div className="flex items-center">
            {NAV_GROUPS.map((group, groupIdx) => (
              <React.Fragment key={group.id}>
                {groupIdx > 0 && (
                  <span
                    aria-hidden="true"
                    className="h-3.5 w-px bg-gradient-to-b from-transparent via-gold-500/30 to-transparent mx-2 flex-shrink-0"
                  />
                )}
                <div className="flex items-center gap-0.5">
                  {group.items.map((link) => {
                    const active = isLinkActive(link.href);
                    return (
                      <Link
                        key={link.name}
                        to={link.href}
                        onMouseEnter={playHover}
                        onClick={playClick}
                        aria-current={active ? 'page' : undefined}
                        className={`group relative px-2.5 py-2 rounded-md font-serif font-semibold text-[11px] uppercase tracking-[0.09em] whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400/70 ${
                          active
                            ? 'nav-link-active text-gold-400 bg-gold-500/[0.08]'
                            : 'nav-link-inactive text-slate-300/90 hover:text-gold-400 hover:bg-gold-500/[0.05]'
                        }`}
                      >
                        <span className="relative z-10">{link.name}</span>

                        {/* Hover subtle underline for inactive items */}
                        {!active && (
                          <span
                            aria-hidden="true"
                            className="absolute bottom-1 left-2.5 right-2.5 h-[1px] bg-gradient-to-r from-transparent via-gold-400/60 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-center"
                          />
                        )}

                        {/* Active refined gold highlight bar */}
                        {active && (
                          <motion.span
                            layoutId="desktop-nav-active-bar"
                            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                            className="nav-active-bar absolute bottom-0.5 left-2 right-2 h-[2px] rounded-full bg-gradient-to-r from-transparent via-gold-400 to-transparent shadow-[0_0_10px_rgba(245,158,11,0.85)]"
                          />
                        )}
                      </Link>
                    );
                  })}
                </div>
              </React.Fragment>
            ))}
          </div>
        </nav>

        {/* Center (Laptop & Tablet Landscape lg through xl): Grouped dropdowns */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex 2xl:hidden items-center justify-center gap-1.5 flex-1 min-w-0 px-2"
        >
          {COMPACT_NAV_ITEMS.map((entry) => {
            if (entry.type === 'link') {
              const link = entry.item;
              const active = isLinkActive(link.href);
              return (
                <Link
                  key={link.name}
                  to={link.href}
                  onMouseEnter={playHover}
                  onClick={playClick}
                  aria-current={active ? 'page' : undefined}
                  className={`relative px-3 py-2 rounded-md font-serif font-semibold text-[11.5px] uppercase tracking-[0.11em] whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400/70 ${
                    active
                      ? 'nav-link-active text-gold-400 bg-gold-500/[0.08]'
                      : 'nav-link-inactive text-slate-300/90 hover:text-gold-400 hover:bg-gold-500/[0.05]'
                  }`}
                >
                  {link.name}
                  {active && (
                    <span className="nav-active-bar absolute bottom-0.5 left-2.5 right-2.5 h-[2px] rounded-full bg-gradient-to-r from-transparent via-gold-400 to-transparent shadow-[0_0_10px_rgba(245,158,11,0.85)]" />
                  )}
                </Link>
              );
            }

            const { group } = entry;
            const active = isGroupActive(group);
            const isOpen = openDropdown === group.id;

            return (
              <div
                key={group.id}
                className="relative"
                onMouseEnter={() => setOpenDropdown(group.id)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  onMouseEnter={playHover}
                  onClick={() => {
                    playClick();
                    setOpenDropdown(isOpen ? null : group.id);
                  }}
                  aria-expanded={isOpen}
                  aria-haspopup="menu"
                  className={`relative flex items-center gap-1.5 px-3 py-2 rounded-md font-serif font-semibold text-[11.5px] uppercase tracking-[0.11em] whitespace-nowrap transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400/70 ${
                    active || isOpen
                      ? 'nav-link-active text-gold-400 bg-gold-500/[0.08]'
                      : 'nav-link-inactive text-slate-300/90 hover:text-gold-400 hover:bg-gold-500/[0.05]'
                  }`}
                >
                  <span>{group.label}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-gold-400' : 'opacity-70'
                    }`}
                  />
                  {active && (
                    <span className="nav-active-bar absolute bottom-0.5 left-2.5 right-2.5 h-[2px] rounded-full bg-gradient-to-r from-transparent via-gold-400 to-transparent shadow-[0_0_10px_rgba(245,158,11,0.85)]" />
                  )}
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.98 }}
                      transition={{ duration: 0.16, ease: 'easeOut' }}
                      role="menu"
                      className="nav-dropdown absolute left-1/2 -translate-x-1/2 top-full pt-2 w-60 z-50"
                    >
                      <div className="nav-dropdown-panel rounded-xl bg-void-950/95 border border-gold-500/25 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.85)] p-1.5 overflow-hidden">
                        {group.items.map((subItem) => {
                          const Icon = subItem.icon;
                          const subActive = isLinkActive(subItem.href);
                          return (
                            <Link
                              key={subItem.href}
                              to={subItem.href}
                              role="menuitem"
                              onMouseEnter={playHover}
                              onClick={() => {
                                playClick();
                                setOpenDropdown(null);
                              }}
                              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-150 ${
                                subActive
                                  ? 'nav-link-active bg-gold-500/15 text-gold-400 border border-gold-500/35'
                                  : 'nav-link-inactive text-slate-200 hover:bg-gold-500/10 hover:text-gold-400 border border-transparent'
                              }`}
                            >
                              <div className="w-7 h-7 rounded-md bg-void-900/90 border border-gold-500/20 flex items-center justify-center flex-shrink-0">
                                <Icon className="w-3.5 h-3.5 text-gold-400" />
                              </div>
                              <div className="flex flex-col min-w-0">
                                <span className="font-serif font-bold text-xs tracking-wider uppercase leading-tight">
                                  {subItem.name}
                                </span>
                                <span className="text-[10px] font-sans text-slate-400 truncate mt-0.5">
                                  {subItem.desc}
                                </span>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        {/* Right: Utility Toggles, Primary CTA & Mobile Toggle */}
        <div className="flex items-center gap-2.5 flex-shrink-0">
          {/* Unified Theme & Sound Control Capsule */}
          <div className="nav-control-group flex items-center p-0.5 rounded-lg bg-void-900/80 border border-gold-500/20 backdrop-blur-md">
            <button
              type="button"
              onClick={() => {
                playClick();
                toggleTheme();
              }}
              onMouseEnter={playHover}
              className="w-8 h-8 rounded-md flex items-center justify-center text-slate-300 hover:text-gold-400 hover:bg-gold-500/10 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400/70"
              title={theme === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
              aria-label={theme === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-gold-400 drop-shadow-[0_0_6px_rgba(245,158,11,0.5)]" />
              ) : (
                <Moon className="w-4 h-4 text-amber-700" />
              )}
            </button>

            <span aria-hidden="true" className="w-px h-4 bg-gold-500/20 mx-0.5" />

            <button
              type="button"
              onClick={() => {
                playClick();
                toggleMute();
              }}
              onMouseEnter={playHover}
              className="w-8 h-8 rounded-md flex items-center justify-center text-slate-300 hover:bg-emerald-500/10 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400/70"
              title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
              aria-label={isMuted ? 'Unmute Audio' : 'Mute Audio'}
              aria-pressed={!isMuted}
            >
              {isMuted ? (
                <VolumeX className="w-4 h-4 text-rose-400" />
              ) : (
                <Volume2 className="w-4 h-4 text-emerald-400 drop-shadow-[0_0_6px_rgba(0,255,157,0.45)]" />
              )}
            </button>
          </div>

          <span
            aria-hidden="true"
            className="hidden sm:block w-px h-5 bg-gold-500/20"
          />

          {/* Account / Sign In Controls */}
          {user ? (
            <div className="hidden sm:flex items-center gap-1.5 relative">
              {user.role === 'admin' && (
                <Link
                  to="/admin"
                  onMouseEnter={playHover}
                  onClick={playClick}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-gold-500/15 border border-gold-500/40 text-gold-300 hover:bg-gold-500/25 text-[10.5px] font-mono uppercase tracking-wider transition-colors"
                  title="Author Chapter CMS"
                >
                  <FileEdit className="w-3.5 h-3.5" />
                  <span>CMS</span>
                </Link>
              )}

              <div className="relative">
                <button
                  type="button"
                  onMouseEnter={playHover}
                  onClick={() => {
                    playClick();
                    setOpenDropdown(openDropdown === 'account' ? null : 'account');
                  }}
                  aria-expanded={openDropdown === 'account'}
                  className="nav-control-group inline-flex items-center gap-2 pl-1.5 pr-2.5 py-1 rounded-lg bg-void-900/85 border border-gold-500/30 hover:border-gold-400/70 text-[11px] font-mono text-slate-100 cursor-pointer transition-all"
                >
                  <UserAvatar user={user} size="sm" />
                  <span className="max-w-[96px] truncate font-bold">
                    {user.displayName || user.username}
                  </span>
                  {unreadNotifications > 0 && (
                    <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.85)]" />
                  )}
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-gold-400 transition-transform ${
                      openDropdown === 'account' ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {openDropdown === 'account' && (
                    <motion.div
                      initial={{ opacity: 0, y: 6, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.98 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 top-full mt-2 w-60 rounded-xl bg-void-950/98 border border-gold-500/30 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.9)] p-1.5 z-50 space-y-0.5"
                    >
                      <div className="px-3 py-2 border-b border-gray-800/80 mb-1">
                        <div className="text-xs font-serif font-bold text-white truncate">
                          {user.displayName || user.username}
                        </div>
                        <div className="text-[10px] font-mono text-gray-400 truncate">
                          @{user.username}
                        </div>
                      </div>

                      {continueReading && (
                        <Link
                          to={`/chapters/${continueReading.chapterId}?resume=1`}
                          onClick={() => setOpenDropdown(null)}
                          className="flex items-center justify-between px-3 py-2 rounded-lg bg-gold-500/15 text-gold-300 hover:bg-gold-500/25 text-xs font-mono font-bold"
                        >
                          <span className="flex items-center gap-2 truncate">
                            <BookOpen className="w-3.5 h-3.5 shrink-0" /> Continue Ch. {continueReading.chapterId}
                          </span>
                          <span className="text-[10px]">{continueReading.percent}%</span>
                        </Link>
                      )}

                      {[
                        { to: '/dashboard', icon: LayoutDashboard, label: 'Personal Archive' },
                        { to: '/dashboard?tab=library', icon: Bookmark, label: 'Personal Library' },
                        { to: '/dashboard?tab=preferences', icon: SlidersHorizontal, label: 'Reader Preferences' },
                        {
                          to: '/dashboard?tab=notifications',
                          icon: Bell,
                          label: 'Notifications',
                          badge: unreadNotifications,
                        },
                        { to: '/dashboard?tab=settings', icon: Settings, label: 'Account Settings' },
                      ].map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.to}
                            to={item.to}
                            onClick={() => {
                              playClick();
                              setOpenDropdown(null);
                            }}
                            className="flex items-center justify-between px-3 py-2 rounded-lg text-xs font-mono text-slate-200 hover:text-gold-300 hover:bg-gold-500/10 transition-colors"
                          >
                            <span className="flex items-center gap-2">
                              <Icon className="w-3.5 h-3.5 text-gold-400" />
                              {item.label}
                            </span>
                            {item.badge > 0 && (
                              <span className="px-1.5 py-0.5 rounded-full bg-emerald-500 text-void-950 text-[10px] font-bold">
                                {item.badge}
                              </span>
                            )}
                          </Link>
                        );
                      })}

                      <div className="pt-1 mt-1 border-t border-gray-800/80">
                        <button
                          type="button"
                          onClick={() => {
                            playClick();
                            setOpenDropdown(null);
                            logout();
                          }}
                          className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-mono text-rose-300 hover:bg-rose-500/10 cursor-pointer"
                        >
                          <LogOut className="w-3.5 h-3.5" />
                          <span>Sign Out</span>
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          ) : (
            <Link
              to="/login"
              onMouseEnter={playHover}
              onClick={playClick}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-void-900/85 border border-gold-500/30 text-slate-200 hover:text-gold-400 hover:border-gold-400/60 font-mono text-[11px] uppercase tracking-wider transition-all"
            >
              <User className="w-3.5 h-3.5 text-gold-400" />
              <span>Sign In</span>
            </Link>
          )}

          {/* Primary CTA: Read Chapter 1 */}
          <Link
            to="/chapters/1"
            onMouseEnter={playHover}
            onClick={playClick}
            className="hidden sm:inline-flex items-center gap-2 px-3.5 lg:px-4 py-2 rounded-lg bg-gradient-to-r from-amber-500 via-gold-500 to-amber-400 text-void-950 font-serif font-bold text-[11px] uppercase tracking-[0.12em] border border-gold-400/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_0_16px_rgba(245,158,11,0.25)] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_0_24px_rgba(245,158,11,0.5)] hover:-translate-y-[1px] active:translate-y-0 transition-all duration-200 whitespace-nowrap flex-shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
          >
            <BookOpen className="w-3.5 h-3.5 flex-shrink-0" />
            <span>Read Prologue</span>
          </Link>

          {/* Mobile & Portrait Tablet Menu Toggle */}
          <button
            type="button"
            onClick={() => {
              playClick();
              setIsMobileMenuOpen((prev) => !prev);
            }}
            onMouseEnter={playHover}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label="Toggle Navigation Menu"
            className="lg:hidden nav-control-btn w-9 h-9 rounded-lg bg-void-900/85 border border-gold-500/30 text-gold-400 hover:border-gold-400/70 hover:bg-gold-500/10 flex items-center justify-center transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400/70"
          >
            {isMobileMenuOpen ? (
              <X className="w-[18px] h-[18px]" />
            ) : (
              <Menu className="w-[18px] h-[18px]" />
            )}
          </button>
        </div>
      </div>

      {/* Bottom Gold Hairline */}
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-gold-500/40 to-transparent pointer-events-none" />

      {/* Mobile & Tablet Collapsible Navigation Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden nav-mobile-drawer border-t border-gold-500/20 bg-void-950/98 backdrop-blur-2xl shadow-[0_24px_60px_rgba(0,0,0,0.9)] overflow-hidden"
          >
            <div className="max-h-[calc(100vh-4.25rem)] overflow-y-auto px-4 sm:px-6 py-5 max-w-4xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {NAV_GROUPS.map((group) => (
                  <div key={group.id} className="space-y-2">
                    <div className="flex items-center gap-2 px-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400/80 shadow-[0_0_6px_rgba(0,255,157,0.6)]" />
                      <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.22em] text-emerald-400/90 nav-drawer-heading">
                        {group.drawerTitle}
                      </span>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      {group.items.map((link) => {
                        const Icon = link.icon;
                        const active = isLinkActive(link.href);

                        return (
                          <Link
                            key={link.name}
                            to={link.href}
                            aria-current={active ? 'page' : undefined}
                            onClick={() => {
                              playClick();
                              setIsMobileMenuOpen(false);
                            }}
                            className={`flex items-center justify-between px-3 py-2.5 min-h-[44px] rounded-xl transition-all duration-200 ${
                              active
                                ? 'nav-link-active bg-gold-500/15 text-gold-400 border border-gold-500/45 shadow-[0_0_16px_rgba(245,158,11,0.12)]'
                                : 'nav-link-inactive text-slate-200 hover:text-gold-400 hover:bg-gold-500/[0.07] border border-transparent'
                            }`}
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <div
                                className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 border ${
                                  active
                                    ? 'bg-gold-500/15 border-gold-500/40'
                                    : 'nav-drawer-icon bg-void-900/90 border-gold-500/15'
                                }`}
                              >
                                <Icon className="w-4 h-4 text-gold-400" />
                              </div>
                              <div className="flex flex-col min-w-0">
                                <span className="font-serif font-bold text-[13px] tracking-wider uppercase leading-tight">
                                  {link.name}
                                </span>
                                <span className="text-[10.5px] font-sans text-slate-400 truncate mt-0.5">
                                  {link.desc}
                                </span>
                              </div>
                            </div>

                            {active && (
                              <span className="w-2 h-2 rounded-full bg-gold-400 shadow-[0_0_8px_rgba(245,158,11,0.95)] flex-shrink-0 ml-2" />
                            )}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              {/* Drawer CTA for Mobile */}
              <div className="mt-5 pt-4 border-t border-gold-500/20 sm:hidden space-y-2.5">
                {user ? (
                  <div className="space-y-2">
                    <Link
                      to="/dashboard"
                      onClick={() => {
                        playClick();
                        setIsMobileMenuOpen(false);
                      }}
                      className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-void-900 border border-gold-500/35 text-xs font-mono text-slate-100"
                    >
                      <span className="flex items-center gap-2 truncate">
                        <UserAvatar user={user} size="sm" />
                        <span>{user.displayName || user.username} — Personal Archive</span>
                      </span>
                      <LayoutDashboard className="w-4 h-4 text-gold-400 shrink-0" />
                    </Link>
                    <div className="flex items-center justify-between gap-2 px-1 text-xs font-mono">
                      {user.role === 'admin' && (
                        <Link
                          to="/admin"
                          onClick={() => {
                            playClick();
                            setIsMobileMenuOpen(false);
                          }}
                          className="px-3 py-1.5 rounded-lg bg-gold-500/20 text-gold-300"
                        >
                          CMS
                        </Link>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          playClick();
                          logout();
                          setIsMobileMenuOpen(false);
                        }}
                        className="ml-auto px-3 py-1.5 rounded-lg text-rose-400"
                      >
                        Sign Out
                      </button>
                    </div>
                  </div>
                ) : (
                  <Link
                    to="/login"
                    onClick={() => {
                      playClick();
                      setIsMobileMenuOpen(false);
                    }}
                    className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-void-900 border border-gold-500/35 text-gold-300 font-mono text-xs uppercase tracking-wider"
                  >
                    <User className="w-4 h-4" />
                    <span>Sign In / Register</span>
                  </Link>
                )}
                <Link
                  to="/chapters/1"
                  onClick={() => {
                    playClick();
                    setIsMobileMenuOpen(false);
                  }}
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 via-gold-500 to-amber-400 text-void-950 font-serif font-bold text-xs tracking-[0.14em] uppercase shadow-[0_0_20px_rgba(245,158,11,0.3)] border border-gold-400/80"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Read Prologue</span>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
