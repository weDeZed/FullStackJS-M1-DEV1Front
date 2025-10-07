const API_URL = import.meta.env.VITE_API_URL;

function authHeaders() {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function request(path, opts = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...authHeaders(),
      ...(opts.headers || {}),
    },
    ...opts,
  });
  const isJson = res.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await res.json() : null;
  if (!res.ok) {
    const message = data?.message || data?.error || `HTTP ${res.status}`;
    throw new Error(message);
  }
  return data;
}

export const api = {
  // AUTH
  register: (payload) => request('/auth/register', { method: 'POST', body: JSON.stringify(payload) }), // mail+mdp requis :contentReference[oaicite:7]{index=7}
  login: async (payload) => {
    const data = await request('/auth/login', { method: 'POST', body: JSON.stringify(payload) }); // { token } :contentReference[oaicite:8]{index=8}
    localStorage.setItem('token', data.token);
    return data;
  },
  logout: () => localStorage.removeItem('token'),

  // USERS (protégé)
  getUsers: () => request('/users'), // retourne users sans password :contentReference[oaicite:9]{index=9} :contentReference[oaicite:10]{index=10}

  // CONTACTS (protégé)
  getContacts: () => request('/contacts'), // filtrés par req.user.userId :contentReference[oaicite:11]{index=11}
  createContact: (payload) => request('/contacts', { method: 'POST', body: JSON.stringify(payload) }), // { firstName,lastName,phone } :contentReference[oaicite:12]{index=12}
  updateContact: (id, patch) => request(`/contacts/${id}`, { method: 'PATCH', body: JSON.stringify(patch) }), // :contentReference[oaicite:13]{index=13}
  deleteContact: (id) => request(`/contacts/${id}`, { method: 'DELETE' }), // :contentReference[oaicite:14]{index=14}
};
