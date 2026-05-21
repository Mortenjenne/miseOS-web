import styles from './KitchenSuggestionDetailPage.module.css';
import { useParams, useNavigate, useOutletContext } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useNotification } from '../../../../context/NotificationContext';
import dishSuggestionService from '../../services/dishSuggestionService';
import SuggestionDetail from '../../components/KitchenSuggestionDetail/KitchenSuggestionDetail';
import SuggestionEditForm from '../../components/SuggestionEditForm/SuggestionEditForm';
import Card from '../../../../components/ui/Card/Card';
import PageHeader from '../../../../components/layout/PageHeader/PageHeader';
import LoadingSpinner from '../../../../components/ui/LoadingSpinner/LoadingSpinner';

const KitchenSuggestionDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [suggestion, setSuggestion] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { notify } = useNotification();
  const { allergens } = useOutletContext();

  useEffect(() => {
    const fetchSuggestion = async () => {
      setIsLoading(true);
      try {
        const data = await dishSuggestionService.getById(id);
        setSuggestion(data);
      } catch (error) {
        notify('error', error.message || 'Kunne ikke hente forslag.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchSuggestion();
  }, [id]);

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
      notify('error', error.message || 'Kunne ikke slette forslaget.');
    }
  };

  const handleSubmit = async (formData) => {
    try {
      const updatedSuggestion = await dishSuggestionService.update(
        suggestion.id,
        formData,
      );

      setSuggestion(updatedSuggestion);
      notify('success', 'Forslag opdateret!');
      setIsEditing(false);
    } catch (error) {
      notify('error', error.message || 'Kunne ikke opdatere forslaget.');
    }
  };

  return (
    <div className={styles.pageContainer}>
      <PageHeader
        title="Menuforslag"
        subtitle="Detaljer og status for dit forslag"
      />

      {isLoading || !suggestion ? (
        <LoadingSpinner text="Henter forslag..." inline />
      ) : (
        <>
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
        </>
      )}
    </div>
  );
};

export default KitchenSuggestionDetailPage;
