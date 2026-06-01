import apiClient from '../../../api/apiClient';

const RESOURCE = '/takeaway/orders';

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

const pay = async (id) => {
  return await apiClient(`${RESOURCE}/${id}/pay`, {
    method: 'PATCH',
  });
};

const cancel = async (id) => {
  return await apiClient(`${RESOURCE}/${id}/cancel`, {
    method: 'PATCH',
  });
};

const getSummary = async (id) => {
  const queryString = getQueryParams(params);
  return await apiClient(`${RESOURCE}${queryString ? `?${queryString}` : ''}`);
};

const getQueryParams = (params) => {
  const query = new URLSearchParams();

  if (params.date) {
    query.append('date', params.date);
  }
  if (params.offerId) {
    query.append('offerId', params.offerId);
  }
  if (params.customerId) {
    query.append('customerId', params.customerId);
  }
  if (params.status) {
    query.append('status', params.status);
  }

  return query.toString();
};

export default {
  getAll,
  getById,
  create,
  pay,
  cancel,
  getSummary,
};
