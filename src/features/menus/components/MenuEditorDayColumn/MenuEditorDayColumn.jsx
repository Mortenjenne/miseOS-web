import styles from './MenuEditorDayColumn.module.css';
import MenuEditorSlotCard from '../MenuEditorSlotCard/MenuEditorSlotCard';
import Button from '../../../../components/ui/Button/Button';
import { FiPlus } from 'react-icons/fi';
import { useOutletContext } from 'react-router';

const MenuEditorDayColumn = ({
  day,
  menuSlots,
  language,
  onOpenAddModal,
  onEdit,
  onRemove,
  onTranslate,
  onGoToDish
}) => {
  const { stations } = useOutletContext();

  return (
    <div key={day.backendDay} className={styles.dayCard}>
      <h2 className={styles.dayName}>{day.dayName}</h2>
      <p className={styles.dateText}>{day.date}</p>

      <div className={styles.addStationList}>
        {stations?.map((station) => (
          <button
            key={station.id}
            className={styles.addStationBtn}
            onClick={() => onOpenAddModal(day.backendDay, station)}
          >
            <FiPlus className={styles.plusIcon} />
            {station.name}
          </button>
        ))}
      </div>

      {menuSlots?.map((menuSlot) => (
        <MenuEditorSlotCard
          key={menuSlot.menuSlotId}
          menuSlot={menuSlot}
          language={language}
          onEdit={onEdit}
          onRemove={onRemove}
          onTranslate={onTranslate}
          onGoToDish={onGoToDish}
        />
      ))}
    </div>
  );
};

export default MenuEditorDayColumn;
