import React, { useEffect } from 'react';
import { WarMapSection } from '../components/ui/WarMapSection.jsx';
import { CharactersSection } from '../components/ui/CharactersSection.jsx';

export function WarsPage() {
  useEffect(() => {
    document.title = 'Active Continental Wars & Frontlines | Aetheria Strategy';
  }, []);

  return (
    <main className="min-h-screen bg-void-950 text-white pt-20">
      <WarMapSection />
      <CharactersSection />
    </main>
  );
}
