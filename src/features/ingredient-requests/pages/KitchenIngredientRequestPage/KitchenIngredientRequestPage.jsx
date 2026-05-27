import styles from './KitchenIngredientRequestPage.module.css';
import { useState, useEffect } from 'react';
import { useNotification } from '../../../../context/NotificationContext';
import { useNavigate, useLocation, useOutletContext } from 'react-router';
import Card from '../../../../components/ui/Card/Card';
import PageHeader from '../../../../components/layout/PageHeader/PageHeader';
import SearchFilterBar from '../../../../components/forms/SearchFilterBar/SearchFilterBar';
import LoadingSpinner from '../../../../components/ui/LoadingSpinner/LoadingSpinner';
import IngredientRequestCreateForm from '../../components/IngredientRequestCreateForm/IngredientRequestCreateForm';
import IngredientRequestList from '../../components/IngredientRequestList/IngredientRequestList';
import ingredientRequestService from '../../services/ingredientRequestService';
import menuService from '../../../menus/services/menuService';
import { STATUS_OPTIONS } from '../../utils/statusOptions';
import { useAuth } from '../../../../context/AuthContext';
import { getNextWeekAndYear } from '../../utils/getNextWeekAndYearHelper';
import { getDishOptions } from '../../utils/getDishOptions';

  const KitchenIngredientRequestPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const { notify } = useNotification();
  const [requests, setRequests] = useState([]);
  const { menu } = useOutletContext();
  const [nextWeekMenu, setNextWeekMenu] = useState(null);
  const [nextWeekLoading, setNextWeekLoading] = useState(false);
  const [selectedWeek, setSelectedWeek] = useState('THIS');
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState({ status: 'ALL', search: '' });
  const hasStation = !!user?.station;

  useEffect(() => {
    if (location.state?.successMessage) {
      notify('success', location.state.successMessage);
      window.history.replaceState({}, '');
    }
    const fetchRequests = async () => {
      try {
        const data = await ingredientRequestService.getAll();
        setRequests(data);
      } catch (error) {
        notify('error', error.message || 'Kunne ikke hente forspørgsler.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchRequests();
  }, []);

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

  const handleCreateRequest = async (formData) => {
    try {
      const data = await ingredientRequestService.create(formData);
      setRequests((prev) => [data, ...prev]);
    } catch (error) {
      throw error
    }
  };

  const handleSeeMore = (id) => {
    navigate(`/kitchen/requests/${id}`);
  };

  const handleFilterChange = (key, value) => {
    setFilter((prev) => ({ ...prev, [key]: value }));
  };

  const activeMenu = selectedWeek === 'THIS' ? menu : nextWeekMenu;
  const dishOptions = getDishOptions(activeMenu, user?.station?.id);

  const filteredRequests = requests
    .filter((r) => filter.status === 'ALL' || r.status === filter.status)
    .filter((r) => r.name.toLowerCase().includes(filter.search.toLowerCase()))
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  return (
    <div className={styles.pageContainer}>
      <PageHeader
        title="Vareanmodninger"
        subtitle="Opret og følg status på dine indsendte anmodninger"
      />

      <div className={styles.contentWrapper}>
        <Card variant="flat">
          <div className={styles.cardHeader}>
            <h2>Ny anmodning</h2>
          </div>
          {hasStation ? (
            <IngredientRequestCreateForm
              dishOptions={dishOptions}
              menuDishesLoading={nextWeekLoading}
              selectedWeek={selectedWeek}
              onWeekChange={handleWeekChange}
              onSubmit={handleCreateRequest}
            />
          ) : (
            <p className={styles.noStation}>
              Din bruger er ikke tilknyttet en station. Kontakt din køkkenchef.
            </p>
          )}
        </Card>

        <Card variant="flat">
          <div className={styles.cardHeader}>
            <h2>Dine anmodninger</h2>
          </div>
          <SearchFilterBar
            filter={filter}
            onChange={handleFilterChange}
            options={STATUS_OPTIONS}
            valueKey="status"
            searchKey="search"
            placeholder="Søg på ingrediensnavn"
          />
          {isLoading ? (
            <LoadingSpinner text="Henter anmodninger..." inline />
          ) : (
            <IngredientRequestList
              requests={filteredRequests}
              onSeeMore={handleSeeMore}
            />
          )}
        </Card>
      </div>
    </div>
  );
};

export default KitchenIngredientRequestPage;
