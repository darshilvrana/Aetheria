const TOKEN_STORAGE_KEY = 'aetheria_auth_token_v1';

const RAW_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').trim().replace(/\/+$/, '');

export function getApiUrl(path) {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return RAW_BASE_URL ? `${RAW_BASE_URL}${normalizedPath}` : normalizedPath;
}

export function getStoredAuthToken() {
  try {
    return (
      window.localStorage.getItem(TOKEN_STORAGE_KEY) ||
      window.sessionStorage.getItem(TOKEN_STORAGE_KEY) ||
      ''
    );
  } catch {
    return '';
  }
}

export function setStoredAuthToken(token, rememberMe = true) {
  try {
    window.localStorage.removeItem(TOKEN_STORAGE_KEY);
    window.sessionStorage.removeItem(TOKEN_STORAGE_KEY);
    if (token) {
      if (rememberMe) {
        window.localStorage.setItem(TOKEN_STORAGE_KEY, token);
      } else {
        window.sessionStorage.setItem(TOKEN_STORAGE_KEY, token);
      }
    }
  } catch {
    // Ignore storage errors in restricted browsing modes
  }
}

export class ApiError extends Error {
  constructor(message, status, payload = null) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.payload = payload;
  }
}

export async function apiRequest(path, options = {}) {
  const { method = 'GET', body, headers = {}, signal, keepalive = false } = options;
  const token = getStoredAuthToken();

  const requestHeaders = {
    Accept: 'application/json',
    ...headers,
  };

  if (body !== undefined && !requestHeaders['Content-Type']) {
    requestHeaders['Content-Type'] = 'application/json';
  }
  if (token && !requestHeaders.Authorization) {
    requestHeaders.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(getApiUrl(path), {
    method,
    headers: requestHeaders,
    credentials: 'include',
    body: body !== undefined ? JSON.stringify(body) : undefined,
    signal,
    keepalive,
  });

  const contentType = response.headers.get('content-type') || '';
  const payload = contentType.includes('application/json')
    ? await response.json().catch(() => null)
    : await response.text().catch(() => null);

  if (!response.ok) {
    const message =
      (payload && typeof payload === 'object' && payload.error) ||
      `Request failed (${response.status})`;
    throw new ApiError(message, response.status, payload);
  }

  return payload;
}

export const apiClient = {
  getHealth() {
    return apiRequest('/api/health');
  },

  // Novel metadata & chapters
  getNovelOverview(signal) {
    return apiRequest('/api/novel/overview', { signal });
  },
  getChapters(params = {}, signal) {
    const searchParams = new URLSearchParams();
    if (params.page) searchParams.set('page', String(params.page));
    if (params.limit) searchParams.set('limit', String(params.limit));
    if (params.arcId) searchParams.set('arcId', String(params.arcId));
    if (params.search) searchParams.set('search', String(params.search));
    if (params.status) searchParams.set('status', String(params.status));
    const qs = searchParams.toString();
    return apiRequest(`/api/chapters${qs ? `?${qs}` : ''}`, { signal });
  },
  getChapter(idOrSlug, signal) {
    return apiRequest(`/api/chapters/${encodeURIComponent(idOrSlug)}`, { signal });
  },
  createChapter(data) {
    return apiRequest('/api/chapters', { method: 'POST', body: data });
  },
  updateChapter(id, data) {
    return apiRequest(`/api/chapters/${encodeURIComponent(id)}`, { method: 'PUT', body: data });
  },
  deleteChapter(id) {
    return apiRequest(`/api/chapters/${encodeURIComponent(id)}`, { method: 'DELETE' });
  },

  // Auth & Security
  register(data) {
    return apiRequest('/api/auth/register', { method: 'POST', body: data });
  },
  login(data) {
    return apiRequest('/api/auth/login', { method: 'POST', body: data });
  },
  logout() {
    return apiRequest('/api/auth/logout', { method: 'POST' });
  },
  getMe(signal) {
    return apiRequest('/api/auth/me', { signal });
  },
  requestVerification() {
    return apiRequest('/api/auth/request-verification', { method: 'POST' });
  },
  verifyEmail(token) {
    return apiRequest('/api/auth/verify-email', { method: 'POST', body: { token } });
  },
  forgotPassword(email) {
    return apiRequest('/api/auth/forgot-password', { method: 'POST', body: { email } });
  },
  resetPassword(data) {
    return apiRequest('/api/auth/reset-password', { method: 'POST', body: data });
  },

  // Personal User Dashboard & Account
  getDashboard(signal) {
    return apiRequest('/api/account/dashboard', { signal });
  },
  updateProfile(data) {
    return apiRequest('/api/account/profile', { method: 'PUT', body: data });
  },
  changePassword(data) {
    return apiRequest('/api/account/password', { method: 'PUT', body: data });
  },
  regenerateRecoveryCode(currentPassword) {
    return apiRequest('/api/account/recovery-code', {
      method: 'POST',
      body: { currentPassword },
    });
  },
  changeEmail(data) {
    return apiRequest('/api/account/email', { method: 'PUT', body: data });
  },
  updatePrivacyPreferences(data) {
    return apiRequest('/api/account/preferences/privacy', { method: 'PUT', body: data });
  },
  updateNotificationPreferences(data) {
    return apiRequest('/api/account/preferences/notifications', { method: 'PUT', body: data });
  },
  getSessions(signal) {
    return apiRequest('/api/account/sessions', { signal });
  },
  revokeSession(sessionId) {
    return apiRequest(`/api/account/sessions/${encodeURIComponent(sessionId)}`, {
      method: 'DELETE',
    });
  },
  revokeOtherSessions() {
    return apiRequest('/api/account/sessions/revoke-others', { method: 'POST' });
  },
  getNotifications(signal) {
    return apiRequest('/api/account/notifications', { signal });
  },
  markNotificationRead(id) {
    return apiRequest(`/api/account/notifications/${encodeURIComponent(id)}/read`, {
      method: 'PUT',
    });
  },
  markAllNotificationsRead() {
    return apiRequest('/api/account/notifications/read-all', { method: 'POST' });
  },
  getLibrary(signal) {
    return apiRequest('/api/account/library', { signal });
  },
  addToLibrary(item) {
    return apiRequest('/api/account/library', { method: 'POST', body: item });
  },
  removeFromLibrary(itemType, itemId) {
    return apiRequest(
      `/api/account/library/${encodeURIComponent(itemType)}/${encodeURIComponent(itemId)}`,
      { method: 'DELETE' }
    );
  },
  exportArchive() {
    return apiRequest('/api/account/export');
  },
  deleteAccount(data) {
    return apiRequest('/api/account', { method: 'DELETE', body: data });
  },

  // Reader progress, history, preferences & bookmarks
  getProgress(signal) {
    return apiRequest('/api/progress', { signal });
  },
  saveProgress(chapterId, payloadOrPercent, options = {}) {
    const body =
      typeof payloadOrPercent === 'number' ? { percent: payloadOrPercent } : payloadOrPercent;
    return apiRequest(`/api/progress/${encodeURIComponent(chapterId)}`, {
      method: 'PUT',
      body,
      keepalive: Boolean(options.keepalive),
    });
  },
  setChapterComplete(chapterId, completed = true) {
    return apiRequest(`/api/progress/${encodeURIComponent(chapterId)}/complete`, {
      method: 'POST',
      body: { completed },
    });
  },
  mergeProgress(entries) {
    return apiRequest('/api/progress/merge', {
      method: 'POST',
      body: { entries },
    });
  },
  getContinueReading(signal) {
    return apiRequest('/api/reading/continue', { signal });
  },
  getReadingHistory(signal) {
    return apiRequest('/api/reading/history', { signal });
  },
  getReadingPreferences(signal) {
    return apiRequest('/api/reading/preferences', { signal });
  },
  saveReadingPreferences(prefs) {
    return apiRequest('/api/reading/preferences', { method: 'PUT', body: prefs });
  },
  getBookmarks(signal) {
    return apiRequest('/api/bookmarks', { signal });
  },
  saveBookmark(chapterId, data) {
    return apiRequest(`/api/bookmarks/${encodeURIComponent(chapterId)}`, {
      method: 'PUT',
      body: data,
    });
  },
  deleteBookmark(chapterId) {
    return apiRequest(`/api/bookmarks/${encodeURIComponent(chapterId)}`, {
      method: 'DELETE',
    });
  },

  // 16-rank player progression & leaderboard
  getProgression(signal) {
    return apiRequest('/api/progression', { signal });
  },
  saveProgression(data) {
    return apiRequest('/api/progression', { method: 'PUT', body: data });
  },
  getLeaderboard(limit = 10, signal) {
    return apiRequest(`/api/progression/leaderboard?limit=${limit}`, { signal });
  },

  // Chapter comments
  getChapterComments(chapterId, signal) {
    return apiRequest(`/api/chapters/${encodeURIComponent(chapterId)}/comments`, { signal });
  },
  postChapterComment(chapterId, body) {
    return apiRequest(`/api/chapters/${encodeURIComponent(chapterId)}/comments`, {
      method: 'POST',
      body: { body },
    });
  },
  deleteComment(commentId) {
    return apiRequest(`/api/comments/${encodeURIComponent(commentId)}`, {
      method: 'DELETE',
    });
  },

  // Grand Reliquary (Weapons & Artifacts)
  getArtifacts(params = {}, signal) {
    const searchParams = new URLSearchParams();
    for (const [k, v] of Object.entries(params)) {
      if (v !== undefined && v !== null && String(v) !== '') {
        searchParams.set(k, String(v));
      }
    }
    const qs = searchParams.toString();
    return apiRequest(`/api/artifacts${qs ? `?${qs}` : ''}`, { signal });
  },
  getArtifact(idOrSlug, signal) {
    return apiRequest(`/api/artifacts/${encodeURIComponent(idOrSlug)}`, { signal });
  },
  compareArtifacts(ids = [], signal) {
    return apiRequest(`/api/artifacts/compare?ids=${ids.map(encodeURIComponent).join(',')}`, { signal });
  },
};
