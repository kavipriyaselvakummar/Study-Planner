const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export async function apiFetch(endpoint: string, options: RequestInit = {}) {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  } as Record<string, string>;

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    if (response.status === 401 && typeof window !== 'undefined') {
      localStorage.removeItem('token');
      window.location.href = '/auth/login';
    }
    const error = await response.json().catch(() => ({ detail: 'Something went wrong' }));
    throw new Error(error.detail || 'API Error');
  }

  return response.json();
}

export const api = {
  // Auth
  register: (data: any) => apiFetch('/register', { method: 'POST', body: JSON.stringify(data) }),
  login: async (email: string, password: string) => {
    const formData = new FormData();
    formData.append('username', email); // FastAPI OAuth2 uses 'username'
    formData.append('password', password);

    const res = await fetch(`${API_URL}/login`, {
      method: 'POST',
      body: formData,
    });

    const result = await res.json();
    if (!res.ok) throw new Error(result.detail || 'Login failed');

    if (result.access_token) {
      localStorage.setItem('token', result.access_token);
    }
    return result;
  },

  // Subjects
  getSubjects: () => apiFetch('/subjects'),
  createSubject: (data: any) => apiFetch('/subjects', { method: 'POST', body: JSON.stringify(data) }),
  deleteSubject: (id: number) => apiFetch(`/subjects/${id}`, { method: 'DELETE' }),

  // Topics
  getTopics: () => apiFetch('/topics'),
  createTopic: (data: any) => apiFetch('/topics', { method: 'POST', body: JSON.stringify(data) }),

  // Schedule
  generateSchedule: () => apiFetch('/generate-schedule', { method: 'POST' }),
  getSchedule: () => apiFetch('/schedule'),

  // Progress
  getProgress: () => apiFetch('/progress'),
  updateProgress: (data: any) => apiFetch('/update-progress', { method: 'POST', body: JSON.stringify(data) }),

  // Chatbot
  askDoubt: (data: any) => apiFetch('/ask-doubt', { method: 'POST', body: JSON.stringify(data) }),
  getDoubtHistory: () => apiFetch('/doubt-history'),
};
