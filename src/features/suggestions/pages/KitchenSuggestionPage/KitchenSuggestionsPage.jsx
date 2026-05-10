import styles from './KitchenSuggestionsPage.module.css';
import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router';
import SuggestionForm from '../../components/SuggestionForm/SuggestionForm';
import SuggestionList from '../../components/SuggestionList/SuggestionList';
import Card from '../../../../components/common/Card/Card';
import dishSuggestionService from '../../services/dishSuggestionService';
import Notification from '../../../../components/common/Notification/Notification';
import useAllergens from '../../../allergens/hooks/useAllergens';
import SearchFilterBar from '../../../../components/SearchFilterBar/SearchFilterBar';

const KitchenSuggestionsPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { allergens } = useAllergens();
  const [suggestions, setSuggestion] = useState([]);
  const [errorMessage, setErrorMessage] = useState(null);

  const [successMessage, setSuccessMessage] = useState(() => {
    const msg = location.state?.successMessage ?? null;
    if (msg) setTimeout(() => setSuccessMessage(null), 4000);
    return msg;
  });

  const [filter, setFilter] = useState({
    status: 'ALL',
    search: '',
  });

  const handleFilterChange = (key, value) => {
    setFilter((prev) => ({ ...prev, [key]: value }));
  };

  const filteredSuggestions = suggestions
    .filter((s) => filter.status === 'ALL' || s.dishStatus === filter.status)
    .filter((s) =>
  s.nameDA.toLowerCase().includes(filter.search.toLowerCase()) ||
  s.targetWeek.toString().includes(filter.search)
)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  useEffect(() => {
    if (location.state?.successMessage) {
      window.history.replaceState({}, '');
    }
    const fetchSuggestions = async () => {
      try {
        const data = await dishSuggestionService.getAll();
        setSuggestion(data);
      } catch (error) {
        setErrorMessage(error.message || 'Kunne ikke hente forslag.');
        setTimeout(() => setErrorMessage(null), 5000);
      }
    };

    fetchSuggestions();
  }, []);

  const handleCreateSuggestion = async (suggestion) => {
    const data = await dishSuggestionService.create(suggestion);
    setSuggestion((prev) => [...prev, data]);
  };

  const handleSeeMore = (id) => {
    navigate(`/kitchen/suggestions/${id}`);
  };

  return (
    <div className={styles.pageContainer}>
      <header className={styles.header}>
        <h1 className={styles.title}>Menuforslag</h1>
        <p className={styles.subtitle}>
          Opret og følg status på dine indsendte retter
        </p>
      </header>

      <Notification type="error" message={errorMessage} />
      <Notification type="success" message={successMessage} />

      <div className={styles.contentWrapper}>
        <Card variant="flat">
          <div className={styles.cardHeader}>
            <h2>Nyt forslag</h2>
          </div>
          <SuggestionForm
            allergens={allergens}
            onSubmit={handleCreateSuggestion}
          />
        </Card>

        <Card variant="flat">
          <div className={styles.cardHeader}>
            <h2>Dine forslag</h2>
          </div>

          <SearchFilterBar filter={filter} onChange={handleFilterChange} />

          <SuggestionList
            dishSuggestions={filteredSuggestions}
            handleSeeMore={handleSeeMore}
          />
        </Card>
      </div>
    </div>
  );
};

export default KitchenSuggestionsPage;
