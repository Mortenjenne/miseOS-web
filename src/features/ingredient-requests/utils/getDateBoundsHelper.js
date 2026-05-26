export const getDateBounds = () => {
  const today = new Date();
  const max = new Date();
  today.setDate(today.getDate() + 1)
  max.setDate(today.getDate() + 30);
  return {
    min: today.toISOString().split('T')[0],
    max: max.toISOString().split('T')[0],
  };
};