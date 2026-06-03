import apiClient from '../../../api/apiClient';

const RESOURCE = '/notifications';

const getSnapShot = async () => {
    return await apiClient(`${RESOURCE}/snapshot`);
}

export default { getSnapShot };