import styles from './SuggestionDetail.module.css';
import Badge from '../../../../components/common/Badge/Badge';
import Button from '../../../../components/common/Button/Button';
import AllergenCard from '../../../../components/Menu/AllergenCard/AllergenCard';
import { getWeekDateString } from '../../../../utils/dateHelpers';

const SuggestionDetail = ({ suggestion, handleEdit }) => {
  return (
    <div className={styles.suggestionContainer}>

      <div className={styles.overview}>
        <h1>{suggestion.nameDA}</h1>
        <p>{suggestion.descriptionDA}</p>
        <Badge status={suggestion.dishStatus} />
      </div>

      <div className={styles.allergenSection}>
        <AllergenCard allergens={suggestion.allergens} />
      </div>

      <div className={styles.userSection}>
        <h2>Oprettet af</h2>
        <span className={styles.userDetail}>
          <p>{suggestion.createdBy.firstName}</p>
          <p>{suggestion.createdBy.lastName}</p>
        </span>

        <h2>Vurderet af</h2>
        <span className={styles.userDetail}>
          <p>{suggestion.reviewedBy.firstName}</p>
          <p>{suggestion.reviewedBy.lastName}</p>
        </span>
      </div>

      <div className={styles.dateInfo}>
          <p>Forslag til uge: {suggestion.targetWeek}, {getWeekDateString(suggestion.targetWeek, suggestion.targetYear)}</p>
          <p>Deadline: {suggestion.deadline}</p>
          <p>Overskredet deadline: {suggestion.isPastDeadline}</p>
          <p>Oprettet: {suggestion.createdAt}</p>
          <p>Opdateret: {suggestion.updatedAt}</p>
      </div>

      <Button 
      name='Rediger forslag'
      onClick={handleEdit}
      variant='primary' 
      />

    </div>
  );
};

export default SuggestionDetail;
