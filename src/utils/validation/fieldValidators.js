import fieldConfig from '../config/fieldConfig';
import { validateMinLength, validateMaxLength } from './validators';

const SAFE_TEXT_REGEX = /^[\p{L}0-9\s&,.\-():]*$/u;

export const validateField = (field, value) => {
  const config = fieldConfig[field];

  if (!config) return '';

  const trimmed = value.trim();

  const minError = validateMinLength(trimmed, config.min);

  if (minError) return minError;

  const maxError = validateMaxLength(trimmed, config.max);

  if (maxError) return maxError;

  if (!SAFE_TEXT_REGEX.test(trimmed)) {
    return 'Ugyldige tegn';
  }

  return '';
};
