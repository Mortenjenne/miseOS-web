export const mapAllergenFieldError = (error) => {
  const status = error?.statusCode ?? error?.status;
  const msg = (error?.message || '').toLowerCase();

  if (status === 409) {
    if (msg.includes('display number')) {
      return {
        field: 'displayNumber',
        message: 'Display nummer er allerede i brug',
      };
    }
    if (msg.includes('danish name')) {
      return { field: 'nameDA', message: 'Det danske navn findes allerede' };
    }
    if (msg.includes('english name')) {
      return { field: 'nameEN', message: 'Det engelske navn findes allerede' };
    }
  }

  if (status === 400) {
    if (msg.includes('name da'))
      return { field: 'nameDA', message: 'Navn (Dansk) er ugyldigt' };
    if (msg.includes('name en'))
      return { field: 'nameEN', message: 'Navn (Engelsk) er ugyldigt' };
    if (msg.includes('description da'))
      return {
        field: 'descriptionDA',
        message: 'Beskrivelse (Dansk) er ugyldig',
      };
    if (msg.includes('description en'))
      return {
        field: 'descriptionEN',
        message: 'Beskrivelse (Engelsk) er ugyldig',
      };
    if (msg.includes('display number'))
      return { field: 'displayNumber', message: 'Display nummer er ugyldigt' };
  }

  return null;
};
