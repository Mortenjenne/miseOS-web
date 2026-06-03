import { validateField } from '../../../utils/validation/fieldValidators';

export const validateCreateShoppingListItem = (formData) => {
  const errors = {
    ingredientName: validateField(
      'shoppingListItem',
      'ingredientName',
      formData.ingredientName,
    ),
    quantity: validateField('shoppingListItem', 'quantity', formData.quantity),
    unit: formData.unit ? '' : 'Vælg en enhed',
  };
  return { errors, hasErrors: Object.values(errors).some(Boolean) };
};

export const validateEditShoppingListItem = (formData) => {
  const errors = {
    quantity: validateField('shoppingListItem', 'quantity', formData.quantity),
    unit: formData.unit ? '' : 'Vælg en enhed',
  };
  return { errors, hasErrors: Object.values(errors).some(Boolean) };
};
