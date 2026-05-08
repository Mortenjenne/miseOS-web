import styles from './SuggestionList.module.css';
import Card from '../../../../components/common/Card/Card';
import Badge from '../../../../components/common/Badge/Badge';
import Button from '../../../../components/common/Button/Button';

const SuggestionList = ({ dishSuggestions }) => {

  const handleSeeMore = (id) => {
    
  } 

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
            <Button name='Se mere' onClick={handleSeeMore(suggestion.id)} variant='highlight' />
            <Badge status={suggestion.dishStatus} />
          </div>
        ))}
      </div>
    </>
  );
};

export default SuggestionList;
