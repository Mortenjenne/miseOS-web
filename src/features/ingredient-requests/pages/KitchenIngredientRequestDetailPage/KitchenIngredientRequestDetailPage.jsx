import styles from './KitchenIngredientRequestDetailPage.module.css';
import { useParams, useNavigate, useOutletContext } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useNotification } from '../../../../context/NotificationContext';
import ingredientRequestService from '../../services/ingredientRequestService';
import KitchenIngredientRequestDetail from '../../components/KitchenIngredientRequestDetail/KitchenIngredientRequestDetail';
import IngredientRequestEditForm from '../../components/IngredientRequestEditForm/IngredientRequestEditForm';
import Card from '../../../../components/ui/Card/Card';
import PageHeader from '../../../../components/layout/PageHeader/PageHeader';
import LoadingSpinner from '../../../../components/ui/LoadingSpinner/LoadingSpinner';
import { getCurrentWeekAndYear } from '../../../../utils/dateHelpers';

const KitchenIngredientRequestDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { notify } = useNotification();
  const [request, setRequest] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [hasError, setHasError] = useState(false);
  const { menu } = useOutletContext();
  const [nextWeekMenu, setNextWeekMenu] = useState(null);
  const [nextWeekLoading, setNextWeekLoading] = useState(false);
  const [selectedWeek, setSelectedWeek] = useState('THIS');

  useEffect(() => {
    const fetchRequest = async () => {
      setIsLoading(true);
      try {
        const data = await ingredientRequestService.getById(id);
        setRequest(data);
      } catch (error) {
        notify('error', error.message || 'Kunne ikke hente anmodningen.');
        setHasError(true);
      } finally {
        setIsLoading(false);
      }
    };
    fetchRequest();
  }, [id]);

  const handleDelete = async () => {
    try {
      await ingredientRequestService.remove(id);
      navigate('/kitchen/requests', {
        state: { successMessage: 'Anmodningen blev annulleret.' },
      });
    } catch (error) {
      notify('error', error.message || 'Kunne ikke annullere anmodningen.');
    }
  };

  const handleUpdate = async (formData) => {
    try {
      const updated = await ingredientRequestService.update(request.id, formData);
      setRequest(updated);
      notify('success', 'Forspøgsel blev opdateret!');
    } catch (error) {
      notify('error', error.message || 'Noget gik galt ved opdatering af forspørgsel',);
    } finally {
      setIsEditing(false);
    }
    
  };

    const handleWeekChange = async (week) => {
      setSelectedWeek(week);
      if (week === 'NEXT' && !nextWeekMenu) {
        setNextWeekLoading(true);
        try {
          const data = await menuService.getByWeek(getNextWeekAndYear());
          setNextWeekMenu(data);
        } catch (error) {
          if (error.statusCode === 404) {
            notify('error', 'Ingen retter tilgængelig for næste uge');
          }
          setNextWeekMenu(null);
        } finally {
          setNextWeekLoading(false);
        }
      }
    };

  console.log(request)

  const activeMenu = selectedWeek === 'THIS' ? menu : nextWeekMenu;

  const stationSlots = (activeMenu?.menuSlots ?? []).filter(
    (slot) => slot.station.id === request?.station.id,
  );

  const dishOptions = stationSlots
    .filter((slot) => slot.menuDish)
    .map((slot) => ({
      value: slot.menuDish.id,
      label: slot.menuDish.nameDA,
    }));

  return (
    <div className={styles.pageContainer}>
      <PageHeader
        title="Vareanmodning"
        subtitle="Detaljer og status for din anmodning"
      />

      <div className={styles.contentWrapper}>
        {isLoading ? (
          <LoadingSpinner text="Henter anmodning..." inline />
        ) : hasError || !request ? (
          <p className={styles.errorText}>Anmodningen kunne ikke hentes.</p>
        ) : (
          <Card variant="flat">
            {isEditing ? (
              <IngredientRequestEditForm
                request={request}
                dishOptions={dishOptions}
                menuDishesLoading={nextWeekLoading}
                selectedWeek={selectedWeek}
                onWeekChange={handleWeekChange}
                onSubmit={handleUpdate}
                onCancel={() => setIsEditing(false)}
              />
            ) : (
              <KitchenIngredientRequestDetail
                request={request}
                handleDelete={handleDelete}
                handleToggleEdit={() => setIsEditing(true)}
              />
            )}
          </Card>
        )}
      </div>
    </div>
  );
};

export default KitchenIngredientRequestDetailPage;
