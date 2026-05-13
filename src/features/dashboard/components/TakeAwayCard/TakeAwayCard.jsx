import styles from '../shared/DashboardCards.module.css'
import Card from '../../../../components/common/Card/Card';
import Badge from '../../../../components/common/Badge/Badge';
import Button from '../../../../components/common/Button/Button';

const TakeawayCard = ( {cols} ) => {

  const offers = [
    { id: 1, dish: { nameDA: "Boller i karry" }, availablePortions: 6, offeredPortions: 20, soldOut: false },
    { id: 2, dish: { nameDA: "Stegt flæsk" }, availablePortions: 0, offeredPortions: 35, soldOut: true }
  ];

  return (
    <Card cols={cols}>
      <div className={styles.cardHeader}>
        <h3 className={styles.cardTitle}>Dagens Takeaway</h3>
        <Button name="Gå til salg" variant="secondary" />
      </div>

      <div className={styles.listContainer}>
        {offers.map(offer => (
          <div key={offer.id} className={styles.listItem}>
            <div className={styles.itemInfo}>
              <h4 className={styles.itemName}>{offer.dish.nameDA}</h4>
              <p className={styles.itemSubtext}>
                {offer.availablePortions} ud af {offer.offeredPortions} portioner tilbage
              </p>
            </div>
            
            <Badge 
              status={offer.soldOut ? 'SOLD_OUT' : 'ENABLED'} 
              label={offer.soldOut ? 'Udsolgt' : 'Aktiv'} 
            />
          </div>
        ))}
      </div>
    </Card>
  );
};

export default TakeawayCard;