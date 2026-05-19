import apiClient from '../../../services/apiClient';

const RESSOURCE = '/stations';

const getAll = async () => {
  return await apiClient(RESSOURCE);
};

const getAllWithStats = async () => {
  return await apiClient(`${RESSOURCE}/stats`);
};

const getUsersByStation = async (id) => {
  return await apiClient(`${RESSOURCE}/${id}/users`);
}

const getById = async (id) => {
  return await apiClient(`${RESSOURCE}/${id}`);
};

const getByName = async (name) => {
  return await apiClient(`${RESSOURCE}/${name}`);
};

const create = async (body) => {
  return await apiClient(RESSOURCE, {
    method: 'POST',
    body: body,
  });
};

const update = async (id, body) => {
  return await apiClient(`${RESSOURCE}/id`, {
    method: 'PUT',
    body: body,
  });
};

const remove = async (id) => {
  return await apiClient(`${RESSOURCE}/${id}`, {
    method: 'DELETE',
  });
};

export default { getAll, getAllWithStats, getUsersByStation, getById, getByName, create, update, remove };
