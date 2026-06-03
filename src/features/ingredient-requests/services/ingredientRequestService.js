import apiClient from '../../../api/apiClient';

const RESOURCE = '/ingredient-requests';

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

const remove = async (id) => {
  return await apiClient(`${RESOURCE}/${id}`, {
    method: 'DELETE',
  });
};

const approveRequest = async (id, data = {}) => {
  return await apiClient(`${RESOURCE}/${id}/approve`, {
    method: 'PATCH',
    body: data,
  });
};

const rejectRequest = async (id) => {
  return await apiClient(`${RESOURCE}/${id}/reject`, {
    method: 'PATCH',
  });
};

const getQueryParams = (params) => {
  const query = new URLSearchParams();

  if (params.status) {
    query.append('status', params.status);
  }

  if (params.deliveryDate) {
    query.append('deliveryDate', params.deliveryDate);
  }

  if (params.requestType) {
    query.append('requestType', params.requestType);
  }

  if (params.stationId) {
    query.append('stationId', params.stationId);
  }

  if (params.limit) {
    query.append('limit', params.limit);
  }

  return query.toString();
};

export default {
  getAll,
  getById,
  create,
  remove,
  update,
  approveRequest,
  rejectRequest,
};
