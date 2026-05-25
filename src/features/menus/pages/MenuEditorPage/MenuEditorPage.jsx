import styles from './MenuEditorPage.module.css';
import { useState, useEffect } from 'react';
import { getWeekDateString, getCurrentWeekAndYear,} from '../../../../utils/dateHelpers';
import { useNavigate, useParams } from 'react-router';
import { useNotification } from '../../../../context/NotificationContext';
import {FiGlobe, FiSend, FiAlertTriangle, FiCheckCircle, FiPlusCircle } from 'react-icons/fi';
import menuService from '../../services/menuService';
import dishService from '../../../dishes/services/dishService';
import WeekNavigation from '../../../../components/ui/WeekNavigation/WeekNavigation';
import LanguageSwitcher from '../../../../components/ui/LanguageSwitcher/LanguageSwitcher';
import Button from '../../../../components/ui/Button/Button';
import LoadingSpinner from '../../../../components/ui/LoadingSpinner/LoadingSpinner';
import MenuEditorGrid from '../../components/MenuEditorGrid/MenuEditorGrid';
import DishSelectorModal from '../../components/DishSelectorModal/DishSelectorModal';
import ConfirmDialog from '../../../../components/ui/ConfirmDialog/ConfirmDialog';

const MenuEditorPage = () => {
  const { id } = useParams();
  const { notify } = useNotification();
  const navigate = useNavigate();
  const [menu, setMenu] = useState(null);
  const [dishes, setDishes] = useState(null);
  const [modalConfig, setModalConfig] = useState(null);
  const [confirmRemove, setConfirmRemove] = useState(null);
  const [confirmPublish, setConfirmPublish] = useState(null);
  const [currentWeek, setCurrentWeek] = useState(getCurrentWeekAndYear());
  const [isLoading, setIsLoading] = useState(true);
  const [isTranslating, setIsTranslating] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  const [language, setLanguage] = useState('da');

  const isPublished = menu?.menuStatus === 'PUBLISHED';
  const untranslatedSlots = menu?.menuSlots?.filter((s) => s.menuDish && !s.menuDish.hasTranslation) ?? [];
  const hasUntranslated = untranslatedSlots.length > 0;
  const menuIsEmpty = !menu?.menuSlots?.some((s) => s.menuDish);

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
        notify('error', error.message || 'Noget gik galt ved hentning af menu');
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
      const data = await menuService.getByWeekAdmin({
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

  const handleOpenAddDishModal = (backendDay, station) => {
    setModalConfig({ day: backendDay, station: station, slotId: null });
  };

  const handleCloseDishModal = () => {
    setModalConfig(null);
  };

  const handleDishSelected = async (dish) => {
    try {
      let updated;
      if (modalConfig.slotId) {
        updated = await menuService.updateSlot(
          menu.menuId,
          modalConfig.slotId,
          dish.dishId,
        );
      } else {
        updated = await menuService.addSlot(menu.menuId, {
          dayOfWeek: modalConfig.day,
          stationId: modalConfig.station.id,
          dishId: dish.dishId,
        });
      }
      notify('success', `${dish.dishName} tilføjet til menuen`);
      setMenu(updated);
    } catch (error) {
      notify('error', error.message || 'Kunne ikke tilføje ret til menuen');
    } finally {
      setModalConfig(null);
    }
  };

  const handleConfirmRemove = (slotId) => {
    setConfirmRemove({ slotId });
  };

  const handleRemoveSlot = async () => {
    try {
      const updated = await menuService.removeSlot(
        menu.menuId,
        confirmRemove.slotId,
      );
      setMenu(updated);
      notify('success', 'Ret fjernet fra menu');
    } catch (error) {
      notify('error', error.message || 'Kunne ikke slette menu slot');
    } finally {
      setConfirmRemove(null);
    }
  };

  const handleEditSlot = (slotId) => {
    const slot = menu.menuSlots.find((s) => s.menuSlotId === slotId);
    if (!slot) return;
    setModalConfig({ day: slot.dayOfWeek, station: slot.station, slotId });
  };

  const handleTranslateAll = async () => {
    setIsTranslating(true);
    try {
      const updated = await menuService.translateAll(menu.menuId, 'EN');
      setMenu(updated);
      notify('success', 'Alle retter er oversat til engelsk');
    } catch (error) {
      notify('error', error.message || 'Oversættelse fejlede');
    } finally {
      setIsTranslating(false);
    }
  };

  const handleTranslateSlot = async (slotId) => {
    try {
      const updated = await menuService.translateSlot(
        menu.menuId,
        slotId,
        'EN',
      );
      setMenu(updated);
      notify('success', 'Ret oversat til engelsk');
    } catch (error) {
      notify('error', error.message || 'Oversættelse af ret fejlede');
    }
  };

  const handlePublish = async () => {
    setIsPublishing(true);
    setConfirmPublish(false);
    try {
      const updated = await menuService.publish(menu.menuId);
      setMenu(updated);
      notify('success', 'Menuen er nu offentliggjort');
    } catch (error) {
      notify('error', error.message || 'Kunne ikke udgive menuen');
    } finally {
      setIsPublishing(false);
    }
  };

  const handleCreateMenu = async () => {
    try {
      const created = await menuService.create({
        week: currentWeek.week,
        year: currentWeek.year,
      });
      setMenu(created);
      notify('success', `Menu for uge ${currentWeek.week} oprettet`);
    } catch (error) {
      notify('error', error.message || 'Kunne ikke oprette menu');
    }
  };

  const handleGoToDish = (dishId) => {
   navigate(`/admin/dishes/${dishId}`);
  };

  return (
    <div className={styles.menuContainer}>
      <header className={styles.menuHeader}>
        <div className={styles.titleRow}>
          <h1 className={styles.menuTitle}>Menuplan</h1>
          {menu && (
            <span
              className={`${styles.statusChip} ${
                menu.menuStatus === 'PUBLISHED'
                  ? styles.statusPublished
                  : styles.statusDraft
              }`}
            >
              {menu.menuStatus === 'PUBLISHED' ? 'Udgivet' : 'Kladde'}
            </span>
          )}
        </div>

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

        {menu && (
          <div className={styles.actionBar}>
            {isPublished ? (
              <span className={styles.publishedInfo}>
                <FiCheckCircle size={14} />
                Udgivet og synlig for gæster
              </span>
            ) : (
              <>
                {hasUntranslated && (
                  <span className={styles.warningText}>
                    <FiAlertTriangle size={14} />
                    {untranslatedSlots.length}{' '}
                    {untranslatedSlots.length === 1
                      ? 'ret mangler'
                      : 'retter mangler'}{' '}
                    oversættelse
                  </span>
                )}
                <div className={styles.actionBtns}>
                  <Button
                    name={isTranslating ? 'Oversætter...' : 'Oversæt alle'}
                    icon={<FiGlobe size={15} />}
                    onClick={handleTranslateAll}
                    variant="secondary"
                    disabled={isTranslating || menuIsEmpty}
                  />

                  <Button
                    name={isPublishing ? 'Udgiver...' : 'Udgiv menu'}
                    onClick={() => setConfirmPublish(true)}
                    disabled={isPublishing || menuIsEmpty || hasUntranslated}
                    icon={<FiSend size={15} />}
                    variant="primary"
                    title={
                      menuIsEmpty
                        ? 'Tilføj retter til menuen inden udgivelse'
                        : hasUntranslated
                          ? 'Oversæt alle retter til engelsk inden udgivelse'
                          : undefined
                    }
                  />
                </div>
              </>
            )}
          </div>
        )}
      </header>

      {isLoading ? (
        <LoadingSpinner text="Indlæser menu" inline />
      ) : menu ? (
        <MenuEditorGrid
          menu={menu}
          language={language}
          onOpenAddModal={handleOpenAddDishModal}
          onEdit={handleEditSlot}
          onRemove={handleConfirmRemove}
          onTranslate={handleTranslateSlot}
          onGoToDish={handleGoToDish}
        />
      ) : (
        <div className={styles.emptyState}>
          <h2>Ingen menu for uge {currentWeek.week}</h2>
          <p>Der er ikke oprettet en menu for denne uge endnu.</p>
          <Button
            name={`Opret menu for uge ${currentWeek.week}`}
            icon={<FiPlusCircle size={15} />}
            onClick={handleCreateMenu}
            variant="primary"
          />
        </div>
      )}

      {confirmRemove && (
        <ConfirmDialog
          title="Fjern ret fra menu"
          message="Er du sikker på at du vil fjerne denne ret? Slottet slettes fra menuen."
          onConfirm={handleRemoveSlot}
          onCancel={() => setConfirmRemove(null)}
        />
      )}

      {confirmPublish && (
        <ConfirmDialog
          title="Udgiv menu"
          message={`Menuen for uge ${currentWeek.week} vil blive offentliggjort og synlig for gæster. Dette kan ikke fortrydes.`}
          onConfirm={handlePublish}
          onCancel={() => setConfirmPublish(false)}
        />
      )}

      {modalConfig && (
        <DishSelectorModal
          station={modalConfig.station}
          availableDishes={dishes}
          onClose={handleCloseDishModal}
          onDishSelected={handleDishSelected}
        />
      )}
    </div>
  );
};

export default MenuEditorPage;
