import styles from './AllergenCard.module.css';

const AllergenCard = ( { allergens, language } ) => {

  const nameKey = language === 'da' ? 'nameDA' : 'nameEN';

  return (
    <>
      {allergens && allergens.length > 0 && (
        <div className={styles.card}>
          <h4 className={styles.title}>Allergener:</h4>
          <ul className={styles.list}>
            {allergens.map((allergen) => (
              <li key={allergen.id} className={styles.listItem}>
                <span className={styles.allergenNumber}>
                  {allergen.displayNumber}. 
                </span>
                {' '}
                <span className={styles.allergenName}>
                  {allergen[nameKey]}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
};

export default AllergenCard;