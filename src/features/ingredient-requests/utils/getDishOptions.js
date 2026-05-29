export const getDishOptions = (menu, stationId) => {
  if (!stationId) return [];
  return (menu?.menuSlots ?? [])
    .filter((slot) => slot.station.id === stationId && slot.menuDish)
    .map((slot) => ({
      value: slot.menuDish.id,
      label: slot.menuDish.nameDA,
    }));
};