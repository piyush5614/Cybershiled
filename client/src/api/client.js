const TOKEN_KEY = 'cybershield_sme_token';
const API_BASE =
  import.meta.env.VITE_API_URL ||
  (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
    ? '/api'
    : 'https://cybershiled-5krm.onrender.com/api');

export function getStoredToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setStoredToken(token) {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
  }
}

async function request(path, options = {}) {
  const token = getStoredToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || 'Request failed. Please check your input.');
  }
  return data;
}

export const api = {
  // Auth
  register: (payload) =>
    request('/auth/register', { method: 'POST', body: JSON.stringify(payload) }),
  login: (payload) =>
    request('/auth/login', { method: 'POST', body: JSON.stringify(payload) }),
  demoLogin: () => request('/auth/demo', { method: 'POST' }),
  me: () => request('/auth/me'),
  logout: () => request('/auth/logout', { method: 'POST' }),

  // Workspace
  getWorkspace: () => request('/workspace'),
  submitQuickCheckup: (payload) =>
    request('/workspace/quick-checkup', { method: 'POST', body: JSON.stringify(payload) }),
  updateOnboarding: (payload) =>
    request('/workspace/onboarding', { method: 'PUT', body: JSON.stringify(payload) }),
  addAsset: (payload) =>
    request('/workspace/assets', { method: 'POST', body: JSON.stringify(payload) }),
  deleteAsset: (id) =>
    request(`/workspace/assets/${id}`, { method: 'DELETE' }),
  addThreat: (payload) =>
    request('/workspace/threats', { method: 'POST', body: JSON.stringify(payload) }),
  updateThreat: (id, payload) =>
    request(`/workspace/threats/${id}`, { method: 'PATCH', body: JSON.stringify(payload) }),
  deleteThreat: (id) =>
    request(`/workspace/threats/${id}`, { method: 'DELETE' }),
  addShadowApp: (payload) =>
    request('/workspace/shadow-ai', { method: 'POST', body: JSON.stringify(payload) }),
  deleteShadowApp: (id) =>
    request(`/workspace/shadow-ai/${id}`, { method: 'DELETE' }),
  toggleFix: (id) =>
    request(`/workspace/fixes/${id}/toggle`, { method: 'POST' }),
  updateFixCost: (id, costInr) =>
    request(`/workspace/fixes/${id}`, { method: 'PATCH', body: JSON.stringify({ costInr }) }),
  toggleRoadmap: (id) =>
    request(`/workspace/roadmap/${id}/toggle`, { method: 'POST' }),
  toggleIncidentStep: (id) =>
    request(`/workspace/incident/${id}/toggle`, { method: 'POST' }),
  saveReassessment: (notes) =>
    request('/workspace/reassessment', { method: 'POST', body: JSON.stringify({ notes }) }),
  resetDemo: () =>
    request('/workspace/reset-demo', { method: 'POST' }),
};
