import styles from './AdminSuggestionDetailPage.module.css';
import { useParams, useNavigate, useOutletContext } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useNotification } from '../../../../context/NotificationContext';
import dishSuggestionService from '../../services/dishSuggestionService';
import AdminSuggestionDetail from '../../components/AdminSuggestionDetail/AdminSuggestionDetail';
import Card from '../../../../components/ui/Card/Card';
import PageHeader from '../../../../components/layout/PageHeader/PageHeader';
import LoadingSpinner from '../../../../components/ui/LoadingSpinner/LoadingSpinner';

const AdminSuggestionDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [suggestion, setSuggestion] = useState(null);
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
  }, [id, notify]);

  const handleUpdate = async (formData) => {
    try {
      const updated = await dishSuggestionService.update(
        suggestion.id,
        formData,
      );
      setSuggestion(updated);
      notify('success', 'Forslag opdateret.');
    } catch (error) {
      notify('error', error.message || 'Kunne ikke opdatere forslaget.');
      throw error;
    }
  };

  const handleApprove = async () => {
    try {
      const data = await dishSuggestionService.approveSuggestion(suggestion.id);
      setSuggestion(data);
      notify('success', `"${suggestion.nameDA}" er godkendt`);
      setTimeout(() => navigate('/admin/dish-suggestions'), 1500);
    } catch (error) {
      notify('error', error.message || 'Kunne ikke godkende forslaget');
    }
  };

  const handleReject = async (feedback) => {
    try {
      const data = await dishSuggestionService.rejectSuggestion(
        suggestion.id,
        feedback,
      );
      setSuggestion(data);
      notify('success', `"${suggestion.nameDA}" er afvist`);
      setTimeout(() => navigate('/admin/dish-suggestions'), 1500);
    } catch (error) {
      notify('error', error.message || 'Kunne ikke afvise forslaget.');
    }
  };

  return (
    <div className={styles.pageContainer}>
      <PageHeader title="Menuforslag" subtitle="Gennemse og vurder forslag" />

      <div className={styles.contentWrapper}>
        <Card variant="flat">
          {isLoading || !suggestion ? (
            <LoadingSpinner text="Henter forslag..." inline />
          ) : (
            <>
              <AdminSuggestionDetail
                suggestion={suggestion}
                onUpdate={handleUpdate}
                onApprove={handleApprove}
                onReject={handleReject}
                allergens={allergens}
              />
            </>
          )}
        </Card>
      </div>
    </div>
  );
};

export default AdminSuggestionDetailPage;
