import React, { useEffect } from 'react';
import { TimelineSection } from '../components/ui/TimelineSection.jsx';

export function TimelinePage() {
  useEffect(() => {
    document.title = '4 Eras Historical Timeline | Aetheria Chronicles';
  }, []);

  return (
    <main className="min-h-screen bg-void-950 text-white pt-20">
      <TimelineSection />
    </main>
  );
}
