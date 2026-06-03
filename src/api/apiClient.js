const BASE_URL = 'https://miseos-api.corral.dk/api/v1';

const apiClient = async (
  endpoint,
  { method = 'GET', body = null, token: overrideToken = null } = {},
) => {
  const token = overrideToken ?? localStorage.getItem('token');

  const config = {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    ...(body && { body: JSON.stringify(body) }),
  };

  const response = await fetch(`${BASE_URL}${endpoint}`, config);

   if (response.status === 401 && !endpoint.includes('/auth/')) {
    window.dispatchEvent(
      new CustomEvent('auth:unauthorized', {
        detail: { message: 'Din session er udløbet. Log ind igen.' },
      }),
    );

    const error = new Error('UNAUTHORIZED');
    error.statusCode = 401;
    throw error;
  }

  if (response.status === 403 && !endpoint.includes('/auth/')) {
    window.dispatchEvent(
      new CustomEvent('auth:forbidden', {
        detail: { message: 'Du har ikke adgang til denne handling.' },
      }),
    );

    const error = new Error('FORBIDDEN');
    error.statusCode = 403;
    throw error;
  }

  if (!response.ok) {
    const error = await response.json();
    throw error;
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
};

export default apiClient;
