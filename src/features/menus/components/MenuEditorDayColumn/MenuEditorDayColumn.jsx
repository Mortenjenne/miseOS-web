import styles from './MenuEditorDayColumn.module.css';
import MenuSlotCard from '../MenuSlotCard/MenuSlotCard';
import Button from '../../../../components/ui/Button/Button';

const MenuEditorDayColumn = ({ day, menuItems, language, onOpenAddModal }) => {
  return (
    <div key={day.backendDay} className={styles.dayCard}>
      <h2>{day.dayName}</h2>
      <p className={styles.dateText}>{day.date}</p>

      <Button
        icon={<FiPlusCircle />}
        name="Opret menu"
        variant='primary'
        onClick={() => onOpenAddModal}
      />

      {menuItems.map((menuItem) => (
        <MenuSlotCard
          key={menuItem.menuSlotId}
          menuItem={menuItem}
          language={language}
        />
      ))}
    </div>
  );
};

export default MenuEditorDayColumn;
