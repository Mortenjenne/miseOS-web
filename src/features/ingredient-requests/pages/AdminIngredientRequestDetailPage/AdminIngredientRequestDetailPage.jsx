import styles from './AdminIngredientRequestDetailPage.module.css';
import { useParams, useNavigate, useOutletContext } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useNotification } from '../../../../context/NotificationContext';
import ingredientRequestService from '../../services/ingredientRequestService';
import AdminIngredientRequestDetail from '../../components/AdminIngredientRequestDetail/AdminIngredientRequestDetail';
import Card from '../../../../components/ui/Card/Card';
import PageHeader from '../../../../components/layout/PageHeader/PageHeader';
import LoadingSpinner from '../../../../components/ui/LoadingSpinner/LoadingSpinner';

const AdminIngredientRequestDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { notify } = useNotification();
  const [request, setRequest] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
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

  const handleApprove = async (payLoad) => {
    try {
      const data = await ingredientRequestService.approveRequest(
        request.id,
        payLoad,
      );
      setRequest(data);
      notify('success', `"${request.name}" er godkendt`);
      setTimeout(() => navigate('/admin/ingredient-requests'), 1200);
    } catch (error) {
      notify('error', error.message || 'Kunne ikke godkende anmodningen');
    }
  };

  const handleReject = async () => {
    try {
      const data = await ingredientRequestService.rejectRequest(request.id);
      setRequest(data);
      notify('success', `"${request.name}" er afvist`);
      setTimeout(() => navigate('/admin/ingredient-requests'), 1200);
    } catch (error) {
      notify('error', error.message || 'Kunne ikke afvise anmodningen.');
    }
  };

  return (
    <div className={styles.pageContainer}>
      <PageHeader
        title="Detaljer om vareanmodning"
        subtitle="Gennemgå og behandl anmodningen"
      />

      <div className={styles.contentWrapper}>
        {isLoading ? (
          <LoadingSpinner text="Henter anmodning..." inline />
        ) : hasError || !request ? (
          <p className={styles.errorText}>Anmodningen kunne ikke hentes.</p>
        ) : (
          <Card variant="flat">
            <AdminIngredientRequestDetail
              request={request}
              onApprove={handleApprove}
              onReject={handleReject}
            />
          </Card>
        )}
      </div>
    </div>
  );
};

export default AdminIngredientRequestDetailPage;
