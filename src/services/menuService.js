import apiClient from './apiClient'

const menuUrl = '/weekly-menus';

const getCurrentWeekMenu = async () => {
    const data = await apiClient(`${menuUrl}/current`);
    return data;
}

const getMenuByWeek = async (week, year) => {
    const data = await apiClient(`${menuUrl}/by-week?week=${week}&year=${year}`);
    return data;
}

export default {getCurrentWeekMenu, getMenuByWeek}