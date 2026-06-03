import { validateField } from '../../../utils/validation/fieldValidators';

export const validateStation = (formData) => {
  const errors = {
    name: validateField('station', 'name', formData.name),
    description: validateField('station', 'description', formData.description),
  };

  const hasErrors = Object.values(errors).some(Boolean);

  return { errors, hasErrors };
};
