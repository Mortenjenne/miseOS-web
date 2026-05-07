import styles from './SuggestionList.module.css';
import Card from '../../../../components/common/Card/Card';
import Badge from '../../../../components/common/Badge/Badge';

const SuggestionList = ({ dishSuggestions }) => {
  return (
    <>
      <div className={styles.list}>
        {dishSuggestions.map((suggestion) => (
          <div key={suggestion.id} className={styles.listItem}>
            <div>
              <h3 className={styles.dishName}>{suggestion.nameDA}</h3>
              <span className={styles.dishWeekInfo}>
                Til uge {suggestion.targetWeek}
              </span>
            </div>
            <Badge status={suggestion.dishStatus} />
          </div>
        ))}
      </div>
    </>
  );
};

export default SuggestionList;
