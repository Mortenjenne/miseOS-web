const BASE_URL = 'https://miseos.corral.dk/api/v1';

const apiClient = async (endpoint, { method = 'GET', body = null } = {}) => {
  const token = localStorage.getItem('token');

  const config = {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    ...(body && { body: JSON.stringify(body) }),
  };

  const response = await fetch(`${BASE_URL}${endpoint}`, config);

  if (response.status === 401 && !endpoint.includes('auth/login')) {
    localStorage.removeItem('token');
    window.location.href = '/login';
    throw new Error('Session udløbet. Log venligst ind igen.');
  }

  if (!response.ok) {
    const error = await response.json();
    throw error;
  }

  if (response.status === 204) return null;

  return response.json();
};

export default apiClient;
