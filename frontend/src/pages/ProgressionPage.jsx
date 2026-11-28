import React, { useEffect } from 'react';
import { PlayerProgressionSection } from '../components/ui/PlayerProgressionSection.jsx';

export function ProgressionPage() {
  useEffect(() => {
    document.title = '16 Player Ranks Progression | OneWar Command Tiers';
  }, []);

  return (
    <main className="min-h-screen bg-void-950 text-white pt-20">
      <PlayerProgressionSection />
    </main>
  );
}
