export const REQUEST_TYPE_OPTIONS = [
  { value: 'DISH_SPECIFIC', label: 'Til en specifik ret' },
  { value: 'GENERAL_STOCK', label: 'Til generelt lager' },
];

export const formatRequestType = (type) => {
  switch (type) {
    case 'DISH_SPECIFIC': return 'Specifik ret';
    case 'GENERAL_STOCK': return 'Lager';
    default: return type;
  }
};