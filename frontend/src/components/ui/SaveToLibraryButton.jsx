import React, { useState } from 'react';
import { Bookmark, Check } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useAudioContext } from '../../context/AudioContext';

export function SaveToLibraryButton({
  itemType,
  itemId,
  title,
  subtitle = '',
  href,
  meta = {},
  className = '',
}) {
  const { isSavedInLibrary, toggleLibraryItem } = useAuth();
  const { playClick } = useAudioContext();
  const [busy, setBusy] = useState(false);

  const saved = isSavedInLibrary(itemType, itemId);

  const handleClick = async () => {
    playClick();
    setBusy(true);
    try {
      await toggleLibraryItem({ itemType, itemId, title, subtitle, href, meta });
    } catch {
      // Non-fatal
    } finally {
      setBusy(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={busy}
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-mono transition-all cursor-pointer disabled:opacity-60 ${
        saved
          ? 'bg-emerald-500/15 border-emerald-400/50 text-emerald-300 hover:bg-emerald-500/25'
          : 'bg-void-950 border-gray-800 hover:border-gold-500/50 text-gray-300 hover:text-gold-300'
      } ${className}`}
    >
      {saved ? <Check className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5 text-gold-400" />}
      <span>{saved ? 'Saved in Archive' : 'Save to Archive'}</span>
    </button>
  );
}
