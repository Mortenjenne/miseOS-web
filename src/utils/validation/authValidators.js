import {
  validateRequired,
  validateEmail,
  validatePassword,
  validatePasswordMatch,
} from './validators';

export const validateRegistration = (formData) => {
  const errors = {
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
  };

  errors.firstName = validateRequired(formData.firstName);

  errors.lastName = validateRequired(formData.lastName);

  errors.email = validateRequired(formData.email) || validateEmail(formData.email);

  errors.password = validateRequired(formData.password) || validatePassword(formData.password);

  errors.confirmPassword = validatePasswordMatch(
    formData.password,
    formData.confirmPassword,
  );

  const hasErrors = Object.values(errors).some(Boolean);

  return {
    errors,
    hasErrors,
  };
};

export const validateChangePassword = (formData) => {
  const errors = {
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  };

  errors.currentPassword =
    validateRequired(formData.currentPassword);

  errors.newPassword =
    validateRequired(formData.newPassword) ||
    validatePassword(formData.newPassword);

  errors.confirmPassword =
    validatePasswordMatch(
      formData.newPassword,
      formData.confirmPassword
    );

  const hasErrors = Object.values(errors).some(Boolean);

  return {
    errors,
    hasErrors,
  };
};
