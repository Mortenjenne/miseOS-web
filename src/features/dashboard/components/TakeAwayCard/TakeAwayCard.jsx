import styles from '../shared/DashboardCards.module.css'
import Card from '../../../../components/ui/Card/Card';
import Badge from '../../../../components/ui/Badge/Badge';
import Button from '../../../../components/ui/Button/Button';
import SeeAllLink from '../../../../components/ui/SeeAllLink/SeeAllLink';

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
          <div 
           key={offer.id}
           className={`${styles.listItem} ${styles.clickable}`}>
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

        <div className={styles.footer}>
        <SeeAllLink 
        text='Gå til take-away'
        to={'admin/take-away'} />
      </div>
      </div>
    </Card>
  );
};

export default TakeawayCard;