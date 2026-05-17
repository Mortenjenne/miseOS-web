import styles from '../shared/DashboardCards.module.css';
import Card from '../../../../components/ui/Card/Card';
import Badge from '../../../../components/ui/Badge/Badge';
import Button from '../../../../components/ui/Button/Button';
import SeeAllLink from '../../../../components/ui/SeeAllLink/SeeAllLink';
import { formatStationName } from '../../../../utils/formatters';

const SuggestionsCard = ( {cols, suggestions} ) => {
  return (
    <Card cols={cols}>
      <div className={styles.cardHeader}>
        <h3 className={styles.cardTitle}>Seneste ret-forslag</h3>
        <Button name="Se alle" variant="secondary" />
      </div>

      <div className={styles.listContainer}>
        {suggestions.map((suggestion) => (
          <div key={suggestion.id} className={styles.listItem}>
            <div className={styles.itemInfo}>
              <h4 className={styles.itemName}>{suggestion.nameDA}</h4>
              <p className={styles.itemSubtext}>
                {formatStationName(suggestion?.station.name)} · Foreslået af{' '}
                {suggestion.createdBy.firstName}
              </p>
            </div>
            <Badge status={suggestion.dishStatus} />
          </div>
        ))}
      </div>
      <div className={styles.footer}>
        <SeeAllLink to={'admin/dish-suggestions'} />
      </div>
    </Card>
  );
};

export default SuggestionsCard;
