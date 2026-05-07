import apiClient from "../../../services/apiClient";

const RESOURCE = '/allergens';

const getAll = async () => {
    return await apiClient(RESOURCE);
};

export default { getAll };