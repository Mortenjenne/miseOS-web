import styles from './AdminSuggestionPage.module.css';
import SuggestionsTabel from '../../components/SuggestionsTable/SuggestionsTabel';
import { useState, useEffect } from 'react';
import { useNotification } from '../../../../context/NotificationContext';
import dishSuggestionService from '../../services/dishSuggestionService';
import PageHeader from '../../../../components/layout/PageHeader/PageHeader';
import { useNavigate } from 'react-router';

const AdminSuggestionPage = () => {
  const [suggestions, setSuggestions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();
  const { notify } = useNotification();

  useEffect(() => {
    const fetchSuggestions = async () => {
      try {
        const data = await dishSuggestionService.getAll({
          status: 'PENDING',
          orderBy: 'station'
         });
        setSuggestions(data);
      } catch (error) {
        notify(
          'error',
          error.message || 'Noget gik galt ved hentning af forslag.',
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchSuggestions();
  }, []);

  const handleOnView = (id) => {
    navigate(`/admin/dish-suggestions/${id}`);
  }

  
  if (isLoading) return <p>Henter forslag...</p>;

  return (
    <div className={styles.pageContainer}>
      <PageHeader
        title="Menu forslag"
        subtitle="Godkend eller afvis, forslag til den kommende uges menu"
      />
      <p>Den kommende uge er: 12</p>

      <SuggestionsTabel 
      suggestions={suggestions}
      onView={handleOnView} 
      />
    </div>
  );
};

export default AdminSuggestionPage;
