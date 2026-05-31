import apiClient from '../../../api/apiClient';

const RESOURCE = '/notifications';

const getSnapShot = async () => {
    console.log('RAMTE her')
    return await apiClient(`${RESOURCE}/snapshot`);
}

export default { getSnapShot };