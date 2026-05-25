import styles from './MenuEditorSlotCard.module.css';
import AllergenIcon from '../../../../components/ui/AllergenIcon/AllergenIcon';
import { FiEdit2, FiTrash2, FiPlus, FiGlobe, FiExternalLink } from 'react-icons/fi';

const MenuEditorSlotCard = ({
  menuSlot,
  language,
  onEdit,
  onRemove,
  onTranslate,
  onGoToDish
}) => {
  const dish = menuSlot.menuDish;
  const name = language === 'da' ? dish?.nameDA : dish?.nameEN || dish?.nameDA;
  const description =  language === 'da' ? dish?.descriptionDA  : dish?.descriptionEN || dish?.descriptionDA;
  const needsTranslation = dish && !dish.hasTranslation;
  const isEmpty = !dish;

  return (
    <div className={`${styles.card} ${isEmpty ? styles.emptyCard : ''}`}>
      <div className={styles.top}>
        <div className={styles.stationRow}>
          <span className={styles.stationName}>{menuSlot.station.name}</span>
          {needsTranslation && (
            <span className={styles.fallbackBadge}>Ikke oversat</span>
          )}
        </div>

        {isEmpty ? (
          <p className={styles.emptyText}>Ingen ret valgt — opdater slottet</p>
        ) : (
          <>
            <h4 className={styles.dishName}>{name}</h4>
            {description && <p className={styles.description}>{description}</p>}
          </>
        )}
      </div>

      {dish?.allergens?.length > 0 && (
        <div className={styles.allergens}>
          {dish.allergens.map((a) => (
            <div key={a.id} className={styles.allergenItem}>
              <AllergenIcon displayNumber={a.displayNumber} size="xs" />
              <span className={styles.allergenNumber}>#{a.displayNumber}</span>
            </div>
          ))}
        </div>
      )}

      <div className={styles.actions}>
        {dish && (
          <button
            className={styles.actionBtn}
            onClick={() => onGoToDish(dish.id)}
            title="Gå til ret"
          >
            <FiExternalLink />
          </button>
        )}

        {needsTranslation && (
          <button
            className={styles.actionBtn}
            onClick={() => onTranslate(menuSlot.menuSlotId)}
            title="Oversæt til engelsk"
          >
            <FiGlobe />
          </button>
        )}
        <button
          className={styles.actionBtn}
          onClick={() => onEdit(menuSlot.menuSlotId)}
          title={isEmpty ? 'Tilføj ret' : 'Skift ret'}
        >
          {isEmpty ? <FiPlus /> : <FiEdit2 />}
        </button>
        <button
          className={`${styles.actionBtn} ${styles.deleteBtn}`}
          onClick={() => onRemove(menuSlot.menuSlotId)}
          title="Fjern slot"
        >
          <FiTrash2 />
        </button>
      </div>
    </div>
  );
};

export default MenuEditorSlotCard;
