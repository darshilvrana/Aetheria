import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FileEdit,
  Plus,
  Trash2,
  Save,
  AlertTriangle,
  CheckCircle2,
  ShieldAlert,
  ArrowLeft,
  BookOpen,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { apiClient } from '../services/api.js';
import { VOLUME_ONE_ROADMAP } from '../data/novel/roadmap.js';
import { AetheriaSelect } from '../components/ui/AetheriaSelect.jsx';

function countWordsFromText(text) {
  return String(text || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

const EMPTY_FORM = {
  id: '',
  slug: '',
  arcId: 'arc-1',
  arcTitle: VOLUME_ONE_ROADMAP[0]?.title || 'Arc I — The Fall Beyond Ascension',
  status: 'draft',
  chapterLabel: '',
  title: '',
  subtitle: '',
  year: '1492 AE',
  eraId: 'rune',
  protagonistLevel: 5,
  canonStatus: 'Volume One Canon • Published',
  releaseDate: 'November 28, 2026',
  summary: '',
  proseText: '',
};

export function AdminChaptersPage() {
  const { user, loading, openAuthModal } = useAuth();
  const [chapters, setChapters] = useState([]);
  const [loadingChapters, setLoadingChapters] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', message: '' });

  const wordCount = useMemo(() => countWordsFromText(form.proseText), [form.proseText]);
  const meetsPublishMinimum = wordCount >= 3000;

  const fetchChapters = async () => {
    setLoadingChapters(true);
    try {
      const [pubRes, draftRes] = await Promise.allSettled([
        apiClient.getChapters({ status: 'published', limit: 200 }),
        apiClient.getChapters({ status: 'draft', limit: 200 }),
      ]);
      const combined = [
        ...(pubRes.status === 'fulfilled' ? pubRes.value.items || [] : []),
        ...(draftRes.status === 'fulfilled' ? draftRes.value.items || [] : []),
      ].sort((a, b) => a.id - b.id);
      setChapters(combined);
    } catch {
      // Non-fatal
    } finally {
      setLoadingChapters(false);
    }
  };

  useEffect(() => {
    document.title = 'Author Publishing CMS | Aetheria';
    if (user?.role === 'admin') {
      fetchChapters();
    }
  }, [user]);

  const handleSelectArc = (arcId) => {
    const arc = VOLUME_ONE_ROADMAP.find((a) => a.id === arcId);
    setForm((prev) => ({
      ...prev,
      arcId,
      arcTitle: arc ? `${arc.roman} — ${arc.title}` : prev.arcTitle,
    }));
  };

  const handleEditChapter = async (chapterId) => {
    setFeedback({ type: '', message: '' });
    try {
      const res = await apiClient.getChapter(chapterId);
      const ch = res.chapter;
      setEditingId(ch.id);
      setForm({
        id: String(ch.id),
        slug: ch.slug,
        arcId: ch.arcId,
        arcTitle: ch.arcTitle,
        status: ch.status,
        chapterLabel: ch.chapterLabel,
        title: ch.title,
        subtitle: ch.subtitle,
        year: ch.year,
        eraId: ch.eraId,
        protagonistLevel: ch.protagonistLevel,
        canonStatus: ch.canonStatus,
        releaseDate: ch.releaseDate,
        summary: ch.summary,
        proseText: (ch.content || []).join('\n\n'),
      });
    } catch (err) {
      setFeedback({ type: 'error', message: err.message || 'Failed to load chapter for editing.' });
    }
  };

  const handleResetForm = () => {
    const nextNum = chapters.length > 0 ? Math.max(...chapters.map((c) => c.id)) + 1 : 46;
    setEditingId(null);
    setForm({
      ...EMPTY_FORM,
      id: String(nextNum),
      slug: `chapter-${nextNum}`,
      chapterLabel: `Chapter ${nextNum}`,
      title: `Chapter ${nextNum}: `,
    });
    setFeedback({ type: '', message: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFeedback({ type: '', message: '' });
    const paragraphs = form.proseText
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .filter(Boolean);

    if (form.status === 'published' && wordCount < 3000) {
      setFeedback({
        type: 'error',
        message: `Published chapters require at least 3,000 words (currently ${wordCount}). Save as draft or expand manuscript prose.`,
      });
      return;
    }

    const payload = {
      id: form.id ? Number(form.id) : undefined,
      slug: form.slug.trim(),
      arcId: form.arcId,
      arcTitle: form.arcTitle,
      status: form.status,
      chapterLabel: form.chapterLabel.trim(),
      title: form.title.trim(),
      subtitle: form.subtitle.trim(),
      year: form.year.trim(),
      eraId: form.eraId,
      protagonistLevel: Number(form.protagonistLevel) || 1,
      canonStatus: form.canonStatus,
      releaseDate: form.releaseDate,
      summary: form.summary.trim(),
      content: paragraphs,
      continentIds: ['aethelheim'],
      kingdomIds: ['k-aeth-4'],
      characterIds: ['tr-aeth-1'],
      runeIds: ['lux-celestia'],
      warIds: [],
      frontlineIds: [],
      artifactNames: [],
      precedingEventIds: [],
    };

    setSubmitting(true);
    try {
      if (editingId) {
        await apiClient.updateChapter(editingId, payload);
        setFeedback({ type: 'success', message: `Updated Chapter ${editingId} successfully.` });
      } else {
        const res = await apiClient.createChapter(payload);
        setFeedback({ type: 'success', message: `Created Chapter ${res.chapter?.id || payload.id}.` });
      }
      await fetchChapters();
    } catch (err) {
      setFeedback({ type: 'error', message: err.message || 'Save failed.' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (chapterId) => {
    if (!window.confirm(`Delete Chapter ${chapterId} permanently from PostgreSQL?`)) return;
    try {
      await apiClient.deleteChapter(chapterId);
      if (editingId === chapterId) {
        handleResetForm();
      }
      setFeedback({ type: 'success', message: `Deleted Chapter ${chapterId}.` });
      await fetchChapters();
    } catch (err) {
      setFeedback({ type: 'error', message: err.message || 'Delete failed.' });
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-void-950 text-white pt-32 pb-20 px-4 text-center">
        <p className="font-mono text-xs text-gold-400">Verifying author authorization...</p>
      </main>
    );
  }

  if (!user || user.role !== 'admin') {
    return (
      <main className="min-h-screen bg-void-950 text-white pt-32 pb-20 px-4">
        <div className="max-w-lg mx-auto p-8 rounded-2xl bg-void-900 border border-rose-500/35 text-center space-y-4">
          <ShieldAlert className="w-12 h-12 text-rose-400 mx-auto" />
          <h1 className="font-serif text-2xl font-bold text-white">Author Authorization Required</h1>
          <p className="text-xs text-gray-300 font-sans leading-relaxed">
            The Aetheria Chapter Publishing CMS is restricted to accounts with <code className="text-gold-300">admin</code> privileges.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            {!user && (
              <button
                type="button"
                onClick={() => openAuthModal('login')}
                className="px-5 py-2.5 rounded-xl bg-gold-500 text-void-950 font-mono text-xs font-bold uppercase cursor-pointer"
              >
                Sign In with Author Account
              </button>
            )}
            <Link
              to="/chapters"
              className="px-5 py-2.5 rounded-xl bg-void-950 border border-gray-700 text-gray-200 font-mono text-xs uppercase"
            >
              Return to Library
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-void-950 text-white pt-24 pb-20 px-4 md:px-10">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-800 pb-5">
          <div>
            <Link
              to="/chapters"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-gray-400 hover:text-gold-400 mb-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Webnovel Library
            </Link>
            <h1 className="font-serif text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-2.5">
              <FileEdit className="w-6 h-6 text-gold-400" /> Volume One Chapter Publishing CMS
            </h1>
          </div>
          <button
            type="button"
            onClick={handleResetForm}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gold-500 text-void-950 font-mono text-xs font-bold uppercase cursor-pointer"
          >
            <Plus className="w-4 h-4" /> New Chapter Draft
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Existing Chapter List */}
          <aside className="lg:col-span-4 rounded-2xl bg-void-900 border border-gray-800 p-4 space-y-3 max-h-[75vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-gray-800 pb-2">
              <span className="font-mono text-xs uppercase tracking-wider text-gold-400 font-bold">
                Manuscripts ({chapters.length})
              </span>
              {loadingChapters && <span className="text-[10px] font-mono text-gray-500">Syncing...</span>}
            </div>
            <div className="space-y-2">
              {chapters.map((ch) => (
                <div
                  key={ch.id}
                  className={`p-3 rounded-xl border transition-colors ${
                    editingId === ch.id
                      ? 'bg-gold-500/10 border-gold-500/50'
                      : 'bg-void-950 border-gray-800 hover:border-gray-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[10px] font-mono">
                    <span className="text-gold-300 font-bold">{ch.chapterLabel}</span>
                    <span
                      className={
                        ch.status === 'published' ? 'text-emerald-400 uppercase' : 'text-amber-400 uppercase'
                      }
                    >
                      {ch.status} • {Number(ch.wordCount || 0).toLocaleString()}w
                    </span>
                  </div>
                  <div className="font-serif text-sm font-semibold text-white truncate mt-1">{ch.title}</div>
                  <div className="flex items-center justify-end gap-2 mt-2">
                    <Link
                      to={`/chapters/${ch.id}`}
                      className="text-[10px] font-mono text-gray-400 hover:text-gold-300 flex items-center gap-1"
                    >
                      <BookOpen className="w-3 h-3" /> View
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleEditChapter(ch.id)}
                      className="text-[10px] font-mono text-emerald-400 hover:underline cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(ch.id)}
                      className="text-[10px] font-mono text-rose-400 hover:underline cursor-pointer"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </aside>

          {/* Author Manuscript Editor */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-8 rounded-2xl bg-void-900 border border-gray-800 p-6 space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-800 pb-3">
              <h2 className="font-serif font-bold text-lg text-white">
                {editingId ? `Editing Chapter #${editingId}` : 'Compose New Chapter'}
              </h2>
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold border ${
                  meetsPublishMinimum
                    ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-300'
                    : 'bg-amber-500/15 border-amber-500/35 text-amber-300'
                }`}
              >
                {meetsPublishMinimum ? (
                  <CheckCircle2 className="w-3.5 h-3.5" />
                ) : (
                  <AlertTriangle className="w-3.5 h-3.5" />
                )}
                {wordCount.toLocaleString()} / 3,000 min words
              </span>
            </div>

            {feedback.message && (
              <div
                className={`p-3 rounded-xl border text-xs font-mono ${
                  feedback.type === 'error'
                    ? 'bg-rose-950/40 border-rose-500/40 text-rose-300'
                    : 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300'
                }`}
              >
                {feedback.message}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[10.5px] font-mono uppercase text-gray-400 mb-1">Chapter ID</label>
                <input
                  type="number"
                  min={1}
                  required
                  disabled={Boolean(editingId)}
                  value={form.id}
                  onChange={(e) => setForm((p) => ({ ...p, id: e.target.value }))}
                  className="w-full rounded-lg bg-void-950 border border-gray-800 px-3 py-2 text-xs font-mono text-white disabled:opacity-60"
                />
              </div>
              <div>
                <label className="block text-[10.5px] font-mono uppercase text-gray-400 mb-1">URL Slug</label>
                <input
                  type="text"
                  required
                  value={form.slug}
                  onChange={(e) => setForm((p) => ({ ...p, slug: e.target.value }))}
                  placeholder="chapter-46"
                  className="w-full rounded-lg bg-void-950 border border-gray-800 px-3 py-2 text-xs font-mono text-white"
                />
              </div>
              <div>
                <label className="block text-[10.5px] font-mono uppercase text-gray-400 mb-1">Publication Status</label>
                <AetheriaSelect
                  ariaLabel="Publication Status"
                  variant="compact"
                  value={form.status}
                  onChange={(val) => setForm((p) => ({ ...p, status: val }))}
                  options={[
                    { value: 'draft', label: 'Draft', meta: 'Any length allowed' },
                    { value: 'published', label: 'Published', meta: '3,000+ words enforced' },
                  ]}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[10.5px] font-mono uppercase text-gray-400 mb-1">Story Arc</label>
                <AetheriaSelect
                  ariaLabel="Story Arc"
                  icon={BookOpen}
                  variant="compact"
                  searchable
                  searchPlaceholder="Search Volume I arc..."
                  value={form.arcId}
                  onChange={handleSelectArc}
                  options={VOLUME_ONE_ROADMAP.map((arc) => ({
                    value: arc.id,
                    label: `${arc.roman}: ${arc.title}`,
                    badge: arc.chapterRange,
                  }))}
                />
              </div>
              <div>
                <label className="block text-[10.5px] font-mono uppercase text-gray-400 mb-1">Protagonist Level</label>
                <input
                  type="number"
                  min={1}
                  max={999}
                  value={form.protagonistLevel}
                  onChange={(e) => setForm((p) => ({ ...p, protagonistLevel: e.target.value }))}
                  className="w-full rounded-lg bg-void-950 border border-gray-800 px-3 py-2 text-xs font-mono text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[10.5px] font-mono uppercase text-gray-400 mb-1">Chapter Label</label>
                <input
                  type="text"
                  required
                  value={form.chapterLabel}
                  onChange={(e) => setForm((p) => ({ ...p, chapterLabel: e.target.value }))}
                  placeholder="Chapter 46"
                  className="w-full rounded-lg bg-void-950 border border-gray-800 px-3 py-2 text-xs text-white"
                />
              </div>
              <div>
                <label className="block text-[10.5px] font-mono uppercase text-gray-400 mb-1">Full Title</label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                  placeholder="Chapter 46: Into the Bronze Gale"
                  className="w-full rounded-lg bg-void-950 border border-gray-800 px-3 py-2 text-xs text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10.5px] font-mono uppercase text-gray-400 mb-1">Chapter Subtitle / Date Anchor</label>
              <input
                type="text"
                required
                value={form.subtitle}
                onChange={(e) => setForm((p) => ({ ...p, subtitle: e.target.value }))}
                placeholder="1492 AE • Aero-Nadir Lower Harbour (Arc II)"
                className="w-full rounded-lg bg-void-950 border border-gray-800 px-3 py-2 text-xs font-mono text-white"
              />
            </div>

            <div>
              <label className="block text-[10.5px] font-mono uppercase text-gray-400 mb-1">Synopsis Summary</label>
              <textarea
                rows={2}
                required
                value={form.summary}
                onChange={(e) => setForm((p) => ({ ...p, summary: e.target.value }))}
                className="w-full rounded-lg bg-void-950 border border-gray-800 px-3 py-2 text-xs text-white"
              />
            </div>

            <div>
              <label className="block text-[10.5px] font-mono uppercase text-gray-400 mb-1">
                Chapter Prose (Separate paragraphs with a blank line; use "Section I — Title" headers)
              </label>
              <textarea
                rows={14}
                required
                value={form.proseText}
                onChange={(e) => setForm((p) => ({ ...p, proseText: e.target.value }))}
                placeholder={'Section I — Opening Scene\n\nWrite full chapter prose here...'}
                className="w-full rounded-lg bg-void-950 border border-gray-800 px-4 py-3 text-sm font-serif text-gray-100 leading-relaxed"
              />
            </div>

            <div className="flex justify-end gap-3 pt-2">
              {editingId && (
                <button
                  type="button"
                  onClick={() => handleDelete(editingId)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-void-950 border border-rose-500/40 text-rose-400 font-mono text-xs uppercase cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Delete
                </button>
              )}
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gold-500 text-void-950 font-mono text-xs font-bold uppercase tracking-wider cursor-pointer disabled:opacity-60"
              >
                <Save className="w-4 h-4" />
                {submitting ? 'Saving...' : editingId ? 'Save Chapter Changes' : 'Create Chapter'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
