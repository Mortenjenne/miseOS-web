import apiClient from '../../../services/apiClient';

const RESOURCE = '/allergens';

const getAll = async () => {
  return await apiClient(RESOURCE);
};

const getById = async (id) => {
  return await apiClient(`${RESOURCE}/${id}`);
};

const create = async (body) => {
  return await apiClient(RESOURCE, {
    method: 'POST',
    body: body,
  });
};

const seedAllergens = async (body) => {
  return await apiClient(RESOURCE, {
    method: 'POST',
  });
};

const update = async (id, body) => {
  return await apiClient(`${RESOURCE}/${id}`, {
    method: 'PUT',
    body: body,
  });
};

const remove = async (id) => {
  return await apiClient(`${RESOURCE}/${id}`, {
    method: 'DELETE',
  });
};

export default { getAll, getById, create, seedAllergens, update, remove };
