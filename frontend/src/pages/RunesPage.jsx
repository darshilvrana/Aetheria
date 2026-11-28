import React, { useEffect } from 'react';
import { RuneSystemSection } from '../components/ui/RuneSystemSection.jsx';

export function RunesPage() {
  useEffect(() => {
    document.title = 'Rune Matrix System & Arcano-Tech | Aetheria';
  }, []);

  return (
    <main className="min-h-screen bg-void-950 text-white pt-20">
      <RuneSystemSection />
    </main>
  );
}
