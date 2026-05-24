import styles from './DishSelectionCard.module.css';
import { FiPlus } from 'react-icons/fi';

const DishSelectionCard = ({ dish, onSelect }) => {
  const lastServed = dish.lastServed || 'Aldrig';

  return (
    <button className={styles.dishCard} onClick={() => onSelect(dish.dishId)}>
      <div className={styles.dishHeader}>
        <span className={styles.dishName}>{dish.dishName}</span>
        <div className={styles.addButton}>
          <FiPlus />
        </div>
      </div>

      <span className={styles.dishDesc}>{dish.dishDescription}</span>

      <div className={styles.dishMeta}>
        <span className={styles.lastServed}>Sidst serveret: {lastServed}</span>
      </div>
    </button>
  );
};

export default DishSelectionCard;
