import { useState, useEffect } from 'react';
import menuService from '../../services/menuService';
import Notification from '../common/Notification/Notification';
import MenuGrid from './MenuGrid/MenuGrid.jsx';
import WeekNavigation from '../common/WeekNavigation/WeekNavigation.jsx'
import LanguageSwitcher from '../common/LanguageSwitcher/LanguageSwitcher.jsx';
import { getWeekDateString } from '../../../utils.js'
import styles from './Menu.module.css';

const Menu = () => {
  const [menu, setMenu] = useState(null);
  const [language, setLanguage] = useState('da');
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

  const handlePreviousWeek = () => {
    let prevWeek = menu.weekNumber - 1;
    let prevYear = menu.year;

    if (prevWeek < 1) {
      prevWeek = 52;
      prevYear -= 1; 
    }
    
    updateMenu(prevWeek, prevYear);
  };

  const handleNextWeek = () => {
    let nextWeek = menu.weekNumber + 1;
    let nextYear = menu.year;

    if (nextWeek > 52) {
      nextWeek = 1;
      nextYear += 1; 
    }
    
    updateMenu(nextWeek, nextYear);
  };

  const updateMenu = async (weekNumber, year) => {
    try {
        const data = await menuService.getMenuByWeek(weekNumber, year);
        setMenu(data);
      } catch (error) {
        setErrorMessage(error.message || 'Kunne ikke hente menuen');
      }
  }

  const handleOnChange = (event) => {
    console.log(event.target.value);
    setLanguage(event.target.value);
  }

  if (!menu) {
    return <div>Indlæser menu...</div>;
  }

  return (
    <div className={styles.menuContainer}>

      <Notification 
      type="error" 
      message={errorMessage} 
      />

      <header className={styles.menuHeader}>
        <h1 className={styles.menuTitle}>Ugens menu</h1>

        <WeekNavigation 
        weekNumber={menu.weekNumber} 
        handlePreviousWeek={handlePreviousWeek} 
        handleNextWeek={handleNextWeek} 
        />
        <div className={styles.menuHeaderBottom}>

        <p className={styles.menuSubtitle}>
          {getWeekDateString(menu.year, menu.weekNumber)}
        </p>

        <LanguageSwitcher 
        language={language}
        handleOnChange={handleOnChange}  
        />
        </div>
      </header>

      <MenuGrid menu={menu} language={language} />
    </div>
  );
};

export default Menu;
