const DAY_MAP = {
  0: 'SUNDAY',
  1: 'MONDAY',
  2: 'TUESDAY',
  3: 'WEDNESDAY',
  4: 'THURSDAY',
  5: 'FRIDAY',
  6: 'SATURDAY',
};

export const getTodaysDishes = (menuSlots) => {
  //const todayBackendDay = DAY_MAP[new Date().getDay()];
    const todayBackendDay = 'MONDAY';
  return menuSlots
    .filter((s) => s.dayOfWeek === todayBackendDay && s.menuDish !== null)
    .map((s) => s.menuDish);
};
