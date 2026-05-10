import styles from './KitchenSuggestionDetailPage.module.css';
import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import dishSuggestionService from '../services/dishSuggestionService';
import SuggestionDetail from '../components/SuggestionDetail/SuggestionDetail';
import SuggestionEditForm from '../components/SuggestionEditForm/SuggestionEditForm';
import Notification from '../../../components/common/Notification/Notification';
import Card from '../../../components/common/Card/Card';
import useAllergens from '../../allergens/hooks/useAllergens';

const KitchenSuggestionDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [suggestion, setSuggestion] = useState(null);
  const { allergens } = useAllergens();
  const [errorMessage, setErrorMessage] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    const fetchSuggestion = async () => {
      try {
        const data = await dishSuggestionService.getById(id);
        setSuggestion(data);
        setIsEditing(false);
      } catch (error) {
        setErrorMessage(error);
        setTimeout(() => setErrorMessage(null), 5000);
      }
    };
    fetchSuggestion();
  }, [id]);

  const handleDelete = async () => {
    try {
      await dishSuggestionService.remove(id);
      navigate('/kitchen/suggestions', {
        state: { successMessage: 'Forslaget blev slettet.' },
      });
    } catch (error) {
      setErrorMessage(error.message || 'Kunne ikke slette forslaget.');
      setTimeout(() => setErrorMessage(null), 5000);
    }
  };

  const handleEdit = () => {
    setIsEditing((prev) => !prev);
  };

  const handleSubmit = async (formData) => {
    try {
      const data = await dishSuggestionService.update(suggestion.id, formData);
      setSuggestion(data);
    } catch (error) {
      setErrorMessage(error.message || 'Kunne ikke opdatere forslaget.');
      setTimeout(() => setErrorMessage(null), 5000);
    }
  };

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

      <Notification message={errorMessage} type="error" />

      <div className={styles.contentWrapper}>
        <Card variant="flat">
          {isEditing ? (
            <SuggestionEditForm
              suggestion={suggestion}
              onSubmit={handleSubmit}
              handleEdit={handleEdit}
              allergens={allergens}
            />
          ) : (
            <SuggestionDetail
              suggestion={suggestion}
              handleEdit={handleEdit}
              handleDelete={handleDelete}
            />
          )}
        </Card>
      </div>
    </div>
  );
};

export default KitchenSuggestionDetailPage;
