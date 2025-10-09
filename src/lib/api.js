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
  register: (payload) => request('/auth/register', { method: 'POST', body: JSON.stringify(payload) }), 
  login: async (payload) => {
    const data = await request('/auth/login', { method: 'POST', body: JSON.stringify(payload) }); 
    localStorage.setItem('token', data.token);
    return data;
  },
  logout: () => localStorage.removeItem('token'),

  getUsers: () => request('/users'), 

  
  getContacts: () => request('/contacts'), 
  createContact: (payload) => request('/contacts', { method: 'POST', body: JSON.stringify(payload) }), 
  updateContact: (id, patch) => request(`/contacts/${id}`, { method: 'PATCH', body: JSON.stringify(patch) }), 
  deleteContact: (id) => request(`/contacts/${id}`, { method: 'DELETE' }), 
};
