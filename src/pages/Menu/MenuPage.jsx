import { useState, useEffect } from 'react';
import menuService from '../../services/menuService.js';
import Notification from '../../components/common/Notification/Notification.jsx';
import MenuGrid from '../../components/Menu/MenuGrid/MenuGrid.jsx';
import WeekNavigation from '../../components/common/WeekNavigation/WeekNavigation.jsx';
import LanguageSwitcher from '../../components/common/LanguageSwitcher/LanguageSwitcher.jsx';
import {
  getWeekDateString,
  getCurrentWeekAndYear,
} from '../../utils/dateHelpers.js';
import styles from './MenuPage.module.css';

const Menu = () => {
  const [menu, setMenu] = useState(null);
  const [currentWeek, setCurrentWeek] = useState(getCurrentWeekAndYear());
  const [isLoading, setIsLoading] = useState(true);
  const [language, setLanguage] = useState('da');
  const [errorMessage, setErrorMessage] = useState(null);

  useEffect(() => {
    const fetchMenu = async () => {
      setErrorMessage(null);
      try {
        const data = await menuService.getCurrentWeekMenu();

        setMenu(data);
        setCurrentWeek({
          week: data.weekNumber,
          year: data.year,
        });
      } catch (error) {
        console.log(error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMenu();
  }, []);

  const handlePreviousWeek = () => {
    let prevWeek = currentWeek.week - 1;
    let prevYear = currentWeek.year;

    if (prevWeek < 1) {
      prevWeek = 52;
      prevYear -= 1;
    }

    setCurrentWeek({
      week: prevWeek,
      year: prevYear,
    });

    updateMenu(prevWeek, prevYear);
  };

  const handleNextWeek = () => {
    let nextWeek = currentWeek.week + 1;
    let nextYear = currentWeek.year;

    if (nextWeek > 52) {
      nextWeek = 1;
      nextYear += 1;
    }

    setCurrentWeek({
      week: nextWeek,
      year: nextYear,
    });

    updateMenu(nextWeek, nextYear);
  };

  const updateMenu = async (weekNumber, year) => {
    setIsLoading(true);
    setMenu(null);
    setErrorMessage(null);

    try {
      const data = await menuService.getMenuByWeek(weekNumber, year);
      setMenu(data);
    } catch (error) {
      if (error?.statusCode !== 404) {
        setErrorMessage('Kunne ikke hente menuen. Prøv igen senere.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleOnChange = (event) => {
    setLanguage(event.target.value);
  };

  return (
    <div className={styles.menuContainer}>
      <Notification type="error" message={errorMessage} />

      <header className={styles.menuHeader}>
        <h1 className={styles.menuTitle}>Ugens menu</h1>

        <div className={styles.controlBar}>
          <WeekNavigation
            weekNumber={currentWeek.week}
            handlePreviousWeek={handlePreviousWeek}
            handleNextWeek={handleNextWeek}
          />

          <p className={styles.menuSubtitle}>
            {getWeekDateString(currentWeek.year, currentWeek.week)}
          </p>

          <LanguageSwitcher
            language={language}
            handleOnChange={handleOnChange}
          />
        </div>
      </header>

      {isLoading ? (
        <div className={styles.loading}>Indlæser menu...</div>
      ) : menu ? (
        <MenuGrid menu={menu} language={language} />
      ) : (
        <div className={styles.emptyState}>
          <h2>Ingen menu fundet</h2>
          <p>
            Menuen for uge {currentWeek.week} er enten ikke oprettet endnu,
            eller venter på at blive offentliggjort af køkkenet.
          </p>
        </div>
      )}
    </div>
  );
};

export default Menu;
