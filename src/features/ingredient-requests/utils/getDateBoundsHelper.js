export const getDateBounds = () => {
  const minDate = new Date();
  const maxDate = new Date();
  
  minDate.setDate(minDate.getDate() + 1);
  maxDate.setDate(maxDate.getDate() + 30);
  
  return {
    min: minDate.toISOString().split('T')[0],
    max: maxDate.toISOString().split('T')[0],
  };
};