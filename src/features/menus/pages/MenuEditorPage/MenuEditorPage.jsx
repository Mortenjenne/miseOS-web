import styles from './MenuEditorPage.module.css';
import { useState, useEffect } from 'react';
import menuService from '../../services/menuService';
import dishService from '../../../dishes/services/dishService';
import WeekNavigation from '../../../../components/ui/WeekNavigation/WeekNavigation';
import LanguageSwitcher from '../../../../components/ui/LanguageSwitcher/LanguageSwitcher';
import {
  getWeekDateString,
  getCurrentWeekAndYear,
} from '../../../../utils/dateHelpers';
import { useParams } from 'react-router';
import { useNotification } from '../../../../context/NotificationContext';
import LoadingSpinner from '../../../../components/ui/LoadingSpinner/LoadingSpinner';
import MenuEditorGrid from '../../components/MenuEditorGrid/MenuEditorGrid';
import DishSelectorModal from '../../components/DishSelectorModal/DishSelectorModal';

const MenuEditorPage = () => {
  const { id } = useParams();
  const { notify } = useNotification();
  const [menu, setMenu] = useState(null);
  const [dishes, setDishes] = useState(null);
  const [modalConfig, setModalConfig] = useState(null);
  const [currentWeek, setCurrentWeek] = useState(getCurrentWeekAndYear());
  const [isLoading, setIsLoading] = useState(true);
  const [language, setLanguage] = useState('da');

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const menu = await menuService.getById(id);
        setMenu(menu);
        setCurrentWeek({
          week: menu.weekNumber,
          year: menu.year,
        });
      } catch (error) {
        notify(
          'error',
          error.messsage || 'Noget gik galt ved hentning af menu',
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchMenu();
  }, [id]);

  useEffect(() => {
    if (!menu) return;

    const fetchDishes = async () => {
      try {
        const availableData = await dishService.getAvailableForWeek({
          week: currentWeek.week,
          year: currentWeek.year,
        });
        setDishes(availableData);
      } catch (error) {
        notify(
          'error',
          error.message || 'Noget gik galt ved hentning af retter',
        );
      }
    };

    fetchDishes();
  }, [menu?.menuId]);

  console.log(dishes);
  console.log(menu);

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
    try {
      const data = await menuService.getByWeek({
        week: weekNumber,
        year: year,
      });
      setMenu(data);
    } catch (error) {
      if (error?.statusCode !== 404) {
        notify('error', error.message, 'Kunne ikke hente menuen');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleEditSlot = () => {
    return null;
  };

  const handleRemoveSlot = () => {
    return null;
  };

  const handleOpenAddDishModal = (backendDay, station) => {
    setModalConfig({ day: backendDay, station: station });
  };

  const handleCloseDishModal = () => {
    setModalConfig(null);
  };

  const handleDishSelected = async (dishId) => {
    try {
      const updated = await menuService.addSlot(menu.menuId, {
        dayOfWeek: modalConfig.day,
        stationId: modalConfig.station.id,
        dishId: dishId,
      });
      setMenu(updated);
      setModalDay(null);
    } catch (error) {
      notify('error', error.message || 'Kunne ikke tilføje oprette menu slot');
    }
  };

  return (
    <div className={styles.menuContainer}>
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
            handleOnChange={(e) => setLanguage(e.target.value)}
          />
        </div>
      </header>

      {isLoading ? (
        <LoadingSpinner text="Indlæser menu" inline />
      ) : menu ? (
        <MenuEditorGrid
          menu={menu}
          language={language}
          onOpenAddModal={handleOpenAddDishModal}
          onEdit={handleEditSlot}
          onRemove={handleRemoveSlot}
        />
      ) : (
        <div className={styles.emptyState}>
          <h2>Ingen menu fundet</h2>
          <p>
            Menuen for uge {currentWeek.week} er enten ikke oprettet endnu,
            eller venter på at blive offentliggjort af køkkenet.
          </p>
        </div>
      )}

      {modalConfig && (
        <DishSelectorModal
          station={modalConfig.station}
          dishes={dishes}
          onClose={handleCloseDishModal}
          onDishSelected={handleDishSelected}
        />
      )}
    </div>
  );
};

export default MenuEditorPage;
