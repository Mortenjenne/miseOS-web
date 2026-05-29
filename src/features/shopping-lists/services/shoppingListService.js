import apiClient from '../../../api/apiClient';

const RESOURCE = '/shopping-lists';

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

const remove = async (id) => {
  return await apiClient(`${RESOURCE}/${id}`, {
    method: 'DELETE',
  });
};

const finalize = async (id) => {
  return await apiClient(`${RESOURCE}/${id}/finalize`, {
    method: 'POST',
  });
};

const updateDeliveryDate = async (id, data) => {
  return await apiClient(`${RESOURCE}/${id}/delivery-date`, {
    method: 'PATCH',
    body: data,
  });
};

const addItem = async (id, data) => {
  return await apiClient(`${RESOURCE}/${id}/items`, {
    method: 'POST',
    body: data,
  });
};

const updateItem = async (shoppingListId, itemId, data) => {
  return await apiClient(`${RESOURCE}/${shoppingListId}/items/${itemId}`, {
    method: 'PUT',
    body: data,
  });
};

const removeItem = async (shoppingListId, itemId) => {
  return await apiClient(`${RESOURCE}/${shoppingListId}/items/${itemId}`, {
    method: 'DELETE',
  });
};

const orderOne = async (shoppingListId, itemId) => {
  return await apiClient(
    `${RESOURCE}/${shoppingListId}/items/${itemId}/ordered`,
    {
      method: 'PATCH',
    },
  );
};

const orderAll = async (shoppingListId) => {
  return await apiClient(`${RESOURCE}/${shoppingListId}/items/ordered`, {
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
  return query.toString();
};

export default {
  getAll,
  getById,
  create,
  remove,
  finalize,
  updateDeliveryDate,
  addItem,
  updateItem,
  removeItem,
  orderOne,
  orderAll,
};
