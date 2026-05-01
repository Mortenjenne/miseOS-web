export const getWeekDates = (year, weekNumber) => {
  const dayNames = ['Mandag', 'Tirsdag', 'Onsdag', 'Torsdag', 'Fredag'];
  const backendDays = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY'];
  const monday = getMondayOfWeek(year, weekNumber);

  return dayNames.map((dayName, index) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + index);

    return {
      dayName,
      date: date.toLocaleDateString('da-DK', {
        day: 'numeric',
        month: 'long',
      }),
      backendDay: backendDays[index],
    };
  });
};

export const getWeekDateString = (year, weekNumber) => {
  const monday = getMondayOfWeek(year, weekNumber);
  const friday = new Date(monday);
  friday.setDate(monday.getDate() + 4);

  const options = { day: 'numeric', month: 'long' };
  const startStr = monday.toLocaleDateString('da-DK', options);
  const endStr = friday.toLocaleDateString('da-DK', options);

  return `${startStr}, ${year} - ${endStr}, ${year}`;
};

const getMondayOfWeek = (year, weekNumber) => {
  const firstDayOfYear = new Date(year, 0, 1);
  const monday = new Date(firstDayOfYear);

  monday.setDate(
    firstDayOfYear.getDate() +
      (weekNumber - 1) * 7 -
      ((firstDayOfYear.getDay() + 6) % 7),
  );

  return monday;
};

