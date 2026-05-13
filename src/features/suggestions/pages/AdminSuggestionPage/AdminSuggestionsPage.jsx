import styles from './AdminSuggestionPage.module.css';
import SuggestionsTabel from '../../components/SuggestionsTabel/SuggestionsTabel';
import { useState, useEffect } from 'react';
import { useNotification } from '../../../../context/NotificationContext';
import dishSuggestionService from '../../services/dishSuggestionService';
import PageHeader from '../../../../components/layout/PageHeader/PageHeader';
import { useNavigate } from 'react-router';

const AdminSuggestionPage = () => {
  const [suggestions, setSuggestions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const { navigate } = useNavigate();
  const { notify } = useNotification();

  useEffect(() => {
    const fetchSuggestions = async () => {
      try {
        const data = await dishSuggestionService.getAll();
        console.log(data);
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

  console.log(suggestions);
  if (isLoading) return <p>Henter forslag...</p>;

  return (
    <div className={styles.pageContainer}>
      <PageHeader
        title="Menu forslag"
        subtitle="Godkend eller afvis, forslag til den kommende uges menu"
      />
      <p>Den kommende uge er: 12</p>

      <SuggestionsTabel suggestions={suggestions} />
    </div>
  );
};

export default AdminSuggestionPage;
