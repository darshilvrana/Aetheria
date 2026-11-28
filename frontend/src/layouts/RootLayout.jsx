import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navigation } from '../components/ui/Navigation.jsx';
import { Footer } from '../components/ui/Footer.jsx';
import { CustomCursor } from '../components/ui/CustomCursor.jsx';
import AuthModal from '../components/ui/AuthModal.jsx';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export function RootLayout() {
  return (
    <div className="min-h-screen bg-void-950 text-slate-100 flex flex-col selection:bg-gold-500 selection:text-void-950">
      <ScrollToTop />
      <CustomCursor />
      <Navigation />
      <div className="flex-1 flex flex-col">
        <Outlet />
      </div>
      <Footer />
      <AuthModal />
    </div>
  );
}
