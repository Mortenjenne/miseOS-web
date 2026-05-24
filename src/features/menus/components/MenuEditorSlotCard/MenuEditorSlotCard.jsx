import styles from './MenuEditorSlotCard.module.css';
import AllergenCard from '../AllergenCard/AllergenCard';
import { FiTrash2 } from "react-icons/fi";
import { FiEdit } from "react-icons/fi";

const MenuEditorSlotCard = ({ menuSlot, language, onEdit, onDelete }) => {
 
  const nameKey = language === 'da' ? 'nameDA' : 'nameEN';
  const descriptionKey = language === 'da' ? 'descriptionDA' : 'descriptionEN';

  return (
    <div className={styles.card}>
      <h3 className={styles.stationName}>{menuSlot.station.name}</h3>

      <h4 className={styles.dishName}>{menuSlot.menuDish[nameKey]}</h4>
      <p className={styles.description}>{menuSlot.menuDish[descriptionKey]}</p>

      <div className={styles.allergenWrapper}>
        <AllergenCard allergens={menuSlot.menuDish.allergens} language={language} />
      </div>
      <FiEdit onClick={() => onEdit(menuSlot.id)} />
      <FiTrash2 onClick={() => onDelete(menuSlot.id)} />
    </div>
  );
};

export default MenuEditorSlotCard;
