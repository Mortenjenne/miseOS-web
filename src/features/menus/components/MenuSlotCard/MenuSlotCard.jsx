import styles from './MenuSlotCard.module.css';
import AllergenList from '../../components/AllergenList/AllergenList';

const MenuSlotCard = ({ menuItem, language }) => {
  const dish = menuItem.menuDish;
  if (!dish) return null;

  const name = language === 'da' ? dish.nameDA : (dish.nameEN || dish.nameDA);
  const description = language === 'da' ? dish.descriptionDA : (dish.descriptionEN || dish.descriptionDA);

  return (
    <div className={styles.card}>
      <div className={styles.top}>
        <span className={styles.stationName}>{menuItem.station.name}</span>
        <h4 className={styles.dishName}>{name}</h4>
        {description && <p className={styles.description}>{description}</p>}
      </div>
      <AllergenList allergens={dish.allergens} language={language} variant="full" />
    </div>
  );
};

export default MenuSlotCard;