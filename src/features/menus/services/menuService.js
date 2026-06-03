import apiClient from '../../../api/apiClient';

const RESOURCE = '/weekly-menus';

const getAll = async (params = {}) => {
  const queryString = getQueryParams(params);

  return await apiClient(`${RESOURCE}${queryString ? `?${queryString}` : ''}`);
};

const getCurrentWeekMenu = async () => {
  return await apiClient(`${RESOURCE}/current`);
};

const getByWeek = async (params = {}) => {
  const queryString = getQueryParams(params);

  return await apiClient(
    `${RESOURCE}/by-week${queryString ? `?${queryString}` : ''}`,
  );
};

const getByWeekAdmin = async (params = {}) => {
  const queryString = getQueryParams(params);

  return await apiClient(
    `${RESOURCE}/by-week/admin${queryString ? `?${queryString}` : ''}`,
  );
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

const remove = async (id) => {
  return await apiClient(`${RESOURCE}/${id}`, {
    method: 'DELETE',
  });
};

const addSlot = async (menuId, data) => {
  return await apiClient(`${RESOURCE}/${menuId}/slots`, {
    method: 'POST',
    body: data,
  });
};

const updateSlot = async (menuId, slotId, dishId) => {
  return await apiClient(`${RESOURCE}/${menuId}/slots/${slotId}`, {
    method: 'PUT',
    body: { dishId },
  });
};

const removeSlot = async (menuId, slotId) => {
  return await apiClient(`${RESOURCE}/${menuId}/slots/${slotId}`, {
    method: 'DELETE',
  });
};

const translateSlot = async (menuId, slotId, lang) => {
  const queryString = getQueryParams({ lang });

  return await apiClient(
    `${RESOURCE}/${menuId}/slots/${slotId}/translate?${queryString}`,
    {
      method: 'POST',
    },
  );
};

const translateAll = async (menuId, lang) => {
  const queryString = getQueryParams({ lang });

  return await apiClient(`${RESOURCE}/${menuId}/translate?${queryString}`, {
    method: 'POST',
  });
};

const publish = async (menuId) => {
  return await apiClient(`${RESOURCE}/${menuId}/publish`, {
    method: 'POST',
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

  if (params.lang) {
    query.append('lang', params.lang);
  }

  if (params.limit) {
    query.append('limit', params.limit);
  }

  return query.toString();
};

export default {
  getAll,
  getCurrentWeekMenu,
  getByWeek,
  getByWeekAdmin,
  getById,
  create,
  remove,
  addSlot,
  updateSlot,
  removeSlot,
  translateSlot,
  translateAll,
  publish,
};
