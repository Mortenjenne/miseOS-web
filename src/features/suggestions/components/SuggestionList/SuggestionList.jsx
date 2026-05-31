import styles from './SuggestionList.module.css';
import Badge from '../../../../components/ui/Badge/Badge';
import { FiChevronRight } from 'react-icons/fi';

const SuggestionList = ({ dishSuggestions, handleSeeMore, count }) => {
  return (
    <div className={styles.list}>
      <div className={styles.listHeader}>
        <span className={styles.listTitle}>Dine forslag</span>
        <span className={styles.listCount}>{count} forslag</span>
      </div>
      {dishSuggestions.map((suggestion) => (
        <div
          key={suggestion.id}
          className={styles.listItem}
          onClick={() => handleSeeMore(suggestion.id)}
        >
          <div className={styles.info}>
            <h3 className={styles.dishName}>{suggestion.nameDA}</h3>
            <span className={styles.meta}>
              Uge {suggestion.targetWeek} · {suggestion.targetYear}
            </span>
          </div>
          <div className={styles.right}>
            <Badge status={suggestion.dishStatus} />
            <FiChevronRight className={styles.chevron} />
          </div>
        </div>
      ))}
    </div>
  );
};

export default SuggestionList;
