import {
  validateRequired,
  validateMaxLength,
  validateMinLength,
} from './validators';
import fieldConfig from '../config/fieldConfig'; // HENT DIN CONFIG!

export const validateStation = (formData) => {
  const errors = {
    name: '',
    description: '',
  };

  const nameConf = fieldConfig.name;
  const descConf = fieldConfig.description;

  errors.name = 
    validateRequired(formData.name) || 
    validateMinLength(formData.name, nameConf.min) || 
    validateMaxLength(formData.name, nameConf.max);

  errors.description = 
    validateRequired(formData.description) || 
    validateMinLength(formData.description, descConf.min) || 
    validateMaxLength(formData.description, descConf.max);

  const hasErrors = Object.values(errors).some(Boolean);

  return { errors, hasErrors };
};