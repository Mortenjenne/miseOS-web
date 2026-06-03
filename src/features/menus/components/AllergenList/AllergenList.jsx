import styles from './AllergenList.module.css';
import AllergenIcon from '../../../../components/ui/AllergenIcon/AllergenIcon';

const AllergenList = ({ allergens, language = 'da', variant = 'compact' }) => {
  if (!allergens || allergens.length === 0) return null;
  const nameKey = language === 'da' ? 'nameDA' : 'nameEN';

  return (
    <div className={styles.wrapper}>
      {variant === 'compact' ? (
        <div className={styles.grid}>
          {allergens.map((a) => (
            <div key={a.id} className={styles.gridItem}>
              <AllergenIcon displayNumber={a.displayNumber} size="xs" />
              <span className={styles.number}>#{a.displayNumber}</span>
            </div>
          ))}
        </div>
      ) : (
        <>
          <p className={styles.label}>Allergener</p>
          <ul className={styles.list}>
            {allergens.map((a) => (
              <li key={a.id} className={styles.listItem}>
                <AllergenIcon displayNumber={a.displayNumber} size="xs" />
                <span>{a[nameKey]}</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
};

export default AllergenList;
