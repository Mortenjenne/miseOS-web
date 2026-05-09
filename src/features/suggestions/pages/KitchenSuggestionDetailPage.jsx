import styles from './KitchenSuggestionDetailPage.module.css';
import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import dishSuggestionService from '../services/dishSuggestionService';
import SuggestionDetail from '../components/SuggestionDetail/SuggestionDetail';
import Notification from '../../../components/common/Notification/Notification';
import Card from '../../../components/common/Card/Card';
import dishSuggestionService from '../services/dishSuggestionService';

const KitchenSuggestionDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [suggestion, setSuggestion] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);

  useEffect(() => {
    const fetchSuggestion = async () => {
      try {
        const data = await dishSuggestionService.getById(id);
        setSuggestion(data);
      } catch (error) {
        setErrorMessage(error);
        setTimeout(() => setErrorMessage(null), 5000);
      }
    };
    fetchSuggestion();
  }, [id]);

  const handleEdit = () => {
    navigate(`/kitchen/suggestions/${id}/edit`);
  };

  const handleDelete = async () => {
    try {
      await dishSuggestionService.delete(id);
      navigate('/kitchen/suggestions', {
        state: { successMessage: 'Forslaget blev slettet.' },
      });
    } catch (error) {
      setErrorMessage(error.message || 'Kunne ikke slette forslaget.');
      setTimeout(() => setErrorMessage(null), 5000);
    }
  };

  if (errorMessage) {
    return (
      <div className={styles.pageContainer}>
        <Notification message={errorMessage} type="error" />
      </div>
    );
  }

  if (!suggestion) {
    return (
      <div className={styles.pageContainer}>
        <p className={styles.loading}>Henter forslag...</p>
      </div>
    );
  }

  return (
    <div className={styles.pageContainer}>
      <header className={styles.header}>
        <h1 className={styles.title}>Menuforslag</h1>
        <p className={styles.subtitle}>Detaljer og status for dit forslag</p>
      </header>

      <div className={styles.contentWrapper}>
        <Card variant="flat">
          <SuggestionDetail
            suggestion={suggestion}
            handleEdit={handleEdit}
            handleDelete={handleDelete}
          />
        </Card>
      </div>
    </div>
  );
};

export default KitchenSuggestionDetailPage;
