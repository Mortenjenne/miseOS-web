import { validateField } from '../../../utils/validation/fieldValidators';

export const validateIngredientRequest = (formData) => {
  const name = formData.name;
  const quantity = formData.quantity;

  const errors = {
    name: validateField('ingredientRequest', 'name', name),
    quantity: validateField('ingredientRequest', 'quantity', quantity),
    unit: formData.unit ? '' : 'Vælg en enhed',
    requestType: formData.requestType ? '' : 'Vælg anmodningstype',
    deliveryDate: formData.deliveryDate ? '' : 'Vælg en leveringsdato',
  };

  if (formData.requestType === 'DISH_SPECIFIC') {
    errors.dishId = formData.dishId ? '' : 'Vælg den ret ingrediensen tilhører';
  }

  return { errors, hasErrors: Object.values(errors).some(Boolean) };
};