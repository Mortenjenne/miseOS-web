export const formatStationName = (stationName) => {
  if (!stationName) return '—';

  const cleanString = stationName.replace(/_/g, ' ');

  return (
    cleanString.charAt(0).toUpperCase() + cleanString.slice(1).toLowerCase()
  );
};

export const formatUserRole = (userRole) => {
  if (!userRole) return '-';

  const roleTranslations = {
    HEAD_CHEF: 'Køkkenchef',
    SOUS_CHEF: 'Souschef',
    LINE_COOK: 'Kok',
    CUSTOMER: 'Kunde',
  };

  return roleTranslations[userRole] || userRole;
};

export const createStationOptions = (stations) => {
  return [
    { value: 'ALL', label: 'Alle stationer' },

    ...stations.map((station) => ({
      value: station.name.toUpperCase(),
      label: formatStationName(station.name),
    })),
  ];
};
