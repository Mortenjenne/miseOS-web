import { validateField } from '../../../utils/validation/fieldValidators';

export const validateSuggestion = (formData) => {
  const errors = {
    nameDA: validateField('suggestion', 'nameDA', formData.nameDA),
    descriptionDA: validateField('suggestion', 'descriptionDA', formData.descriptionDA),
  };

  const hasErrors = Object.values(errors).some(Boolean);

  return { errors, hasErrors };
};
