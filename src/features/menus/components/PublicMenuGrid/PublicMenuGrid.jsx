import styles from './PublicMenuGrid.module.css';
import { getWeekDates } from '../../../../utils/dateHelpers';
import DayColumn from '../DayColumn/DayColumn';

const PublicMenuGrid = ({ menu, language }) => {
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
          />
        );
      })}
    </div>
  );
};

export default PublicMenuGrid;
