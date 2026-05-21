import apiClient from '../../../services/apiClient';

const RESOURCE_URL = '/stations';

const getAll = async () => {
  return await apiClient(RESOURCE_URL);
};

const getAllWithStats = async () => {
  return await apiClient(`${RESOURCE_URL}/stats`);
};

const getUsersByStation = async (id) => {
  return await apiClient(`${RESOURCE_URL}/${id}/users`);
};

const getById = async (id) => {
  return await apiClient(`${RESOURCE_URL}/${id}`);
};

const getByName = async (name) => {
  return await apiClient(`${RESOURCE_URL}/${name}`);
};

const create = async (body) => {
  return await apiClient(RESOURCE_URL, {
    method: 'POST',
    body: body,
  });
};

const update = async (id, body) => {
  return await apiClient(`${RESOURCE_URL}/${id}`, {
    method: 'PUT',
    body: body,
  });
};

const remove = async (id) => {
  return await apiClient(`${RESOURCE_URL}/${id}`, {
    method: 'DELETE',
  });
};

export default {
  getAll,
  getAllWithStats,
  getUsersByStation,
  getById,
  getByName,
  create,
  update,
  remove,
};
