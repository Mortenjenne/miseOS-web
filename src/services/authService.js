import apiClient from './apiClient';

const login = async (credentials) => {

  const data = await apiClient('/auth/login', {
    method: 'POST',
    body: credentials,
  });

  return data;
};

const register = async (user) => {
  const data = await apiClient('/auth/register', {
    method: 'POST',
    body: user,
  });

  return data;
} 

export default { login, register };









