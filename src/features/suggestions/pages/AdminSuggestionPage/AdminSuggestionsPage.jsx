import styles from './AdminSuggestionPage.module.css';
import SuggestionsTabel from '../../components/SuggestionsTabel/SuggestionsTabel';
import { useState, useEffect } from 'react';
import { useNotification } from '../../../../context/NotificationContext';
import dishSuggestionService from '../../services/dishSuggestionService';
import PageHeader from '../../../../components/layout/PageHeader/PageHeader';

const AdminSuggestionPage = () => {
  const [suggestions, setSuggestions] = useState([]);
  const { notify } = useNotification();

  useEffect(() => {
    const fetchSuggestions = async () => {
      try {
        const data = await dishSuggestionService.getAll();
        console.log(data)
        setSuggestions(data);
      } catch (error) {
        notify('error', error || 'Noget gik galt ved hentning af forslag');
      }
    };

    fetchSuggestions();
  }, []);

  console.log(suggestions);

  if(!suggestions) {
    return (
      <p>Henter forslag...</p>
    )
  }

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
