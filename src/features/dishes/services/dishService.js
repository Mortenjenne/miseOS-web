import apiClient from '../../../services/apiClient';

const RESOURCE = '/dishes';

const getAll = async (params) => {
  const queryString = getQueryParams(params);
  return await apiClient(`${RESOURCE}${queryString ? `?${queryString}` : ''}`);
};

const getAvailableForWeek = async (params) => {
  const queryString = getQueryParams(params);
  return await apiClient(
    `${RESOURCE}/available${queryString ? `?${queryString}` : ''}`,
  );
};

const getGrouped = async () => {
  return await apiClient(`${RESOURCE}/grouped`);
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

const update = async (id, body) => {
  return await apiClient(`${RESOURCE}/${id}`, {
    method: 'PUT',
    body: body,
  });
};

const activate = async (id) => {
  return await apiClient(`${RESOURCE}/${id}/activate`, {
    method: 'PATCH',
  });
};

const deActivate = async (id) => {
  return await apiClient(`${RESOURCE}/${id}/deactivate`, {
    method: 'PATCH',
  });
};

const remove = async (id) => {
  return await apiClient(`${RESOURCE}/${id}`, {
    method: 'DELETE',
  });
};

const getQueryParams = (params = {}) => {
  const query = new URLSearchParams();

  if (params.stationId) {
    query.append('stationId', params.stationId);
  }
  if (params.active) {
    query.append('active', params.active);
  }

  if (params.week) {
    query.append('week', params.week);
  }

  if (params.year) {
    query.append('year', params.year);
  }

  return query.toString();
};

export default { getAll, getAvailableForWeek, getById, getGrouped, create, update, remove, activate, deActivate }
