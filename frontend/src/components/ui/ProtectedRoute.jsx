import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { Shield } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <main className="min-h-screen bg-void-950 flex flex-col items-center justify-center gap-3 pt-20">
        <div className="w-10 h-10 rounded-full border-2 border-gold-500/30 border-t-gold-400 flex items-center justify-center animate-spin">
          <Shield className="w-4 h-4 text-gold-400" />
        </div>
        <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-gold-400/80">
          Verifying Citadel Seal...
        </span>
      </main>
    );
  }

  if (!user) {
    const redirect = encodeURIComponent(`${location.pathname}${location.search}`);
    return <Navigate to={`/login?redirect=${redirect}`} replace />;
  }

  return children;
}
