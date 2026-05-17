export const formatStationName = (stationName) => {
  if (!stationName) return '—';

  const cleanString = stationName.replace(/_/g, ' ');

  return cleanString.charAt(0).toUpperCase() + cleanString.slice(1).toLowerCase();
};