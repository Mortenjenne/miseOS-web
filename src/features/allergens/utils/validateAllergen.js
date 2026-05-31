import { validateField } from '.././../../utils/validation/fieldValidators';

export const validateAllergen = (formData) => {
  const errors = {
    nameDA: validateField('allergen', 'nameDA', formData.nameDA),
    nameEN: validateField('allergen', 'nameEN', formData.nameEN),
    descriptionDA: validateField('allergen', 'descriptionDA', formData.descriptionDA),
    descriptionEN: validateField('allergen','descriptionEN', formData.descriptionEN),
    displayNumber: validateField('allergen','displayNumber', formData.displayNumber),
  };

  const hasErrors = Object.values(errors).some(Boolean);

  return { errors, hasErrors };
};
