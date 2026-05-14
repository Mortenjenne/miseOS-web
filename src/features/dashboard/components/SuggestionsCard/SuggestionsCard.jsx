import styles from '../shared/DashboardCards.module.css';
import Card from '../../../../components/ui/Card/Card';
import Badge from '../../../../components/ui/Badge/Badge';
import Button from '../../../../components/ui/Button/Button';
import SeeAllLink from '../../../../components/ui/SeeAllLink/SeeAllLink';

const SuggestionsCard = ( {cols} ) => {
  const suggestions = [
    {
      id: 1,
      nameDA: 'Røget Laks',
      dishStatus: 'PENDING',
      createdBy: { firstName: 'Claire' },
      station: { name: 'Cold Kitchen' },
    },
    {
      id: 2,
      nameDA: 'Grillet Kylling',
      dishStatus: 'APPROVED',
      createdBy: { firstName: 'Gino' },
      station: { name: 'Hot Kitchen' },
    },
  ];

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
                {suggestion.station.name} · Foreslået af{' '}
                {suggestion.createdBy.firstName}
              </p>
            </div>
            <Badge status={suggestion.dishStatus} />
          </div>
        ))}
      </div>
      <div className={styles.footer}>
        <SeeAllLink to={'/dish-suggestions'} />
      </div>
    </Card>
  );
};

export default SuggestionsCard;
