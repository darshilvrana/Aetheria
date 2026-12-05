import React, { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Shield,
  Sparkles,
  LogIn,
  UserPlus,
  KeyRound,
  MailCheck,
  AlertCircle,
  CheckCircle2,
  Mail,
  User,
  Copy,
  Check,
  BookOpen,
  Compass,
  Bookmark,
  ArrowRight,
  Lock,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { usePerformance } from '../context/PerformanceContext';
import { apiClient } from '../services/api';
import { PasswordInput, PasswordStrengthMeter } from '../components/ui/PasswordInput';

function inferInitialTab(pathname) {
  if (pathname.includes('/register')) return 'register';
  if (pathname.includes('/forgot-password')) return 'forgot';
  if (pathname.includes('/reset-password')) return 'reset';
  if (pathname.includes('/verify-email')) return 'verify';
  return 'login';
}

export function AuthPage({ defaultMode }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { user, login, register, updateUserLocal } = useAuth();
  const { animationsEnabled } = usePerformance();

  const initialTab = defaultMode || inferInitialTab(location.pathname);
  const [tab, setTab] = useState(initialTab);
  const redirectTarget = searchParams.get('redirect') || '/dashboard';

  // Form states
  const [username, setUsername] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [adminCode, setAdminCode] = useState('');
  const [showAdminCode, setShowAdminCode] = useState(false);

  // Forgot / reset / verify states
  const [resetToken, setResetToken] = useState(searchParams.get('token') || '');
  const [recoveryCodeInput, setRecoveryCodeInput] = useState('');
  const [resetMode, setResetMode] = useState(searchParams.get('token') ? 'token' : 'recovery');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [verifyTokenInput, setVerifyTokenInput] = useState(searchParams.get('token') || '');

  // Post-registration onboarding
  const [registeredBundle, setRegisteredBundle] = useState(null);
  const [copiedCode, setCopiedCode] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    setTab(defaultMode || inferInitialTab(location.pathname));
    setError('');
    setNotice('');
  }, [defaultMode, location.pathname]);

  useEffect(() => {
    const titles = {
      login: 'Sign In — Aetheria Personal Archive',
      register: 'Create Account — Aetheria Chronicle',
      forgot: 'Recover Access — Aetheria Chronicle',
      reset: 'Reset Password — Aetheria Chronicle',
      verify: 'Verify Email Seal — Aetheria Chronicle',
    };
    document.title = titles[tab] || titles.login;
  }, [tab]);

  // If already logged in and visiting /login or /register (not post-register card or verify), send straight to dashboard
  useEffect(() => {
    if (user && !registeredBundle && (tab === 'login' || tab === 'register')) {
      navigate(redirectTarget, { replace: true });
    }
  }, [user, registeredBundle, tab, navigate, redirectTarget]);

  // Auto-verify if /verify-email?token=... is opened
  useEffect(() => {
    const urlTok = searchParams.get('token');
    if (tab === 'verify' && urlTok) {
      setSubmitting(true);
      apiClient
        .verifyEmail(urlTok)
        .then((res) => {
          if (res?.user) updateUserLocal(res.user);
          setNotice('Your email seal has been verified! Your archive security badge is active.');
        })
        .catch((err) => {
          setError(err.message || 'Verification token could not be verified.');
        })
        .finally(() => setSubmitting(false));
    }
  }, [tab, searchParams, updateUserLocal]);

  const particles = useMemo(
    () => [
      { left: '8%', top: '18%', size: 4, delay: '0s', color: 'bg-gold-400/50' },
      { left: '22%', top: '76%', size: 3, delay: '1.2s', color: 'bg-emerald-400/45' },
      { left: '46%', top: '14%', size: 3, delay: '0.6s', color: 'bg-gold-300/40' },
      { left: '72%', top: '82%', size: 4, delay: '1.9s', color: 'bg-emerald-400/40' },
      { left: '88%', top: '26%', size: 3, delay: '0.8s', color: 'bg-gold-400/45' },
      { left: '61%', top: '52%', size: 2, delay: '2.4s', color: 'bg-emerald-300/40' },
    ],
    []
  );

  const passwordsMatch = password === confirmPassword;
  const resetPasswordsMatch = newPassword === confirmNewPassword;

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setNotice('');
    setSubmitting(true);
    try {
      await login({ email, password, rememberMe });
      navigate(redirectTarget, { replace: true });
    } catch (err) {
      setError(err.message || 'Invalid credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setNotice('');
    if (password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }
    if (!passwordsMatch) {
      setError('Password confirmation does not match.');
      return;
    }
    setSubmitting(true);
    try {
      const res = await register({
        username,
        displayName: displayName.trim() || username,
        email,
        password,
        rememberMe,
        adminCode: adminCode.trim() || undefined,
      });
      setRegisteredBundle({
        recoveryCode: res.recoveryCode || '',
        verificationToken: res.verification?.verificationToken || '',
      });
    } catch (err) {
      setError(err.message || 'Could not create account.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleForgotSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setNotice('');
    setSubmitting(true);
    try {
      const res = await apiClient.forgotPassword(email);
      setNotice(res.message || 'Recovery request processed.');
      if (res.resetPreviewToken) {
        setResetToken(res.resetPreviewToken);
        setResetMode('token');
      }
      setTab('reset');
    } catch (err) {
      setError(err.message || 'Unable to process recovery request.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setNotice('');
    if (newPassword.length < 8) {
      setError('New password must be at least 8 characters.');
      return;
    }
    if (!resetPasswordsMatch) {
      setError('New passwords do not match.');
      return;
    }
    setSubmitting(true);
    try {
      const payload =
        resetMode === 'token'
          ? { token: resetToken.trim(), newPassword }
          : { email: email.trim(), recoveryCode: recoveryCodeInput.trim(), newPassword };
      const res = await apiClient.resetPassword(payload);
      setNotice(
        res.newRecoveryCode
          ? `${res.message} Your rotated Chronicle Recovery Seal Code: ${res.newRecoveryCode}`
          : res.message || 'Password reset complete. Sign in with your new credentials.'
      );
      setNewPassword('');
      setConfirmNewPassword('');
      setTab('login');
    } catch (err) {
      setError(err.message || 'Reset failed. Verify your token or recovery code.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleVerifySubmit = async (e) => {
    e.preventDefault();
    setError('');
    setNotice('');
    setSubmitting(true);
    try {
      const res = await apiClient.verifyEmail(verifyTokenInput.trim());
      if (res?.user) updateUserLocal(res.user);
      setNotice('Email verified successfully! Entering your Archive Dashboard.');
    } catch (err) {
      setError(err.message || 'Invalid or expired verification token.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="relative min-h-screen bg-void-950 text-slate-100 pt-24 pb-16 px-4 sm:px-6 lg:px-10 overflow-hidden flex items-center">
      {/* Subtle atmospheric background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-32 left-1/4 w-[460px] h-[460px] rounded-full bg-gold-500/[0.06] blur-3xl" />
        <div className="absolute -bottom-40 right-1/4 w-[520px] h-[520px] rounded-full bg-emerald-500/[0.06] blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(245,158,11,0.04)_0,transparent_62%)]" />
        {animationsEnabled &&
          particles.map((p, idx) => (
            <span
              key={idx}
              style={{
                left: p.left,
                top: p.top,
                width: `${p.size}px`,
                height: `${p.size}px`,
                animationDelay: p.delay,
              }}
              className={`absolute rounded-full ${p.color} animate-pulse`}
            />
          ))}
      </div>

      <div className="relative z-10 max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left: Immersion Lore & Value Panel */}
        <section className="lg:col-span-5 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-void-900/90 border border-gold-500/35 text-[10.5px] font-mono uppercase tracking-[0.2em] text-gold-300">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span>Aetheria Citizen Citadel</span>
          </div>

          <div className="space-y-3">
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-white leading-[1.12]">
              ENTER YOUR{' '}
              <span className="bg-gradient-to-r from-gold-400 via-amber-200 to-emerald-400 bg-clip-text text-transparent">
                PERSONAL ARCHIVE
              </span>
            </h1>
            <p className="text-sm text-slate-300 font-sans leading-relaxed">
              Bind your reading chronicle to an encrypted Aetheria account. Resume any chapter down to
              the exact paragraph and scroll depth across phones, tablets, and desktops.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3">
            {[
              {
                icon: BookOpen,
                title: 'Exact-Position Resume',
                desc: 'Automatic scroll depth, active section, reading streak, and manual completion tracking.',
              },
              {
                icon: Bookmark,
                title: 'Personal Library & Lore',
                desc: 'Bookmark chapters, favorite 137 legends, 52 kingdoms, and 535+ Reliquary artifacts.',
              },
              {
                icon: Compass,
                title: 'Cloud Reader Preferences',
                desc: 'Typography, width, palette, alignment, and active device session controls follow you everywhere.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-4 rounded-xl bg-void-900/75 border border-slate-800/80 hover:border-gold-500/35 transition-colors flex items-start gap-3"
                >
                  <div className="w-9 h-9 rounded-lg bg-void-950 border border-emerald-500/30 flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div>
                    <h2 className="font-serif text-sm font-bold text-slate-100">{item.title}</h2>
                    <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Right: Auth Sanctum Card */}
        <section className="lg:col-span-7">
          <div className="rounded-3xl p-[1px] bg-gradient-to-br from-gold-400/45 via-emerald-500/30 to-gold-500/40 shadow-[0_24px_80px_rgba(0,0,0,0.85)]">
            <div className="rounded-3xl bg-void-900/95 backdrop-blur-xl p-6 sm:p-8 space-y-6">
              {/* Top Mode Switcher */}
              {!registeredBundle && (
                <div className="flex flex-wrap gap-1.5 rounded-xl bg-void-950/90 border border-slate-800 p-1.5">
                  {[
                    { id: 'login', label: 'Sign In', icon: LogIn },
                    { id: 'register', label: 'Create Account', icon: UserPlus },
                    { id: 'forgot', label: 'Recover Seal', icon: KeyRound },
                  ].map((item) => {
                    const Icon = item.icon;
                    const active =
                      tab === item.id || (item.id === 'forgot' && (tab === 'reset' || tab === 'verify'));
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setTab(item.id);
                          setError('');
                          setNotice('');
                        }}
                        className={`flex-1 min-w-[105px] inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                          active
                            ? 'bg-gradient-to-r from-amber-500 to-gold-400 text-void-950 font-bold shadow'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              {error && (
                <div className="flex items-start gap-2.5 rounded-xl border border-rose-500/45 bg-rose-950/35 p-3.5 text-xs text-rose-200">
                  <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              {notice && (
                <div className="flex items-start gap-2.5 rounded-xl border border-emerald-500/45 bg-emerald-950/30 p-3.5 text-xs text-emerald-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{notice}</span>
                </div>
              )}

              {/* Post-registration Recovery Seal & Verification Onboarding */}
              {registeredBundle ? (
                <div className="space-y-5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-400/40 flex items-center justify-center">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    </div>
                    <div>
                      <h2 className="font-serif text-xl font-bold text-white">
                        Archive Account Forged
                      </h2>
                      <p className="text-xs text-slate-400">
                        Save your one-time Chronicle Recovery Seal below before entering your dashboard.
                      </p>
                    </div>
                  </div>

                  {registeredBundle.recoveryCode && (
                    <div className="p-4 rounded-2xl bg-void-950 border border-gold-500/40 space-y-2.5">
                      <div className="flex items-center justify-between text-[11px] font-mono text-gold-300 uppercase tracking-wider">
                        <span>One-Time Recovery Seal Code</span>
                        <button
                          type="button"
                          onClick={() => {
                            navigator.clipboard?.writeText(registeredBundle.recoveryCode);
                            setCopiedCode(true);
                            setTimeout(() => setCopiedCode(false), 2000);
                          }}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-gold-500/15 hover:bg-gold-500/25 text-gold-300 cursor-pointer"
                        >
                          {copiedCode ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                          {copiedCode ? 'Copied' : 'Copy Code'}
                        </button>
                      </div>
                      <div className="font-mono text-lg tracking-[0.18em] font-bold text-white select-all">
                        {registeredBundle.recoveryCode}
                      </div>
                      <p className="text-[11px] text-slate-400 leading-relaxed">
                        Store this code safely. If you ever lose access without an email relay, you can reset your password using this seal.
                      </p>
                    </div>
                  )}

                  {registeredBundle.verificationToken && (
                    <div className="p-4 rounded-2xl bg-void-950 border border-emerald-500/35 flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <div className="text-xs font-mono font-bold text-emerald-300">
                          Email Verification Ready
                        </div>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          Activate your verified email badge now or later in Account Security.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={async () => {
                          try {
                            const v = await apiClient.verifyEmail(registeredBundle.verificationToken);
                            if (v?.user) updateUserLocal(v.user);
                            setNotice('Email verified!');
                            setRegisteredBundle((prev) => ({ ...prev, verificationToken: '' }));
                          } catch (err) {
                            setError(err.message || 'Verification failed.');
                          }
                        }}
                        className="px-3.5 py-2 rounded-xl bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 hover:bg-emerald-500/30 font-mono text-xs font-bold cursor-pointer"
                      >
                        Verify Email Now
                      </button>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => navigate(redirectTarget, { replace: true })}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 via-gold-500 to-amber-400 text-void-950 font-mono text-xs font-bold uppercase tracking-widest inline-flex items-center justify-center gap-2 hover:brightness-110 cursor-pointer shadow-[0_0_25px_rgba(245,158,11,0.35)]"
                  >
                    Enter Personal Archive Dashboard <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <AnimatePresence mode="wait">
                  {tab === 'login' && (
                    <motion.form
                      key="tab-login"
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 8 }}
                      transition={{ duration: 0.18 }}
                      onSubmit={handleLoginSubmit}
                      className="space-y-4"
                    >
                      <div>
                        <label
                          htmlFor="login-email"
                          className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5"
                        >
                          Email Address
                        </label>
                        <div className="relative group">
                          <Mail className="w-4 h-4 text-slate-500 group-focus-within:text-gold-400 transition-colors absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            id="login-email"
                            type="email"
                            required
                            autoComplete="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="commander@aetheria.world"
                            className="w-full rounded-xl border border-slate-700/80 bg-void-950/90 pl-9 pr-3 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-500/20"
                          />
                        </div>
                      </div>

                      <PasswordInput
                        id="login-password"
                        label="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        autoComplete="current-password"
                        rightLabel={
                          <button
                            type="button"
                            onClick={() => {
                              setTab('forgot');
                              setError('');
                              setNotice('');
                            }}
                            className="text-[11px] font-mono text-gold-400 hover:text-gold-300 transition-colors cursor-pointer"
                          >
                            Forgot Password?
                          </button>
                        }
                      />

                      <label className="flex items-center gap-2.5 text-xs text-slate-300 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={rememberMe}
                          onChange={(e) => setRememberMe(e.target.checked)}
                          className="rounded border-slate-700 bg-void-950 text-gold-500 focus:ring-gold-500/30"
                        />
                        Keep me signed in across browser restarts (30 days)
                      </label>

                      <button
                        type="submit"
                        disabled={submitting}
                        className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 via-gold-500 to-amber-400 hover:brightness-110 disabled:opacity-55 text-void-950 font-mono text-xs font-bold uppercase tracking-widest inline-flex items-center justify-center gap-2 shadow-[0_0_24px_rgba(245,158,11,0.3)] transition-all cursor-pointer"
                      >
                        <LogIn className="w-4 h-4" />
                        {submitting ? 'Authenticating Seal...' : 'Sign In & Open Personal Archive'}
                      </button>
                    </motion.form>
                  )}

                  {tab === 'register' && (
                    <motion.form
                      key="tab-register"
                      initial={{ opacity: 0, x: 8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -8 }}
                      transition={{ duration: 0.18 }}
                      onSubmit={handleRegisterSubmit}
                      className="space-y-4"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <div>
                          <label
                            htmlFor="reg-username"
                            className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5"
                          >
                            Username (Unique Handle)
                          </label>
                          <div className="relative group">
                            <User className="w-4 h-4 text-slate-500 group-focus-within:text-gold-400 transition-colors absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                            <input
                              id="reg-username"
                              type="text"
                              required
                              minLength={3}
                              maxLength={32}
                              value={username}
                              onChange={(e) => setUsername(e.target.value)}
                              placeholder="AetherScribe"
                              className="w-full rounded-xl border border-slate-700/80 bg-void-950/90 pl-9 pr-3 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-500/20"
                            />
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="reg-display"
                            className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5"
                          >
                            Display Name
                          </label>
                          <input
                            id="reg-display"
                            type="text"
                            maxLength={48}
                            value={displayName}
                            onChange={(e) => setDisplayName(e.target.value)}
                            placeholder="Archivist Zero"
                            className="w-full rounded-xl border border-slate-700/80 bg-void-950/90 px-3 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-500/20"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="reg-email"
                          className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5"
                        >
                          Email Address
                        </label>
                        <div className="relative group">
                          <Mail className="w-4 h-4 text-slate-500 group-focus-within:text-gold-400 transition-colors absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            id="reg-email"
                            type="email"
                            required
                            autoComplete="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@aetheria.world"
                            className="w-full rounded-xl border border-slate-700/80 bg-void-950/90 pl-9 pr-3 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-500/20"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <PasswordInput
                          id="reg-password"
                          label="Password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          minLength={8}
                          autoComplete="new-password"
                        />
                        <PasswordInput
                          id="reg-confirm"
                          label="Confirm Password"
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          placeholder="Repeat password"
                          autoComplete="new-password"
                        />
                      </div>

                      {confirmPassword && !passwordsMatch && (
                        <p className="text-xs font-mono text-rose-400">Passwords do not match.</p>
                      )}

                      <PasswordStrengthMeter password={password} />

                      <label className="flex items-center gap-2.5 text-xs text-slate-300 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={rememberMe}
                          onChange={(e) => setRememberMe(e.target.checked)}
                          className="rounded border-slate-700 bg-void-950 text-gold-500"
                        />
                        Keep me signed in on this device
                      </label>

                      <div>
                        <button
                          type="button"
                          onClick={() => setShowAdminCode((prev) => !prev)}
                          className="inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-400 hover:text-gold-400 cursor-pointer"
                        >
                          <Shield className="w-3.5 h-3.5" />
                          {showAdminCode ? 'Hide Author Invite Code' : 'Have an Author / Admin Invite Code?'}
                        </button>
                        {showAdminCode && (
                          <input
                            type="password"
                            value={adminCode}
                            onChange={(e) => setAdminCode(e.target.value)}
                            placeholder="Optional invite key"
                            className="mt-2 w-full rounded-xl border border-slate-700/80 bg-void-950 px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-gold-400"
                          />
                        )}
                      </div>

                      <button
                        type="submit"
                        disabled={submitting || (Boolean(confirmPassword) && !passwordsMatch)}
                        className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 via-gold-500 to-amber-400 hover:brightness-110 disabled:opacity-55 text-void-950 font-mono text-xs font-bold uppercase tracking-widest inline-flex items-center justify-center gap-2 shadow-[0_0_24px_rgba(245,158,11,0.3)] transition-all cursor-pointer"
                      >
                        <UserPlus className="w-4 h-4" />
                        {submitting ? 'Forging Archive Account...' : 'Create Account & Sync Progress'}
                      </button>
                    </motion.form>
                  )}

                  {tab === 'forgot' && (
                    <motion.form
                      key="tab-forgot"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.18 }}
                      onSubmit={handleForgotSubmit}
                      className="space-y-4"
                    >
                      <div className="space-y-1">
                        <h2 className="font-serif text-lg font-bold text-white">Recover Citadel Access</h2>
                        <p className="text-xs text-slate-400 leading-relaxed">
                          Request a password reset seal link via email or switch directly to your saved Chronicle Recovery Seal Code.
                        </p>
                      </div>

                      <div>
                        <label
                          htmlFor="forgot-email"
                          className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5"
                        >
                          Registered Email Address
                        </label>
                        <input
                          id="forgot-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@aetheria.world"
                          className="w-full rounded-xl border border-slate-700/80 bg-void-950/90 px-3.5 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-gold-400"
                        />
                      </div>

                      <div className="flex flex-wrap gap-2.5">
                        <button
                          type="submit"
                          disabled={submitting}
                          className="flex-1 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-gold-400 text-void-950 font-mono text-xs font-bold uppercase tracking-wider cursor-pointer disabled:opacity-55"
                        >
                          {submitting ? 'Dispatching...' : 'Send Reset Instructions'}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setResetMode('recovery');
                            setTab('reset');
                          }}
                          className="px-4 py-3 rounded-xl bg-void-950 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/15 font-mono text-xs uppercase tracking-wider cursor-pointer"
                        >
                          Use Recovery Seal Code
                        </button>
                      </div>
                    </motion.form>
                  )}

                  {tab === 'reset' && (
                    <motion.form
                      key="tab-reset"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.18 }}
                      onSubmit={handleResetSubmit}
                      className="space-y-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h2 className="font-serif text-lg font-bold text-white">Reset Password</h2>
                        <div className="flex rounded-lg bg-void-950 border border-slate-800 p-0.5 text-[10.5px] font-mono">
                          <button
                            type="button"
                            onClick={() => setResetMode('token')}
                            className={`px-2.5 py-1 rounded-md cursor-pointer ${
                              resetMode === 'token' ? 'bg-gold-500 text-void-950 font-bold' : 'text-slate-400'
                            }`}
                          >
                            Reset Token
                          </button>
                          <button
                            type="button"
                            onClick={() => setResetMode('recovery')}
                            className={`px-2.5 py-1 rounded-md cursor-pointer ${
                              resetMode === 'recovery' ? 'bg-emerald-500 text-void-950 font-bold' : 'text-slate-400'
                            }`}
                          >
                            Recovery Seal
                          </button>
                        </div>
                      </div>

                      {resetMode === 'token' ? (
                        <div>
                          <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                            Reset Token
                          </label>
                          <input
                            type="text"
                            required
                            value={resetToken}
                            onChange={(e) => setResetToken(e.target.value)}
                            placeholder="Paste reset token"
                            className="w-full rounded-xl border border-slate-700/80 bg-void-950/90 px-3.5 py-2.5 text-xs font-mono text-slate-100 focus:outline-none focus:border-gold-400"
                          />
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                              Account Email
                            </label>
                            <input
                              type="email"
                              required
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              placeholder="you@aetheria.world"
                              className="w-full rounded-xl border border-slate-700/80 bg-void-950/90 px-3 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-gold-400"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                              Chronicle Recovery Seal
                            </label>
                            <input
                              type="text"
                              required
                              value={recoveryCodeInput}
                              onChange={(e) => setRecoveryCodeInput(e.target.value)}
                              placeholder="AETH-XXXX-XXXX-XXXX"
                              className="w-full rounded-xl border border-slate-700/80 bg-void-950/90 px-3 py-2.5 text-xs font-mono text-emerald-300 uppercase focus:outline-none focus:border-emerald-400"
                            />
                          </div>
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <PasswordInput
                          id="reset-new-password"
                          label="New Password"
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          minLength={8}
                          autoComplete="new-password"
                        />
                        <PasswordInput
                          id="reset-confirm-password"
                          label="Confirm New Password"
                          value={confirmNewPassword}
                          onChange={(e) => setConfirmNewPassword(e.target.value)}
                          autoComplete="new-password"
                        />
                      </div>

                      <PasswordStrengthMeter password={newPassword} />

                      <button
                        type="submit"
                        disabled={submitting || !resetPasswordsMatch}
                        className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-gold-400 text-void-950 font-mono text-xs font-bold uppercase tracking-wider cursor-pointer disabled:opacity-55"
                      >
                        <Lock className="w-3.5 h-3.5 inline mr-1.5" />
                        {submitting ? 'Updating Seal...' : 'Confirm Password Reset'}
                      </button>
                    </motion.form>
                  )}

                  {tab === 'verify' && (
                    <motion.form
                      key="tab-verify"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.18 }}
                      onSubmit={handleVerifySubmit}
                      className="space-y-4"
                    >
                      <div className="flex items-center gap-2.5">
                        <MailCheck className="w-5 h-5 text-emerald-400" />
                        <h2 className="font-serif text-lg font-bold text-white">Verify Email Seal</h2>
                      </div>
                      <input
                        type="text"
                        required
                        value={verifyTokenInput}
                        onChange={(e) => setVerifyTokenInput(e.target.value)}
                        placeholder="Paste verification token"
                        className="w-full rounded-xl border border-slate-700/80 bg-void-950 px-3.5 py-2.5 text-xs font-mono text-slate-100 focus:outline-none focus:border-emerald-400"
                      />
                      <div className="flex flex-wrap gap-3">
                        <button
                          type="submit"
                          disabled={submitting}
                          className="flex-1 py-3 rounded-xl bg-emerald-500 text-void-950 font-mono text-xs font-bold uppercase tracking-wider cursor-pointer disabled:opacity-55"
                        >
                          {submitting ? 'Verifying...' : 'Verify Email Token'}
                        </button>
                        {user && (
                          <Link
                            to="/dashboard"
                            className="px-4 py-3 rounded-xl bg-void-950 border border-slate-700 text-slate-200 font-mono text-xs uppercase"
                          >
                            Go to Dashboard
                          </Link>
                        )}
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              )}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
