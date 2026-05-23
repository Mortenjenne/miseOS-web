import styles from './MenuSlotCard.module.css';
import AllergenCard from '../AllergenCard/AllergenCard';
import { FiTrash2 } from "react-icons/fi";
import { FiEdit } from "react-icons/fi";

const MenuEditorSlotCard = ({ menuItem, language, onEdit, onDelete }) => {
 
  const nameKey = language === 'da' ? 'nameDA' : 'nameEN';
  const descriptionKey = language === 'da' ? 'descriptionDA' : 'descriptionEN';

  return (
    <div className={styles.card}>
      <h3 className={styles.stationName}>{menuItem.station.name}</h3>

      <h4 className={styles.dishName}>{menuItem.menuDish[nameKey]}</h4>
      <p className={styles.description}>{menuItem.menuDish[descriptionKey]}</p>

      <div className={styles.allergenWrapper}>
        <AllergenCard allergens={menuItem.menuDish.allergens} language={language} />
      </div>
      <FiEdit onClick={() => onEdit(menuItem.id)} />
      <FiTrash2 onClick={() => onDelete(menuItem.id)} />
    </div>
  );
};

export default MenuEditorSlotCard;
