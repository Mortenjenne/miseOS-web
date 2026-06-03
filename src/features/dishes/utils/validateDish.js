import { validateField } from '../../../utils/validation/fieldValidators';

export const validateDish = (formData, hasTranslations) => {
  const errors = {
    nameDA: validateField('dish', 'nameDA', formData.nameDA),
    descriptionDA: validateField(
      'dish',
      'descriptionDA',
      formData.descriptionDA,
    ),
    nameEN: '',
    descriptionEN: '',
  };

  const isAddingTranslations =
    (formData.nameEN && formData.nameEN.trim() !== '') ||
    (formData.descriptionEN && formData.descriptionEN.trim() !== '');

  const shouldValidateEN = hasTranslations || isAddingTranslations;

  if (shouldValidateEN) {
    errors.nameEN = validateField('dish', 'nameEN', formData.nameEN);
    errors.descriptionEN = validateField(
      'dish',
      'descriptionEN',
      formData.descriptionEN,
    );
  }

  const hasErrors = Object.values(errors).some(Boolean);
  return { errors, hasErrors };
};
