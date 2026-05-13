import apiClient from "../../../services/apiClient";

const RESOURCE = '/notifications';

const getSnapShot = async () => {
    return await apiClient(`${RESOURCE}/snapshot`);
}

export default { getSnapShot };