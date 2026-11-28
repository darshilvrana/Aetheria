import React, { useEffect } from 'react';
import { ContinentsSection } from '../components/ui/ContinentsSection.jsx';

export function WorldPage() {
  useEffect(() => {
    document.title = '7 Continents & 52 Kingdoms Atlas | Aetheria OneWar';
  }, []);

  return (
    <main className="min-h-screen bg-void-950 text-white pt-20">
      <ContinentsSection />
    </main>
  );
}
