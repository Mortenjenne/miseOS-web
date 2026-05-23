import styles from './MenuEditorGrid.module.css';
import { getWeekDates } from '../../../../utils/dateHelpers';
import DayColumn from '../DayColumn/DayColumn';

const MenuEditorGrid = ({ menu, language, onOpenAddModal }) => {
  const weekDays = getWeekDates(menu.year, menu.weekNumber);
  return (
    <div className={styles.menuGrid}>
      {weekDays.map((day) => {
        const todayDishes = menu.menuSlots.filter(
          (slot) =>
            slot.dayOfWeek.toUpperCase() === day.backendDay.toUpperCase(),
        );

        return (
          <DayColumn
            key={day.backendDay}
            day={day}
            menuItems={todayDishes}
            language={language}
            onOpenAddModal={onOpenAddModal}
          />
        );
      })}
    </div>
  );
};

export default MenuEditorGrid;
