const errorTranslations = {
  'Deadline passed': 'Deadline er overskredet for den valgte uge.',
  '409': 'Denne uge er ikke længere åben for forslag.',
};

export const mapError = (error) => {
  const message = error?.message || '';

  const match = Object.keys(errorTranslations).find((key) =>
    message.includes(key)
  );

  return match
    ? errorTranslations[match]
    : message || 'Noget gik galt. Prøv igen.';
};