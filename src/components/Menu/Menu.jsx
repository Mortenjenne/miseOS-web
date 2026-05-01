import { useState, useEffect } from 'react';
import menuService from '../../services/menuService';
import Notification from '../common/Notification/Notification';
import MenuGrid from './MenuGrid/MenuGrid.jsx';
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

  return (
    <div className={styles.menuContainer}>
      <Notification type="error" message={errorMessage} />

      <header className={styles.menuHeader}>
        <h1 className={styles.menuTitle}>Ugens menu</h1>
        <p className={styles.menuSubtitle}>
          Menu for uge {menu.weekNumber}, {menu.year}
        </p>
      </header>

      <MenuGrid menu={menu} />
    </div>
  );
};

export default Menu;
