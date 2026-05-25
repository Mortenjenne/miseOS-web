import styles from './MenuEditorGrid.module.css';
import { getWeekDates } from '../../../../utils/dateHelpers';
import MenuEditorDayColumn from '../MenuEditorDayColumn/MenuEditorDayColumn';

const MenuEditorGrid = ({
  menu,
  language,
  onOpenAddModal,
  onEdit,
  onRemove,
  onTranslate,
  onGoToDish
}) => {
  const weekDays = getWeekDates(menu.year, menu.weekNumber);
  return (
    <div className={styles.menuGrid}>
      {weekDays.map((day) => {
        const todayDishes = menu.menuSlots.filter(
          (slot) =>
            slot.dayOfWeek.toUpperCase() === day.backendDay.toUpperCase(),
        );

        return (
          <MenuEditorDayColumn
            key={day.backendDay}
            day={day}
            menuSlots={todayDishes}
            language={language}
            onOpenAddModal={onOpenAddModal}
            onEdit={onEdit}
            onRemove={onRemove}
            onTranslate={onTranslate}
            onGoToDish={onGoToDish}
          />
        );
      })}
    </div>
  );
};

export default MenuEditorGrid;
