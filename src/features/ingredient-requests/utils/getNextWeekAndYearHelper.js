import { getCurrentWeekAndYear } from '../../../../utils/dateHelpers';

export const getNextWeekAndYear = () => {
  const { week, year } = getCurrentWeekAndYear();
  return week >= 52 ? { week: 1, year: year + 1 } : { week: week + 1, year };
};