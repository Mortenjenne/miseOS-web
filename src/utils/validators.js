import fieldConfig from './config/fieldconfig';

export const validateRegistration = (formData) => {
  const errors = {
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
  };

  if (formData.firstName.trim().length < 2) {
    errors.firstName = 'Fornavn skal være mindst 2 tegn.';
  }

  if (formData.lastName.trim().length < 2) {
    errors.lastName = 'Efternavn skal være mindst 2 tegn.';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
    errors.email = 'Indtast en gyldig email adresse.';
  }

  if (formData.password.length < 8) {
    errors.password = 'Adgangskoden skal være mindst 8 tegn.';
  } else if (!/[A-Z]/.test(formData.password)) {
    errors.password = 'Adgangskoden skal indeholde mindst ét stort bogstav.';
  }

  if (formData.password !== formData.confirmPassword) {
    errors.confirmPassword = 'Password skal være ens.';
  }

  const hasErrors = Object.values(errors).some(Boolean);

  return { errors, hasErrors };
};

export const validateField = (field, value) => {
  const SAFE_TEXT_REGEX = /^[\p{L}0-9\s&,.\-():]*$/u;

  const config = fieldConfig[field];
  if (!config) return '';

  const trimmed = value.trim();

  if (trimmed.length < config.min) {
    return `Minimum ${config.min} tegn`;
  }

  if (trimmed.length > config.max) {
    return `Max ${config.max} tegn`;
  }

  if (!SAFE_TEXT_REGEX.test(trimmed)) {
    return 'Ugyldige tegn';
  }

  return '';
};
