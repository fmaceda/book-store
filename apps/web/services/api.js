const BASE_URL = 'http://localhost:3002/api/v1';

function getHeaders() {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {})
  };
}

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: { ...getHeaders(), ...(options.headers || {}) }
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: res.statusText }));
    throw new Error(err.message || 'Request failed');
  }

  const text = await res.text();
  return text ? JSON.parse(text) : null;
}

export const api = {
  auth: {
    login: (data) => request('/auth/login', { method: 'POST', body: JSON.stringify(data) }),
    register: (data) => request('/auth/register', { method: 'POST', body: JSON.stringify(data) }),
    me: () => request('/auth/me'),
  },
  books: {
    getAll: async () => { const r = await request('/books'); return r.data; },
    getById: async (id) => { const r = await request(`/books/${id}`); return r.data; },
    create: async (data) => { const r = await request('/books', { method: 'POST', body: JSON.stringify(data) }); return r.data; },
    update: async (id, data) => { const r = await request(`/books/${id}`, { method: 'PUT', body: JSON.stringify(data) }); return r.data; },
    remove: (id) => request(`/books/${id}`, { method: 'DELETE' }),
  }
};
