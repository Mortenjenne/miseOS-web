import apiClient from '../../../services/apiClient';

const RESOURCE = '/dish-suggestions';

const getAll = (params = {}) => {
  const queryString = getQueryParams();
  return apiClient(`/dish-suggestions${queryString ? `?${queryString}` : ''}`);
};

const getById = async (id) => {
  return await apiClient(`${RESOURCE}/${id}`);
};

const getCurrentWeekSuggestions = async () => {
  return await apiClient(`${RESOURCE}/current-week`);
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

const removeAllergen = async (suggestionId, allergenId) => {
  return await apiClient(`${RESOURCE}/${suggestionId}/allergens/${allergenId}`);
};

const approveSuggestion = async (id) => {
  return await apiClient(`${RESOURCE}/${id}/approve`);
};

const rejectSuggestion = async (id) => {
  return await apiClient(`${RESOURCE}/${id}/reject`);
};

const getQueryParams = (params) => {
  const query = new URLSearchParams();

  if (params.status) {
    query.append('status', params.status);
  }
  if (params.week) {
    query.append('week', params.week);
  }
  if (params.year) {
    query.append('year', params.year);
  }
  if (params.stationId) {
    query.append('stationId', params.stationId);
  }

  return query.toString();
};

export default {
  getAll,
  getById,
  getCurrentWeekSuggestions,
  create,
  update,
  remove,
  removeAllergen,
  approveSuggestion,
  rejectSuggestion,
};
