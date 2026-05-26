import styles from './KitchenIngredientRequestDetailPage.module.css';
import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useNotification } from '../../../../context/NotificationContext';
import ingredientRequestService from '../../services/ingredientRequestService';
import KitchenIngredientRequestDetail from '../../components/KitchenIngredientRequestDetail/KitchenIngredientRequestDetail';
import Card from '../../../../components/ui/Card/Card';
import PageHeader from '../../../../components/layout/PageHeader/PageHeader';
import LoadingSpinner from '../../../../components/ui/LoadingSpinner/LoadingSpinner';

const KitchenIngredientRequestDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { notify } = useNotification();
  const [request, setRequest] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const fetchRequest = async () => {
      setIsLoading(true);
      try {
        const data = await ingredientRequestService.getById(id);
        setRequest(data);
      } catch (error) {
        notify('error', error.message || 'Kunne ikke hente anmodningen.');
        setHasError(true);
      } finally {
        setIsLoading(false);
      }
    };

    fetchRequest();
  }, [id]);

  const handleDelete = async () => {
    try {
      await ingredientRequestService.remove(id);
      navigate('/kitchen/requests', {
        state: { successMessage: 'Anmodningen blev annulleret.' },
      });
    } catch (error) {
      notify('error', error.message || 'Kunne ikke annullere anmodningen.');
    }
  };

  return (
    <div className={styles.pageContainer}>
      <PageHeader
        title="Vareanmodning"
        subtitle="Detaljer og status for din anmodning"
      />

      <div className={styles.contentWrapper}>
        {isLoading ? (
          <LoadingSpinner text="Henter anmodning..." inline />
        ) : hasError || !request ? (
          <p className={styles.errorText}>Anmodningen kunne ikke hentes.</p>
        ) : (
          <Card variant="flat">
            <KitchenIngredientRequestDetail
              request={request}
              handleDelete={handleDelete}
            />
          </Card>
        )}
      </div>
    </div>
  );
};

export default KitchenIngredientRequestDetailPage;
