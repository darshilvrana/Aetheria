import React from 'react';
import {
  Crown,
  Flame,
  Shield,
  Sparkles,
  Swords,
  Compass,
  BookOpen,
  Moon,
} from 'lucide-react';

export const AVATAR_PRESETS = [
  {
    id: 'preset:zero',
    label: 'Zero Seal',
    icon: Sparkles,
    bg: 'from-amber-500/30 via-gold-500/20 to-void-900',
    ring: 'border-gold-400/60',
    iconColor: 'text-gold-300',
  },
  {
    id: 'preset:crown',
    label: 'Imperial Crown',
    icon: Crown,
    bg: 'from-yellow-500/30 via-amber-700/20 to-void-900',
    ring: 'border-amber-400/60',
    iconColor: 'text-amber-300',
  },
  {
    id: 'preset:emerald',
    label: 'Sky Citadel',
    icon: Compass,
    bg: 'from-emerald-500/30 via-teal-700/20 to-void-900',
    ring: 'border-emerald-400/60',
    iconColor: 'text-emerald-300',
  },
  {
    id: 'preset:pyro',
    label: 'Vulkrath Flame',
    icon: Flame,
    bg: 'from-rose-500/30 via-orange-700/20 to-void-900',
    ring: 'border-rose-400/60',
    iconColor: 'text-rose-300',
  },
  {
    id: 'preset:aegis',
    label: 'Runic Shield',
    icon: Shield,
    bg: 'from-sky-500/30 via-indigo-700/20 to-void-900',
    ring: 'border-sky-400/60',
    iconColor: 'text-sky-300',
  },
  {
    id: 'preset:blade',
    label: 'Reliquary Edge',
    icon: Swords,
    bg: 'from-purple-500/30 via-indigo-800/20 to-void-900',
    ring: 'border-purple-400/60',
    iconColor: 'text-purple-300',
  },
  {
    id: 'preset:chronicle',
    label: 'Grand Folio',
    icon: BookOpen,
    bg: 'from-amber-400/25 via-emerald-600/20 to-void-900',
    ring: 'border-gold-300/60',
    iconColor: 'text-gold-200',
  },
  {
    id: 'preset:umbra',
    label: 'Nox Eclipse',
    icon: Moon,
    bg: 'from-violet-600/30 via-slate-800/40 to-void-950',
    ring: 'border-violet-400/60',
    iconColor: 'text-violet-300',
  },
];

export function UserAvatar({ user, size = 'md' }) {
  const sizeMap = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-11 h-11 text-sm',
    lg: 'w-16 h-16 text-xl',
    xl: 'w-20 h-20 text-2xl',
  };
  const iconSizeMap = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-7 h-7',
    xl: 'w-9 h-9',
  };

  const cls = sizeMap[size] || sizeMap.md;
  const iconCls = iconSizeMap[size] || iconSizeMap.md;
  const avatarUrl = user?.avatarUrl || '';

  if (avatarUrl && (avatarUrl.startsWith('https://') || avatarUrl.startsWith('data:image/'))) {
    return (
      <img
        src={avatarUrl}
        alt={user?.displayName || user?.username || 'Reader avatar'}
        className={`${cls} rounded-2xl object-cover border border-gold-400/50 bg-void-950 shrink-0 shadow-lg`}
      />
    );
  }

  const preset = AVATAR_PRESETS.find((p) => p.id === avatarUrl) || AVATAR_PRESETS[0];
  const Icon = preset.icon;

  return (
    <div
      className={`${cls} rounded-2xl bg-gradient-to-br ${preset.bg} border ${preset.ring} flex items-center justify-center shrink-0 shadow-lg`}
    >
      <Icon className={`${iconCls} ${preset.iconColor}`} />
    </div>
  );
}
