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
      label: station.name,
    })),
  ];
};
