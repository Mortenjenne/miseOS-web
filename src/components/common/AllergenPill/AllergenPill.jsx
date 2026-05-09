import styles from './AllergenPill.module.css';

const AllergenPill = ({ allergen, language = 'da' }) => {
  const name = language === 'da' ? allergen.nameDA : allergen.nameEN;

  return (
    <span className={styles.pill}>
      <span className={styles.number}>{allergen.displayNumber}</span>
      <span className={styles.name}>{name}</span>
    </span>
  );
};

export default AllergenPill;