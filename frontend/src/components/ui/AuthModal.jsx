import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  X,
  Shield,
  LogIn,
  UserPlus,
  AlertCircle,
  Sparkles,
  Mail,
  User,
  ArrowUpRight,
  CheckCircle2,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { PasswordInput, PasswordStrengthMeter } from './PasswordInput';

export default function AuthModal() {
  const { authModalOpen, authModalMode, closeAuthModal, login, register } = useAuth();
  const navigate = useNavigate();

  const [mode, setMode] = useState(authModalMode || 'login');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [adminCode, setAdminCode] = useState('');
  const [showAdminCode, setShowAdminCode] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    if (authModalOpen) {
      setMode(authModalMode || 'login');
      setError('');
      setSuccessMsg('');
    }
  }, [authModalOpen, authModalMode]);

  if (!authModalOpen) return null;

  const passwordsMatch = mode !== 'register' || password === confirmPassword;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    if (mode === 'register') {
      if (password.length < 8) {
        setError('Password must be at least 8 characters.');
        return;
      }
      if (!passwordsMatch) {
        setError('Passwords do not match.');
        return;
      }
    }

    setSubmitting(true);
    try {
      if (mode === 'login') {
        await login({ email, password, rememberMe });
      } else {
        await register({
          username,
          email,
          password,
          rememberMe,
          adminCode: adminCode.trim() || undefined,
        });
      }
      setPassword('');
      setConfirmPassword('');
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
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.2 }}
        className="relative w-full max-w-md rounded-2xl p-[1px] bg-gradient-to-br from-gold-400/50 via-emerald-500/25 to-gold-500/40 shadow-[0_24px_80px_rgba(0,0,0,0.9)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="rounded-2xl bg-void-900 overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800/80 bg-void-950/75">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-gold-500/15 border border-gold-400/40 flex items-center justify-center">
                <Sparkles className="w-3.5 h-3.5 text-gold-400" />
              </div>
              <div>
                <h2 className="font-serif text-sm font-bold tracking-widest uppercase text-slate-100">
                  {mode === 'login' ? 'Citadel Chronicle Sign In' : 'Forge Aetheria Account'}
                </h2>
                <span className="text-[10px] font-mono text-emerald-400/90">
                  Encrypted Cross-Device Archive Sync
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={closeAuthModal}
              aria-label="Close authentication modal"
              className="p-1.5 rounded-lg text-slate-400 hover:text-white border border-transparent hover:border-slate-700 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[82vh] overflow-y-auto">
            <div className="flex rounded-xl border border-slate-800 bg-void-950/80 p-1">
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setError('');
                }}
                className={`flex-1 py-2 text-xs font-mono uppercase tracking-wider rounded-lg transition-all cursor-pointer ${
                  mode === 'login'
                    ? 'bg-gradient-to-r from-amber-500 to-gold-400 text-void-950 font-bold shadow'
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
                className={`flex-1 py-2 text-xs font-mono uppercase tracking-wider rounded-lg transition-all cursor-pointer ${
                  mode === 'register'
                    ? 'bg-gradient-to-r from-amber-500 to-gold-400 text-void-950 font-bold shadow'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Register
              </button>
            </div>

            {error && (
              <div className="flex items-start gap-2 rounded-xl border border-rose-500/40 bg-rose-950/30 p-3 text-xs text-rose-300">
                <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {successMsg && (
              <div className="flex items-start gap-2 rounded-xl border border-emerald-500/40 bg-emerald-950/30 p-3 text-xs text-emerald-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{successMsg}</span>
              </div>
            )}

            <AnimatePresence mode="wait">
              <motion.div
                key={mode}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.16 }}
                className="space-y-3.5"
              >
                {mode === 'register' && (
                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1">
                      Commander / Reader Name
                    </label>
                    <div className="relative group">
                      <User className="w-4 h-4 text-slate-500 group-focus-within:text-gold-400 transition-colors absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        required
                        minLength={3}
                        maxLength={32}
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="e.g. AetherScribe"
                        className="w-full rounded-xl border border-slate-700/80 bg-void-950/90 pl-9 pr-3 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-500/20"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1">
                    Email Address
                  </label>
                  <div className="relative group">
                    <Mail className="w-4 h-4 text-slate-500 group-focus-within:text-gold-400 transition-colors absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@aetheria.world"
                      className="w-full rounded-xl border border-slate-700/80 bg-void-950/90 pl-9 pr-3 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-500/20"
                    />
                  </div>
                </div>

                <PasswordInput
                  id="modal-password"
                  label="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  minLength={mode === 'register' ? 8 : 1}
                  autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                  rightLabel={
                    mode === 'login' && (
                      <button
                        type="button"
                        onClick={() => {
                          closeAuthModal();
                          navigate('/forgot-password');
                        }}
                        className="text-[10.5px] font-mono text-gold-400 hover:text-gold-300 transition-colors cursor-pointer"
                      >
                        Forgot Password?
                      </button>
                    )
                  }
                />

                {mode === 'register' && (
                  <>
                    <PasswordStrengthMeter password={password} />
                    <PasswordInput
                      id="modal-confirm-password"
                      label="Confirm Password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Re-enter password"
                      autoComplete="new-password"
                    />
                    {confirmPassword && !passwordsMatch && (
                      <p className="text-[11px] font-mono text-rose-400">
                        Passwords do not match.
                      </p>
                    )}
                  </>
                )}

                <label className="flex items-center justify-between gap-2 pt-0.5 cursor-pointer select-none">
                  <span className="flex items-center gap-2 text-xs font-sans text-slate-300">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="rounded border-slate-700 bg-void-950 text-gold-500 focus:ring-gold-500/40"
                    />
                    Remember this device (30-day session)
                  </span>
                </label>

                {mode === 'register' && (
                  <div>
                    <button
                      type="button"
                      onClick={() => setShowAdminCode((prev) => !prev)}
                      className="inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-400 hover:text-gold-400 transition-colors cursor-pointer"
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
                        className="mt-2 w-full rounded-xl border border-slate-700/80 bg-void-950 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-gold-400"
                      />
                    )}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            <button
              type="submit"
              disabled={submitting || (mode === 'register' && Boolean(confirmPassword) && !passwordsMatch)}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 via-gold-500 to-amber-400 hover:brightness-110 disabled:opacity-55 px-4 py-3 text-xs font-mono font-bold uppercase tracking-widest text-void-950 shadow-[0_0_24px_rgba(245,158,11,0.3)] transition-all cursor-pointer"
            >
              {mode === 'login' ? <LogIn className="w-4 h-4" /> : <UserPlus className="w-4 h-4" />}
              {submitting
                ? 'Attuning Citadel Seal...'
                : mode === 'login'
                ? 'Sign In & Sync Progress'
                : 'Forge Account & Sync'}
            </button>

            <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-400">
              <Link
                to={mode === 'login' ? '/login' : '/register'}
                onClick={closeAuthModal}
                className="inline-flex items-center gap-1 text-emerald-400 hover:text-emerald-300 transition-colors"
              >
                Open Full Citadel Gate <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                to="/forgot-password"
                onClick={closeAuthModal}
                className="text-slate-400 hover:text-gold-300 transition-colors"
              >
                Reset Seal
              </Link>
            </div>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
