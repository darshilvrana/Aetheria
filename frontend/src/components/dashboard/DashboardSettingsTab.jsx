import React, { useState } from 'react';
import {
  Save,
  KeyRound,
  Mail,
  ShieldCheck,
  Laptop,
  Trash2,
  Download,
  Bell,
  Eye,
  AlertTriangle,
  CheckCircle2,
  Copy,
  Check,
  Upload,
} from 'lucide-react';
import { apiClient } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { AVATAR_PRESETS, UserAvatar } from '../ui/UserAvatar';
import { PasswordInput, PasswordStrengthMeter } from '../ui/PasswordInput';

const LANGUAGES = ['English', 'Japanese', 'Korean', 'Spanish', 'French', 'German', 'Portuguese'];

export function DashboardSettingsTab({ dashboard, onRefresh }) {
  const { user, updateUserLocal, logout } = useAuth();

  // Profile state
  const [displayName, setDisplayName] = useState(user?.displayName || '');
  const [username, setUsername] = useState(user?.username || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [country, setCountry] = useState(user?.country || '');
  const [preferredLanguage, setPreferredLanguage] = useState(user?.preferredLanguage || 'English');
  const [avatarUrl, setAvatarUrl] = useState(user?.avatarUrl || 'preset:zero');

  // Password state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');

  // Email change state
  const [newEmail, setNewEmail] = useState('');
  const [emailPassword, setEmailPassword] = useState('');
  const [verificationToken, setVerificationToken] = useState('');

  // Recovery code state
  const [recoveryPassword, setRecoveryPassword] = useState('');
  const [generatedRecovery, setGeneratedRecovery] = useState('');
  const [copiedRec, setCopiedRec] = useState(false);

  // Delete account modal state
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deletePassword, setDeletePassword] = useState('');
  const [deleteConfirmText, setDeleteConfirmText] = useState('');

  // Feedback
  const [busyKey, setBusyKey] = useState('');
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  const setOk = (text) => setFeedback({ type: 'ok', text });
  const setErr = (err) => setFeedback({ type: 'err', text: err?.message || String(err) });

  const handleAvatarUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 350 * 1024) {
      setErr('Please choose an image smaller than 350 KB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setAvatarUrl(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setBusyKey('profile');
    setFeedback({ type: '', text: '' });
    try {
      const res = await apiClient.updateProfile({
        displayName: displayName.trim(),
        username: username.trim(),
        bio: bio.trim(),
        country: country.trim(),
        preferredLanguage,
        avatarUrl,
      });
      if (res?.user) updateUserLocal(res.user);
      setOk('Profile archive details updated cleanly.');
      onRefresh?.();
    } catch (err) {
      setErr(err);
    } finally {
      setBusyKey('');
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmNewPassword) {
      setErr('New passwords do not match.');
      return;
    }
    setBusyKey('password');
    setFeedback({ type: '', text: '' });
    try {
      await apiClient.changePassword({ currentPassword, newPassword });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmNewPassword('');
      setOk('Password updated and other device sessions signed out.');
      onRefresh?.();
    } catch (err) {
      setErr(err);
    } finally {
      setBusyKey('');
    }
  };

  const handleRequestVerification = async () => {
    setBusyKey('verify');
    setFeedback({ type: '', text: '' });
    try {
      const res = await apiClient.requestVerification();
      if (res.alreadyVerified) {
        setOk('Your email address is already verified.');
      } else if (res.verificationToken) {
        setVerificationToken(res.verificationToken);
        setOk('Verification token issued. Confirm below to activate your verified email badge.');
      } else {
        setOk('Verification email dispatched. Check your inbox.');
      }
    } catch (err) {
      setErr(err);
    } finally {
      setBusyKey('');
    }
  };

  const handleConfirmVerificationToken = async () => {
    if (!verificationToken) return;
    setBusyKey('verifyConfirm');
    try {
      const res = await apiClient.verifyEmail(verificationToken);
      if (res?.user) updateUserLocal(res.user);
      setVerificationToken('');
      setOk('Email seal verified!');
      onRefresh?.();
    } catch (err) {
      setErr(err);
    } finally {
      setBusyKey('');
    }
  };

  const handleChangeEmail = async (e) => {
    e.preventDefault();
    setBusyKey('email');
    setFeedback({ type: '', text: '' });
    try {
      const res = await apiClient.changeEmail({ currentPassword: emailPassword, newEmail });
      if (res?.user) updateUserLocal(res.user);
      if (res?.verificationToken) setVerificationToken(res.verificationToken);
      setNewEmail('');
      setEmailPassword('');
      setOk('Email address updated. Please complete verification.');
      onRefresh?.();
    } catch (err) {
      setErr(err);
    } finally {
      setBusyKey('');
    }
  };

  const handleRegenerateRecovery = async (e) => {
    e.preventDefault();
    setBusyKey('recovery');
    try {
      const res = await apiClient.regenerateRecoveryCode(recoveryPassword);
      setGeneratedRecovery(res.recoveryCode);
      setRecoveryPassword('');
      setOk('New Chronicle Recovery Seal Code generated. Save it now.');
      onRefresh?.();
    } catch (err) {
      setErr(err);
    } finally {
      setBusyKey('');
    }
  };

  const handleNotifToggle = async (key, value) => {
    try {
      const res = await apiClient.updateNotificationPreferences({ [key]: value });
      if (res?.user) updateUserLocal(res.user);
      setOk('Notification preferences synchronized.');
    } catch (err) {
      setErr(err);
    }
  };

  const handlePrivacyToggle = async (key, value) => {
    try {
      const res = await apiClient.updatePrivacyPreferences({ [key]: value });
      if (res?.user) updateUserLocal(res.user);
      setOk('Privacy preferences updated.');
    } catch (err) {
      setErr(err);
    }
  };

  const handleExportData = async () => {
    setBusyKey('export');
    try {
      const data = await apiClient.exportArchive();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `aetheria-archive-${user?.username || 'reader'}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      setOk('Personal reading data downloaded.');
    } catch (err) {
      setErr(err);
    } finally {
      setBusyKey('');
    }
  };

  const handleDeleteAccount = async (e) => {
    e.preventDefault();
    setBusyKey('delete');
    try {
      await apiClient.deleteAccount({
        currentPassword: deletePassword,
        confirmation: deleteConfirmText.trim(),
      });
      await logout();
    } catch (err) {
      setErr(err);
      setBusyKey('');
    }
  };

  const sessions = dashboard?.sessions || [];
  const notifPrefs = user?.notificationPreferences || {};
  const privacyPrefs = user?.privacySettings || {};

  return (
    <div className="space-y-6">
      {feedback.text && (
        <div
          className={`flex items-start gap-2.5 p-3.5 rounded-xl border text-xs ${
            feedback.type === 'ok'
              ? 'border-emerald-500/45 bg-emerald-950/30 text-emerald-200'
              : 'border-rose-500/45 bg-rose-950/35 text-rose-200'
          }`}
        >
          {feedback.type === 'ok' ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
          ) : (
            <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
          )}
          <span>{feedback.text}</span>
        </div>
      )}

      {/* 1. Edit Profile & Avatar */}
      <form
        onSubmit={handleSaveProfile}
        className="p-6 rounded-2xl bg-void-900/85 border border-gray-800 space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-800 pb-4">
          <div>
            <h2 className="font-serif text-lg font-bold text-white">Identity & Profile Seal</h2>
            <p className="text-xs text-gray-400">
              Customize how your dossier appears across Aetheria comments and archives.
            </p>
          </div>
          <UserAvatar user={{ ...user, avatarUrl }} size="lg" />
        </div>

        {/* Crest Presets & Upload */}
        <div className="space-y-2">
          <span className="text-[11px] font-mono uppercase tracking-wider text-gray-400 block">
            Select Archive Crest or Upload Portrait
          </span>
          <div className="flex flex-wrap items-center gap-2">
            {AVATAR_PRESETS.map((preset) => {
              const Icon = preset.icon;
              const selected = avatarUrl === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setAvatarUrl(preset.id)}
                  title={preset.label}
                  className={`w-10 h-10 rounded-xl bg-gradient-to-br ${preset.bg} border flex items-center justify-center transition-all cursor-pointer ${
                    selected
                      ? 'border-gold-400 ring-2 ring-gold-500/40 scale-105'
                      : 'border-gray-800 hover:border-gray-600'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${preset.iconColor}`} />
                </button>
              );
            })}

            <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-void-950 border border-gray-800 hover:border-gold-500/50 text-xs font-mono text-gray-300 hover:text-gold-300 cursor-pointer">
              <Upload className="w-3.5 h-3.5" />
              <span>Upload Image</span>
              <input type="file" accept="image/*" onChange={handleAvatarUpload} className="hidden" />
            </label>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[11px] font-mono uppercase tracking-wider text-gray-400 mb-1">
              Display Name
            </label>
            <input
              type="text"
              required
              minLength={2}
              maxLength={48}
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="w-full rounded-xl bg-void-950 border border-gray-800 px-3.5 py-2 text-sm text-white focus:outline-none focus:border-gold-400"
            />
          </div>
          <div>
            <label className="block text-[11px] font-mono uppercase tracking-wider text-gray-400 mb-1">
              Username Handle
            </label>
            <input
              type="text"
              required
              minLength={3}
              maxLength={32}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full rounded-xl bg-void-950 border border-gray-800 px-3.5 py-2 text-sm text-white focus:outline-none focus:border-gold-400"
            />
          </div>
          <div>
            <label className="block text-[11px] font-mono uppercase tracking-wider text-gray-400 mb-1">
              Country / Region
            </label>
            <input
              type="text"
              maxLength={80}
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              placeholder="e.g. India, Japan, United Kingdom"
              className="w-full rounded-xl bg-void-950 border border-gray-800 px-3.5 py-2 text-sm text-white focus:outline-none focus:border-gold-400"
            />
          </div>
          <div>
            <label className="block text-[11px] font-mono uppercase tracking-wider text-gray-400 mb-1">
              Preferred Language
            </label>
            <select
              value={preferredLanguage}
              onChange={(e) => setPreferredLanguage(e.target.value)}
              className="w-full rounded-xl bg-void-950 border border-gray-800 px-3.5 py-2 text-sm text-white focus:outline-none focus:border-gold-400"
            >
              {LANGUAGES.map((lang) => (
                <option key={lang} value={lang}>
                  {lang}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-mono uppercase tracking-wider text-gray-400 mb-1">
            Reader Biography
          </label>
          <textarea
            rows={3}
            maxLength={500}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Share your favorite Aetheria arc, kingdom allegiance, or lore notes..."
            className="w-full rounded-xl bg-void-950 border border-gray-800 px-3.5 py-2 text-sm text-white focus:outline-none focus:border-gold-400"
          />
        </div>

        <button
          type="submit"
          disabled={busyKey === 'profile'}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-gold-400 text-void-950 font-mono text-xs font-bold uppercase tracking-wider cursor-pointer disabled:opacity-55"
        >
          <Save className="w-3.5 h-3.5" />
          {busyKey === 'profile' ? 'Saving...' : 'Save Profile Changes'}
        </button>
      </form>

      {/* 2. Email Verification & Change Email */}
      <div className="p-6 rounded-2xl bg-void-900/85 border border-gray-800 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Mail className="w-4 h-4 text-emerald-400" />
            <div>
              <h2 className="font-serif text-lg font-bold text-white">Email Address & Verification</h2>
              <p className="text-xs text-gray-400">
                Current: <span className="font-mono text-gray-200">{user?.email}</span>
              </p>
            </div>
          </div>
          {user?.emailVerified ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-xs font-mono text-emerald-300 font-bold">
              <ShieldCheck className="w-3.5 h-3.5" /> Verified
            </span>
          ) : (
            <button
              type="button"
              onClick={handleRequestVerification}
              disabled={busyKey === 'verify'}
              className="px-3.5 py-1.5 rounded-xl bg-amber-500/15 border border-amber-500/45 text-amber-300 hover:bg-amber-500/25 text-xs font-mono font-bold cursor-pointer"
            >
              {busyKey === 'verify' ? 'Preparing...' : 'Verify Email Now'}
            </button>
          )}
        </div>

        {verificationToken && (
          <div className="p-4 rounded-xl bg-void-950 border border-emerald-500/40 flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs text-emerald-200">
              Verification Seal Token Ready — click Confirm to verify your email address immediately.
            </div>
            <button
              type="button"
              onClick={handleConfirmVerificationToken}
              disabled={busyKey === 'verifyConfirm'}
              className="px-3.5 py-1.5 rounded-lg bg-emerald-500 text-void-950 font-mono text-xs font-bold cursor-pointer"
            >
              Confirm Verification
            </button>
          </div>
        )}

        <form onSubmit={handleChangeEmail} className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
          <div>
            <label className="block text-[11px] font-mono uppercase tracking-wider text-gray-400 mb-1">
              New Email Address
            </label>
            <input
              type="email"
              required
              value={newEmail}
              onChange={(e) => setNewEmail(e.target.value)}
              placeholder="new-email@aetheria.world"
              className="w-full rounded-xl bg-void-950 border border-gray-800 px-3 py-2 text-sm text-white focus:outline-none focus:border-gold-400"
            />
          </div>
          <div>
            <label className="block text-[11px] font-mono uppercase tracking-wider text-gray-400 mb-1">
              Current Password
            </label>
            <input
              type="password"
              required
              value={emailPassword}
              onChange={(e) => setEmailPassword(e.target.value)}
              placeholder="Verify identity"
              className="w-full rounded-xl bg-void-950 border border-gray-800 px-3 py-2 text-sm text-white focus:outline-none focus:border-gold-400"
            />
          </div>
          <button
            type="submit"
            disabled={busyKey === 'email'}
            className="py-2.5 px-4 rounded-xl bg-void-950 border border-gold-500/40 text-gold-300 hover:bg-gold-500/15 font-mono text-xs font-bold uppercase tracking-wider cursor-pointer"
          >
            {busyKey === 'email' ? 'Updating...' : 'Update Email'}
          </button>
        </form>
      </div>

      {/* 3. Password & Recovery Seal */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <form
          onSubmit={handleChangePassword}
          className="p-6 rounded-2xl bg-void-900/85 border border-gray-800 space-y-4"
        >
          <div className="flex items-center gap-2">
            <KeyRound className="w-4 h-4 text-gold-400" />
            <h2 className="font-serif text-lg font-bold text-white">Change Password</h2>
          </div>

          <PasswordInput
            id="dash-current-pw"
            label="Current Password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            placeholder="Enter current password"
          />
          <PasswordInput
            id="dash-new-pw"
            label="New Password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            minLength={8}
            autoComplete="new-password"
          />
          <PasswordStrengthMeter password={newPassword} />
          <PasswordInput
            id="dash-confirm-pw"
            label="Confirm New Password"
            value={confirmNewPassword}
            onChange={(e) => setConfirmNewPassword(e.target.value)}
            placeholder="Repeat new password"
            autoComplete="new-password"
          />

          <button
            type="submit"
            disabled={busyKey === 'password'}
            className="w-full py-2.5 rounded-xl bg-gold-500 text-void-950 font-mono text-xs font-bold uppercase tracking-wider cursor-pointer disabled:opacity-55"
          >
            {busyKey === 'password' ? 'Rotating Password...' : 'Update Password'}
          </button>
        </form>

        <form
          onSubmit={handleRegenerateRecovery}
          className="p-6 rounded-2xl bg-void-900/85 border border-gray-800 space-y-4 flex flex-col justify-between"
        >
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <h2 className="font-serif text-lg font-bold text-white">Chronicle Recovery Seal</h2>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed">
              Generate a fresh one-time recovery seal code to reset your password on any device without email access.
            </p>
            {generatedRecovery && (
              <div className="p-3.5 rounded-xl bg-void-950 border border-emerald-500/45 space-y-1.5">
                <div className="flex items-center justify-between text-[10.5px] font-mono text-emerald-400">
                  <span>NEW RECOVERY SEAL (SAVE NOW)</span>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(generatedRecovery);
                      setCopiedRec(true);
                      setTimeout(() => setCopiedRec(false), 1800);
                    }}
                    className="inline-flex items-center gap-1 cursor-pointer"
                  >
                    {copiedRec ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                    {copiedRec ? 'Copied' : 'Copy'}
                  </button>
                </div>
                <div className="font-mono text-base font-bold text-white tracking-wider select-all">
                  {generatedRecovery}
                </div>
              </div>
            )}
          </div>

          <div className="space-y-3">
            <PasswordInput
              id="dash-rec-pw"
              label="Confirm Password to Rotate Seal"
              value={recoveryPassword}
              onChange={(e) => setRecoveryPassword(e.target.value)}
              placeholder="Current password"
            />
            <button
              type="submit"
              disabled={busyKey === 'recovery'}
              className="w-full py-2.5 rounded-xl bg-void-950 border border-emerald-500/45 text-emerald-300 hover:bg-emerald-500/15 font-mono text-xs font-bold uppercase tracking-wider cursor-pointer"
            >
              {busyKey === 'recovery' ? 'Regenerating...' : 'Generate New Recovery Seal'}
            </button>
          </div>
        </form>
      </div>

      {/* 4. Notification & Privacy Preferences */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl bg-void-900/85 border border-gray-800 space-y-3">
          <div className="flex items-center gap-2 pb-2 border-b border-gray-800">
            <Bell className="w-4 h-4 text-gold-400" />
            <h2 className="font-serif text-lg font-bold text-white">Notification Preferences</h2>
          </div>
          {[
            { key: 'newChapters', label: 'Newly published chapters' },
            { key: 'bookmarkUpdates', label: 'Updates to bookmarked chapters' },
            { key: 'readingMilestones', label: 'Unlocked achievements & streaks' },
            { key: 'securityAlerts', label: 'Account sign-ins & security alerts' },
            { key: 'announcements', label: 'Major Aetheria lore announcements' },
          ].map((item) => (
            <label
              key={item.key}
              className="flex items-center justify-between py-2 text-xs text-gray-300 cursor-pointer"
            >
              <span>{item.label}</span>
              <input
                type="checkbox"
                checked={notifPrefs[item.key] !== false}
                onChange={(e) => handleNotifToggle(item.key, e.target.checked)}
                className="rounded border-gray-700 bg-void-950 text-gold-500"
              />
            </label>
          ))}
        </div>

        <div className="p-6 rounded-2xl bg-void-900/85 border border-gray-800 space-y-3">
          <div className="flex items-center gap-2 pb-2 border-b border-gray-800">
            <Eye className="w-4 h-4 text-emerald-400" />
            <h2 className="font-serif text-lg font-bold text-white">Privacy Settings</h2>
          </div>
          {[
            { key: 'profilePublic', label: 'Allow public reader dossier visibility' },
            { key: 'showReadingActivity', label: 'Show reading activity in chronicle stats' },
            { key: 'showStreak', label: 'Display reading streak badge' },
          ].map((item) => (
            <label
              key={item.key}
              className="flex items-center justify-between py-2 text-xs text-gray-300 cursor-pointer"
            >
              <span>{item.label}</span>
              <input
                type="checkbox"
                checked={Boolean(privacyPrefs[item.key])}
                onChange={(e) => handlePrivacyToggle(item.key, e.target.checked)}
                className="rounded border-gray-700 bg-void-950 text-emerald-500"
              />
            </label>
          ))}
        </div>
      </div>

      {/* 5. Active Device Sessions */}
      <div className="p-6 rounded-2xl bg-void-900/85 border border-gray-800 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-800 pb-3">
          <div className="flex items-center gap-2">
            <Laptop className="w-4 h-4 text-gold-400" />
            <h2 className="font-serif text-lg font-bold text-white">
              Active Authenticated Sessions ({sessions.length})
            </h2>
          </div>
          {sessions.length > 1 && (
            <button
              type="button"
              onClick={async () => {
                await apiClient.revokeOtherSessions();
                setOk('Signed out of all other sessions.');
                onRefresh?.();
              }}
              className="px-3 py-1.5 rounded-lg bg-rose-500/15 border border-rose-500/35 text-rose-300 text-xs font-mono cursor-pointer hover:bg-rose-500/25"
            >
              Sign Out Other Devices
            </button>
          )}
        </div>

        <div className="space-y-2">
          {sessions.map((s) => (
            <div
              key={s.id}
              className="p-3.5 rounded-xl bg-void-950 border border-gray-800 flex flex-wrap items-center justify-between gap-3 text-xs"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-gray-100">{s.deviceLabel}</span>
                  {s.isCurrent && (
                    <span className="px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-[10px] font-mono">
                      Current Session
                    </span>
                  )}
                  {s.rememberMe && (
                    <span className="px-2 py-0.5 rounded bg-gold-500/10 border border-gold-500/30 text-gold-300 text-[10px] font-mono">
                      Remembered
                    </span>
                  )}
                </div>
                <p className="text-[11px] font-mono text-gray-500 mt-0.5">
                  Last active: {new Date(s.lastActiveAt).toLocaleString()}
                </p>
              </div>
              {!s.isCurrent && (
                <button
                  type="button"
                  onClick={async () => {
                    await apiClient.revokeSession(s.id);
                    setOk('Session revoked.');
                    onRefresh?.();
                  }}
                  className="px-3 py-1.5 rounded-lg bg-void-900 border border-gray-700 hover:border-rose-500/50 text-rose-300 font-mono text-[11px] cursor-pointer"
                >
                  Revoke
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 6. Export Data & Danger Zone */}
      <div className="p-6 rounded-2xl bg-void-900/85 border border-rose-500/25 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-serif text-lg font-bold text-white">Archive Export & Account Deletion</h2>
            <p className="text-xs text-gray-400">
              Download your complete reading archive as JSON, or permanently erase your account.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={handleExportData}
              disabled={busyKey === 'export'}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-void-950 border border-gold-500/40 text-gold-300 hover:bg-gold-500/15 font-mono text-xs cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              {busyKey === 'export' ? 'Preparing...' : 'Download Personal Data'}
            </button>
            <button
              type="button"
              onClick={() => setDeleteOpen((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-300 hover:bg-rose-500/25 font-mono text-xs cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Delete Account
            </button>
          </div>
        </div>

        {deleteOpen && (
          <form
            onSubmit={handleDeleteAccount}
            className="p-4 rounded-xl bg-rose-950/25 border border-rose-500/45 space-y-3"
          >
            <p className="text-xs text-rose-200 leading-relaxed">
              This permanently removes your profile, progress, bookmarks, comments, and archive library. Enter your password and type <strong>DELETE</strong> to confirm.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="password"
                required
                value={deletePassword}
                onChange={(e) => setDeletePassword(e.target.value)}
                placeholder="Current password"
                className="rounded-xl bg-void-950 border border-rose-500/40 px-3 py-2 text-sm text-white focus:outline-none"
              />
              <input
                type="text"
                required
                value={deleteConfirmText}
                onChange={(e) => setDeleteConfirmText(e.target.value)}
                placeholder="Type DELETE"
                className="rounded-xl bg-void-950 border border-rose-500/40 px-3 py-2 text-sm font-mono uppercase text-white focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={busyKey === 'delete' || deleteConfirmText.trim() !== 'DELETE'}
              className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 disabled:opacity-45 text-white font-mono text-xs font-bold uppercase cursor-pointer"
            >
              {busyKey === 'delete' ? 'Deleting...' : 'Permanently Delete Account'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
