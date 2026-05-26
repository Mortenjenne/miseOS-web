import styles from './IngredientRequestPage.module.css';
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
import { STATUS_OPTIONS } from '../../utils/statusOptions';
import { useAuth } from '../../../../context/AuthContext';

const IngredientRequestPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const location = useLocation();
  const { notify } = useNotification();
  const [ingredientRequests, setingredientRequests] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [filter, setFilter] = useState({ status: 'ALL', search: '',});
  const hasStation = !!user?.station;

  useEffect(() => {
    if (location.state?.successMessage) {
      notify('success', location.state.successMessage);
      window.history.replaceState({}, '');
    }
    const fetchIngredientRequests = async () => {
      setIsLoading(true);
      try {
        const data = await ingredientRequestService.getAll();
        setingredientRequests(data);
      } catch (error) {
        notify('error', error.message || 'Kunne ikke hente forslag.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchIngredientRequests();
  }, []);

  const handleIngredientRequests = async (formData) => {
    const data = await dishSuggestionService.create(formData);
    setIngredientRequests((prev) => [...prev, data]);
  };

  const handleSeeMore = (id) => {
    navigate(`/kitchen/ingredient-requests/${id}`);
  };

  const handleFilterChange = (key, value) => {
    setFilter((prev) => ({ ...prev, [key]: value }));
  };

  const filteredSuggestions = suggestions
    .filter((s) => filter.status === 'ALL' || s.dishStatus === filter.status)
    .filter(
      (s) =>
        s.nameDA.toLowerCase().includes(filter.search.toLowerCase()) ||
        s.targetWeek.toString().includes(filter.search),
    )
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  return (
    <div className={styles.pageContainer}>
      <PageHeader
        title="Ingrediens forspørgsler"
        subtitle="Opret og følg status på dine indsendte forespørgsler"
      />

      <div className={styles.contentWrapper}>
        <Card variant="flat">
          <div className={styles.cardHeader}>
            <h2>Nyt forslag</h2>
          </div>
          {hasStation ? (
            <IngredientRequestCreateForm
              onSubmit={handleCreateSuggestion}
            />
          ) : (
            <p className={styles.noStation}>
              Din bruger er ikke tilknyttet en station. Kontakt din køkkenchef.
            </p>
          )}
        </Card>

        <Card variant="flat">
          <div className={styles.cardHeader}>
            <h2>Dine forslag</h2>
          </div>

          <SearchFilterBar
            filter={filter}
            onChange={handleFilterChange}
            options={STATUS_OPTIONS}
            valueKey="status"
            searchKey="search"
            placeholder="Søg på ingrediens navn eller dag"
          />

          {isLoading || !suggestions ? (
            <LoadingSpinner text="Henter dine forslag..." inline />
          ) : (
            <IngredientRequestList
              ingredientRequests={ingredientRequests}
              handleSeeMore={handleSeeMore}
            />
          )}
        </Card>
      </div>
    </div>
  );
};

export default IngredientRequestPage;
