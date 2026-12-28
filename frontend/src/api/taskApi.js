// API helper layer (reads VITE_API_URL from frontend/.env)
const BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const req = async (url, options = {}) => {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
};

export const getTasks = () => req(`${BASE}/tasks`);
export const createTask = (body) => req(`${BASE}/tasks`, { method: 'POST', body: JSON.stringify(body) });
export const updateTask = (id, body) => req(`${BASE}/tasks/${id}`, { method: 'PUT', body: JSON.stringify(body) });
export const toggleTaskStatus = (id, simpleStatus) =>
  req(`${BASE}/tasks/${id}`, { method: 'PATCH', body: JSON.stringify({ simpleStatus }) });
export const deleteTask = (id) => req(`${BASE}/tasks/${id}`, { method: 'DELETE' });
