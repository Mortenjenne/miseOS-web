import apiClient from '../../../services/apiClient';

const RESOURCE = '/dish-suggestions';

const getAll = async (params = {}) => {
  const queryString = getQueryParams(params);
  return await apiClient(
    `/dish-suggestions${queryString ? `?${queryString}` : ''}`,
  );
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
  return await apiClient(
    `${RESOURCE}/${suggestionId}/allergens/${allergenId}`,
    {
      method: 'DELETE',
    },
  );
};

const approveSuggestion = async (id) => {
  return await apiClient(`${RESOURCE}/${id}/approve`, {
    method: 'PATCH',
  });
};

const rejectSuggestion = async (id, feedback) => {
  return await apiClient(`${RESOURCE}/${id}/reject`, {
    method: 'PATCH',
    body: { feedback },
  });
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
  if (params.orderBy) {
    query.append('orderBy', params.orderBy);
  }
  if (params.limit) {
    query.append('limit', params.limit);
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
