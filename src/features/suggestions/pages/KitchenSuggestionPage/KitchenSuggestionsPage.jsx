import styles from './KitchenSuggestionsPage.module.css';
import { useState, useEffect } from 'react';
import { useNavigate, useLocation, useOutletContext } from 'react-router';
import SuggestionCreateForm from '../../components/SuggestionCreateForm/SuggestionCreateForm';
import SuggestionList from '../../components/SuggestionList/SuggestionList';
import Card from '../../../../components/ui/Card/Card';
import PageHeader from '../../../../components/layout/PageHeader/PageHeader';
import dishSuggestionService from '../../services/dishSuggestionService';
import SearchFilterBar from '../../../../components/forms/SearchFilterBar/SearchFilterBar';
import Button from '../../../../components/ui/Button/Button';
import { useNotification } from '../../../../context/NotificationContext';
import LoadingSpinner from '../../../../components/ui/LoadingSpinner/LoadingSpinner';
import { FiPlusCircle } from 'react-icons/fi';
import { STATUS_OPTIONS } from '../../utils/statusOptions';
import { useAuth } from '../../../../context/AuthContext';

const KitchenSuggestionsPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const { allergens } = useOutletContext();
  const { notify } = useNotification();
  const [suggestions, setSuggestion] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const prefill = location.state?.inspirationDish ?? null;
  const [filter, setFilter] = useState({ status: 'ALL', search: '' });
  const [showForm, setShowForm] = useState(false);
  const hasStation = !!user?.station;

  useEffect(() => {
    if (location.state?.successMessage) {
      notify('success', location.state.successMessage);
      window.history.replaceState({}, '');
    }

    if (location.state?.inspirationDish || location.state?.successMessage) {
      window.history.replaceState({}, '');
    }
    const fetchSuggestions = async () => {
      setIsLoading(true);
      try {
        const data = await dishSuggestionService.getAll();
        setSuggestion(data);
      } catch (error) {
        notify('error', error.message || 'Kunne ikke hente forslag.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchSuggestions();
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [showForm]);

  const handleCreateSuggestion = async (suggestion) => {
    const data = await dishSuggestionService.create(suggestion);
    setSuggestion((prev) => [...prev, data]);
  };

  const handleSeeMore = (id) => {
    navigate(`/kitchen/suggestions/${id}`);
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
        title="Menuforslag"
        subtitle="Opret og følg status på dine indsendte retter"
      />

      <div className={styles.contentWrapper}>
        {showForm ? (
          <Card variant="flat">
            <div className={styles.cardHeader}>
              <h2>Nyt forslag</h2>
            </div>
            {hasStation ? (
              <SuggestionCreateForm
                allergens={allergens}
                onSubmit={async (suggestion) => {
                  await handleCreateSuggestion(suggestion);
                  setShowForm(false);
                }}
                onCancel={() => setShowForm(false)}
                prefill={prefill}
              />
            ) : (
              <p className={styles.noStation}>
                Din bruger er ikke tilknyttet en station. Kontakt din
                køkkenchef.
              </p>
            )}
          </Card>
        ) : (
          <Card variant="flat">
            <div className={styles.cardHeader}>
              <Button
                icon={<FiPlusCircle />}
                name="Nyt forslag"
                variant="primary"
                onClick={() => setShowForm(true)}
              />
            </div>
            <div className={styles.filterGroup}>
              <SearchFilterBar
                filter={filter}
                onChange={handleFilterChange}
                options={STATUS_OPTIONS}
                valueKey="status"
                searchKey="search"
                placeholder="Søg på ret-navn eller uge"
              />
            </div>
            {isLoading ? (
              <LoadingSpinner text="Henter dine forslag..." inline />
            ) : (
              <SuggestionList
                dishSuggestions={filteredSuggestions}
                handleSeeMore={handleSeeMore}
                count={filteredSuggestions.length}
              />
            )}
          </Card>
        )}
      </div>
    </div>
  );
};

export default KitchenSuggestionsPage;
