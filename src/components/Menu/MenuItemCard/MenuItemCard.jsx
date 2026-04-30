import styles from './MenuItemCard.module.css';
import AllergenCard from '../AllergenCard/AllergenCard';

const MenuItemCard = ({ menuItem }) => {
  return (
    <div className={styles.card}>
      <h3 className={styles.stationName}>{menuItem.station.name}</h3>

      <h4 className={styles.dishName}>{menuItem.menuDish.nameDA}</h4>
      <p className={styles.description}>{menuItem.menuDish.descriptionDA}</p>

      <div className={styles.allergenWrapper}>
        <AllergenCard allergens={menuItem.menuDish.allergens} />
      </div>
    </div>
  );
};

export default MenuItemCard;
