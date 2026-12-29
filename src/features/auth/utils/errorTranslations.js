export const authErrorTranslations = {
  'A user with this email already exists':
    'Der findes allerede en bruger med denne email.',
  'Password must be at least 12 characters':
    'Adgangskoden skal være mindst 12 tegn.',
  'This password is too common. Choose another one':
    'Adgangskoden er for almindelig. Vælg en anden.',
  'Invalid email or password': 'Email eller adgangskode er forkert.',
  'Missing email or password': 'Du skal udfylde både email og adgangskode.',
};

export const translateAuthError = (error, fallback) => {
  if (error.statusCode === 429) {
    const seconds = Number(error.message?.match(/\d+/)?.[0]);
    const wait = seconds > 90 ? `${Math.ceil(seconds / 60)} minutter` : `${seconds} sekunder`;
    return `For mange forsøg. Prøv igen om ${wait}.`;
  }

  return authErrorTranslations[error.message] || fallback;
};
