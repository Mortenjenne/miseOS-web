import apiClient from '../../../services/apiClient';

const login = async (credentials) => {
  return await apiClient('/auth/login', {
    method: 'POST',
    body: credentials,
  });
};

const register = async (user) => {
  return await apiClient('/auth/register', {
    method: 'POST',
    body: user,
  });
};

export default { login, register };
