import fieldConfig from './config/fieldconfig';

export const validateRegistration = (formData) => {
  const errors = {
    email: false,
    firstName: false,
    lastName: false,
    password: false,
  };

  let message = null;

  if (formData.firstName.trim().length < 2) {
    errors.firstName = true;
    message = 'Fornavn skal være mindst 2 tegn.';
  } else if (formData.lastName.trim().length < 2) {
    errors.lastName = true;
    message = 'Efternavn skal være mindst 2 tegn.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
    errors.email = true;
    message = 'Indtast en gyldig email adresse.';
  } else if (formData.password.length < 8) {
    errors.password = true;
    message = 'Adgangskoden skal være mindst 8 tegn.';
  } else if (!/[A-Z]/.test(formData.password)) {
    errors.password = true;
    message = 'Adgangskoden skal indeholde mindst ét stort bogstav.';
  } else if (formData.password !== formData.confirmPassword) {
    errors.password = true;
    message = 'Passwords skal være ens.';
  }

  const hasErrors = Object.values(errors).some(Boolean);

  return { errors, message, hasErrors };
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
