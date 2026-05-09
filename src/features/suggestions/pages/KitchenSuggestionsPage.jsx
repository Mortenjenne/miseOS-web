import styles from './KitchenSuggestionsPage.module.css';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import SuggestionForm from '../components/SuggestionForm/SuggestionForm';
import SuggestionList from '../components/SuggestionList/SuggestionList';
import Card from '../../../components/common/Card/Card';
import dishSuggestionService from '../services/dishSuggestionService';
import Notification from '../../../components/common/Notification/Notification';
import useAllergens from '../../allergens/hooks/useAllergens';

const KitchenSuggestionsPage = () => {
  const navigate = useNavigate();
  const [suggestions, setSuggestion] = useState([]);
  const [errorMessage, setErrorMessage] = useState(null);
  const { allergens, loading } = useAllergens();

  useEffect(() => {
    const fetchSuggestions = async () => {
      try {
        const data = await dishSuggestionService.getAll();
        setSuggestion(data);
      } catch (error) {
        setTimeout(() => setErrorMessage(errorMessage), 5000);
      }
    };

    fetchSuggestions();
  }, []);

  const handleCreateSuggestion = async (suggestion) => {
    try {
      const data = await dishSuggestionService.create(suggestion);
      console.log(data);
      setSuggestion((prev) => [...prev, data]);
    } catch (error) {
      setErrorMessage(error);
      setTimeout(() => setErrorMessage(null), 5000);
      setErrorMessage(null);
    }
  };

    const handleSeeMore = (id) => {
      navigate(`/kitchen/suggestions/${id}`);
  } 

  return (
    <div className={styles.pageContainer}>
      <header className={styles.header}>
        <h1 className={styles.title}>Menuforslag</h1>
        <p className={styles.subtitle}>
          Opret og følg status på dine indsendte retter
        </p>
      </header>

      <Notification type="error" message={errorMessage} />

      <div className={styles.contentWrapper}>
        <Card variant='flat'>
          <div className={styles.cardHeader}>
            <h2>Nyt forslag</h2>
          </div>
          <SuggestionForm
            allergens={allergens}
            onSubmit={handleCreateSuggestion}
          />
        </Card>

        <Card variant='flat'>
          <div className={styles.cardHeader}>
            <h2>Dine seneste forslag</h2>
          </div>
          <SuggestionList dishSuggestions={suggestions} handleSeeMore={handleSeeMore} />
        </Card>
      </div>
    </div>
  );
};

export default KitchenSuggestionsPage;
