const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

async function fetchAPI(endpoint, options = {}) {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  const headers = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  };

  const res = await fetch(`${API_URL}${endpoint}`, { ...options, headers });
  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || 'API request failed');
  }
  return data;
}

export const api = {
  // Auth
  login: (email, password) => fetchAPI('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  register: (name, email, password) => fetchAPI('/auth/register', { method: 'POST', body: JSON.stringify({ name, email, password }) }),
  getMe: () => fetchAPI('/auth/me'),

  // Courses
  getCourses: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return fetchAPI(`/courses?${query}`);
  },
  getCourse: (id) => fetchAPI(`/courses/${id}`),

  // Enrollments
  enroll: (courseId) => fetchAPI('/enrollments', { method: 'POST', body: JSON.stringify({ courseId }) }),
  getMyEnrollments: () => fetchAPI('/enrollments/my'),
  updateProgress: (id, progress, completedModule) =>
    fetchAPI(`/enrollments/${id}/progress`, { method: 'PUT', body: JSON.stringify({ progress, completedModule }) }),

  // Roadmap
  generateRoadmap: (data) => fetchAPI('/roadmap/generate', { method: 'POST', body: JSON.stringify(data) }),
};
