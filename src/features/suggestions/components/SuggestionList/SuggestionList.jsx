import styles from './SuggestionList.module.css';
import Card from '../../../../components/common/Card/Card';
import Badge from '../../../../components/common/Badge/Badge';
import Button from '../../../../components/common/Button/Button';
import { FiChevronRight } from 'react-icons/fi';

const SuggestionList = ({ dishSuggestions, handleSeeMore }) => {
  return (
    <div className={styles.list}>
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
