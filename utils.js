const getWeekDates = (year, weekNumber) => {
  const firstDayOfYear = new Date(year, 0, 1);
  const monday = new Date(firstDayOfYear);

  monday.setDate(
    firstDayOfYear.getDate() +
      (weekNumber - 1) * 7 -
      ((firstDayOfYear.getDay() + 6) % 7),
  );

  const dayNames = ["Mandag", "Tirsdag", "Onsdag", "Torsdag", "Fredag"];

  const backendDays = ["MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY"];

  return dayNames.map((dayName, index) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + index);

    return {
      dayName,
      date: date.toLocaleDateString("da-DK", {
        day: "numeric",
        month: "long",
      }),
      backendDay: backendDays[index],
    };
  });
};

export default getWeekDates;
