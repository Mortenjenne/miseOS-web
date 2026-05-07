import apiClient from "../../../services/apiClient"

const RESOURCE = '/dish-suggestions';

 const getAll = async () => {
    try {
      return await apiClient('/dish-suggestions');
    } catch (error) {
      handleApiError(error);
      throw error;
    }
  };

const getById = async (id) => {
    return await apiClient(`${RESOURCE}/${id}`);
} 