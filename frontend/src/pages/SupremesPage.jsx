import React, { useEffect } from 'react';
import { SupremesSection } from '../components/ui/SupremesSection.jsx';

export function SupremesPage() {
  useEffect(() => {
    document.title = 'World Leaders & 52 Supremes | Power Hierarchy (0–999)';
  }, []);

  return (
    <main className="min-h-screen bg-void-950 text-white pt-20">
      <SupremesSection />
    </main>
  );
}
