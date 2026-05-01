import styles from './MenuGrid.module.css';
import { getWeekDates } from '../../../../utils';
import DayColumn from '../DayColumn/DayColumn';

const MenuGrid = ({ menu }) => {
  const weekDays = getWeekDates(menu.year, menu.weekNumber);
  return (
    <div className={styles.menuGrid}>
      {weekDays.map((day) => {
        const todayDishes = menu.menuSlots.filter(
          (slot) =>
            slot.dayOfWeek.toUpperCase() === day.backendDay.toUpperCase(),
        );

        return (
          <DayColumn key={day.backendDay} day={day} menuItems={todayDishes} />
        );
      })}
    </div>
  );
};

export default MenuGrid;
