import styles from './KitchenSuggestionDetailPage.module.css';
import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import dishSuggestionService from '../../services/dishSuggestionService';
import SuggestionDetail from '../../components/SuggestionDetail/SuggestionDetail';
import SuggestionEditForm from '../../components/SuggestionEditForm/SuggestionEditForm';
import Notification from '../../../../components/common/Notification/Notification';
import Card from '../../../../components/common/Card/Card';
import useAllergens from '../../../allergens/hooks/useAllergens';

const KitchenSuggestionDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [suggestion, setSuggestion] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [notification, setNotification] = useState(null);
  const { allergens } = useAllergens();

  useEffect(() => {
    const fetchSuggestion = async () => {
      try {
        const data = await dishSuggestionService.getById(id);

        setSuggestion(data);
      } catch (error) {
        showNotification('error', error.message || 'Kunne ikke hente forslag.');
      }
    };

    fetchSuggestion();
  }, [id]);

  const showNotification = (type, message) => {
    setNotification({ type, message });

    setTimeout(() => {
      setNotification(null);
    }, 5000);
  };

  const handleToggleEdit = () => {
    setIsEditing((prev) => !prev);
  };

  const handleDelete = async () => {
    try {
      await dishSuggestionService.remove(id);

      navigate('/kitchen/suggestions', {
        state: {
          successMessage: 'Forslaget blev slettet.',
        },
      });
    } catch (error) {
      showNotification(
        'error',
        error.message || 'Kunne ikke slette forslaget.',
      );
    }
  };

  const handleSubmit = async (formData) => {
    try {
      const updatedSuggestion = await dishSuggestionService.update(
        suggestion.id,
        formData,
      );

      setSuggestion(updatedSuggestion);

      showNotification('success', 'Forslag opdateret!');

      setTimeout(() => {
        setIsEditing(false);
      }, 1000);
    } catch (error) {
      showNotification(
        'error',
        error.message || 'Kunne ikke opdatere forslaget.',
      );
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

      {notification && (
        <Notification message={notification.message} type={notification.type} />
      )}

      <div className={styles.contentWrapper}>
        <Card variant="flat">
          {isEditing ? (
            <SuggestionEditForm
              suggestion={suggestion}
              allergens={allergens}
              onSubmit={handleSubmit}
              handleToggleEdit={handleToggleEdit}
            />
          ) : (
            <SuggestionDetail
              suggestion={suggestion}
              handleToggleEdit={handleToggleEdit}
              handleDelete={handleDelete}
            />
          )}
        </Card>
      </div>
    </div>
  );
};

export default KitchenSuggestionDetailPage;
