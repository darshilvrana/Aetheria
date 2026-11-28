import React, { useEffect, useState } from 'react';
import { X, Shield, LogIn, UserPlus, AlertCircle, Sparkles } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function AuthModal() {
  const { authModalOpen, authModalMode, closeAuthModal, login, register } = useAuth();
  const [mode, setMode] = useState(authModalMode || 'login');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [adminCode, setAdminCode] = useState('');
  const [showAdminCode, setShowAdminCode] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (authModalOpen) {
      setMode(authModalMode || 'login');
      setError('');
    }
  }, [authModalOpen, authModalMode]);

  if (!authModalOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      if (mode === 'login') {
        await login({ email, password });
      } else {
        await register({
          username,
          email,
          password,
          adminCode: adminCode.trim() || undefined,
        });
      }
      setPassword('');
      setAdminCode('');
    } catch (err) {
      setError(err.message || 'Authentication failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-void-950/85 backdrop-blur-md p-4"
      onClick={closeAuthModal}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-amber-500/35 bg-void-900 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800/80 bg-void-950/60">
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <h2 className="font-display text-sm font-bold tracking-widest uppercase text-slate-100">
              {mode === 'login' ? 'Reader Chronicle Sign In' : 'Create Aetheria Account'}
            </h2>
          </div>
          <button
            type="button"
            onClick={closeAuthModal}
            aria-label="Close authentication modal"
            className="p-1.5 rounded-lg text-slate-400 hover:text-white border border-transparent hover:border-slate-700 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="flex rounded-lg border border-slate-800 bg-void-950/70 p-1">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError('');
              }}
              className={`flex-1 py-2 text-xs font-mono uppercase tracking-wider rounded-md transition-colors ${
                mode === 'login'
                  ? 'bg-amber-500 text-void-950 font-bold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setError('');
              }}
              className={`flex-1 py-2 text-xs font-mono uppercase tracking-wider rounded-md transition-colors ${
                mode === 'register'
                  ? 'bg-amber-500 text-void-950 font-bold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Register
            </button>
          </div>

          <p className="text-xs text-slate-400 leading-relaxed">
            Sync reading progress, bookmarks, 16-rank command XP, and chapter comments across devices.
          </p>

          {error && (
            <div className="flex items-start gap-2 rounded-lg border border-red-500/40 bg-red-950/30 p-3 text-xs text-red-300">
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {mode === 'register' && (
            <div>
              <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1">
                Commander / Reader Name
              </label>
              <input
                type="text"
                required
                minLength={3}
                maxLength={32}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="e.g. AetherScribe"
                className="w-full rounded-lg border border-slate-700/80 bg-void-950 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-amber-500"
              />
            </div>
          )}

          <div>
            <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@aetheria.world"
              className="w-full rounded-lg border border-slate-700/80 bg-void-950 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-amber-500"
            />
          </div>

          <div>
            <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1">
              Password
            </label>
            <input
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 8 characters"
              className="w-full rounded-lg border border-slate-700/80 bg-void-950 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-amber-500"
            />
          </div>

          {mode === 'register' && (
            <div>
              <button
                type="button"
                onClick={() => setShowAdminCode((prev) => !prev)}
                className="inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-400 hover:text-amber-400 transition-colors"
              >
                <Shield className="w-3.5 h-3.5" />
                {showAdminCode ? 'Hide Author Invite Code' : 'Have an Author / Admin Invite Code?'}
              </button>
              {showAdminCode && (
                <input
                  type="password"
                  value={adminCode}
                  onChange={(e) => setAdminCode(e.target.value)}
                  placeholder="Optional admin invite key"
                  className="mt-2 w-full rounded-lg border border-slate-700/80 bg-void-950 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-amber-500"
                />
              )}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-60 px-4 py-2.5 text-xs font-mono font-bold uppercase tracking-widest text-void-950 transition-colors"
          >
            {mode === 'login' ? <LogIn className="w-4 h-4" /> : <UserPlus className="w-4 h-4" />}
            {submitting
              ? 'Synchronizing...'
              : mode === 'login'
              ? 'Sign In & Sync Progress'
              : 'Create Account'}
          </button>
        </form>
      </div>
    </div>
  );
}
