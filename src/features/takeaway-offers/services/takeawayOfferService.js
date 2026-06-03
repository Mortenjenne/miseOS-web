import apiClient from '../../../api/apiClient';

const RESOURCE = '/takeaway/offers';

const getAll = async (params = {}) => {
  const queryString = getQueryParams(params);
  return await apiClient(`${RESOURCE}${queryString ? `?${queryString}` : ''}`);
};

const getById = async (id) => {
  return await apiClient(`${RESOURCE}/${id}`);
};

const create = async (data) => {
  return await apiClient(RESOURCE, {
    method: 'POST',
    body: data,
  });
};

const update = async (id, data) => {
  return await apiClient(`${RESOURCE}/${id}`, {
    method: 'PUT',
    body: data,
  });
};

const enable = async (id) => {
  return await apiClient(`${RESOURCE}/${id}/enable`, {
    method: 'PATCH',
  });
};

const disable = async (id) => {
  return await apiClient(`${RESOURCE}/${id}/disable`, {
    method: 'PATCH',
  });
};

const remove = async (id) => {
  return await apiClient(`${RESOURCE}/${id}`, {
    method: 'DELETE',
  });
};

const getQueryParams = (params) => {
  const query = new URLSearchParams();

  if (params.date) {
    query.append('date', params.date);
  }
  if (params.enabled) {
    query.append('enabled', params.enabled);
  }
  if (params.soldOut) {
    query.append('soldOut', params.soldOut);
  }
  if (params.dishId) {
    query.append('dishId', params.dishId);
  }

  return query.toString();
};

export default {
  getAll,
  getById,
  create,
  update,
  enable,
  disable,
  remove,
};
