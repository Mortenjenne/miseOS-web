import styles from './DishSelectionCard.module.css';
import Button from '../../../../components/ui/Button/Button';
import AllergenCard from '../AllergenCard/AllergenCard';

const DishSelectionCard = ({ dish, onSelect }) => {
  return (
    <div className={styles.card}>
      <div className={styles.infoArea}>
        <h3 className={styles.titleDA}>{dish.nameDA}</h3>
        <p className={styles.titleEN}>{dish.nameEN}</p>
        
        <p className={styles.description}>{dish.descriptionDA}</p>
        
        {dish.allergens && dish.allergens.length > 0 && (
          <div className={styles.allergenWrapper}>
             <AllergenCard allergens={dish.allergens} language="da" />
          </div>
        )}
      </div>

      <div className={styles.actionArea}>
        <button 
          className={styles.selectButton}
          onClick={() => onSelect(dish)}
        >
          Tilføj til menu
        </button>
      </div>
    </div>
  );
};

export default DishSelectionCard;