import { validateField } from '../../../utils/validation/fieldValidators';

export const validateTakeawayOffer = (formData) => {
  const errors = {
    dishId: formData.dishId ? '' : 'Vælg en ret',
    offeredPortions: validateField(
      'takeawayOffer',
      'offeredPortions',
      formData.offeredPortions,
    ),
    price: validateField('takeawayOffer', 'price', formData.price),
  };

  const hasErrors = Object.values(errors).some(Boolean);

  return { errors, hasErrors };
};
