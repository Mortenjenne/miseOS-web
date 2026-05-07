import apiClient from "../../../services/apiClient"

const RESOURCE = '/dish-suggestions';

const getAll = async () => {
    return await apiClient(RESOURCE);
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
        body: data
    });
};

const update = async (data) => {
    return await apiClient(RESOURCE, {
        method: 'PATCH',
        body: data
    });
};

const remove = async (id) => {
    return await apiClient(RESOURCE, {
        method: 'DELETE'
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

export default { 
    getAll,
    getById, 
    getCurrentWeekSuggestions,
    create,
    update,
    remove,
    removeAllergen,
    approveSuggestion,
    rejectSuggestion
 };

