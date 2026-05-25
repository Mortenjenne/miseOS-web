import styles from './PublicMenuPage.module.css';
import { useState, useEffect } from 'react';
import menuService from '../../services/menuService';
import Notification from '../../../../components/ui/Notification/Notification';
import PublicMenuGrid from '../../components/PublicMenuGrid/PublicMenuGrid';
import WeekNavigation from '../../../../components/ui/WeekNavigation/WeekNavigation';
import LanguageSwitcher from '../../../../components/ui/LanguageSwitcher/LanguageSwitcher';
import {
  getWeekDateString,
  getCurrentWeekAndYear,
} from '../../../../utils/dateHelpers';
import LoadingSpinner from '../../../../components/ui/LoadingSpinner/LoadingSpinner';

const PublicMenuPage = () => {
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

    fetchMenuByWeekAndYear(prevWeek, prevYear);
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

    fetchMenuByWeekAndYear(nextWeek, nextYear);
  };

  const fetchMenuByWeekAndYear = async (weekNumber, year) => {
    setIsLoading(true);
    setMenu(null);
    setErrorMessage(null);

    try {
      const data = await menuService.getByWeek({
        week: weekNumber,
        year: year,
      });
      setMenu(data);
    } catch (error) {
      if (error?.statusCode !== 404) {
        setErrorMessage('Kunne ikke hente menuen. Prøv igen senere.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleOnChange = (e) => {
    setLanguage(e.target.value);
  };

  return (
    <div className={styles.menuContainer}>
      <Notification type="error" message={errorMessage} />

      <header className={styles.menuHeader}>
        <h1 className={styles.menuTitle}>Ugens menu</h1>

        <div className={styles.controlBar}>
          <div className={styles.weekInfo}>
            <WeekNavigation
              weekNumber={currentWeek.week}
              handlePreviousWeek={handlePreviousWeek}
              handleNextWeek={handleNextWeek}
            />
            <p className={styles.menuSubtitle}>
              {getWeekDateString(currentWeek.year, currentWeek.week)}
            </p>
          </div>
          
          <LanguageSwitcher
            language={language}
            handleOnChange={handleOnChange}
          />
        </div>
      </header>

      {isLoading ? (
        <LoadingSpinner text="Indlæser menu" inline />
      ) : menu ? (
        <PublicMenuGrid menu={menu} language={language} />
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

export default PublicMenuPage;
