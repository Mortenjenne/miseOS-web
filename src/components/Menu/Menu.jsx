import { useState, useEffect } from 'react';
import getWeekDates from './../../../utils.js';
import menuService from '../../services/menuService';
import Notification from '../common/Notification/Notification';
import styles from './Menu.module.css';

const Menu = () => {
  const [menu, setMenu] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const data = await menuService.getMenuByWeek('15', '2026');
        setMenu(data);
      } catch (error) {
        setErrorMessage(error.message || 'Kunne ikke hente menuen');
      }
    };

    fetchMenu();
  }, []);

  if (!menu) {
    return <div>Indlæser menu...</div>;
  }

  const weekDays = getWeekDates(menu.year, menu.weekNumber);

  return (
    <div className={styles.menuContainer}>
      <Notification type="error" message={errorMessage} />
      <h1>Ugens menu</h1>
      <div className={styles.menuInfo}>
        <p>
          Menu for uge {menu.weekNumber}, {menu.year}
        </p>
      </div>
      <div className={styles.menuGrid}></div>
      {weekDays.map((day) => {
        const todayDishes = menu.menuSlots.filter(
          (slot) => slot.dayOfWeek === day.backendDay,
        );

        return <DayColumn day={day} />;
      })}
    </div>
  );
};

const DayColumn = ({ day }) => {
  return (
    <div key={day.backendDay} className={styles.dayCard}>
      <h2>{day.dayName}</h2>
      <p>{day.date}</p>
    </div>
  );
};

export default Menu;
