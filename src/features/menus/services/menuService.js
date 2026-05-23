import apiClient from '../../../api/apiClient';

const RESOURCE = '/weekly-menus';

const getCurrentWeekMenu = async () => {
  const data = await apiClient(`${RESOURCE}/current`);
  return data;
};

const getMenuByWeek = async (week, year) => {
  const data = await apiClient(`${RESOURCE}/by-week?week=${week}&year=${year}`);
  return data;
};

export default { getCurrentWeekMenu, getMenuByWeek };
