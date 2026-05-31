import styles from './AdminTakeawayDetailPage.module.css';
import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useNotification } from '../../../../context/NotificationContext';
import takeawayOfferService from '../../services/takeawayOfferService';
import AdminTakeawayOfferDetail from '../../components/AdminTakeawayOfferDetail/AdminTakeawayOfferDetail';
import TakeawayOfferEditForm from '../../components/TakeawayOfferEditForm/TakeawayOfferEditForm';
import Card from '../../../../components/ui/Card/Card';
import PageHeader from '../../../../components/layout/PageHeader/PageHeader';
import LoadingSpinner from '../../../../components/ui/LoadingSpinner/LoadingSpinner';
import ConfirmDialog from '../../../../components/ui/ConfirmDialog/ConfirmDialog';

const AdminTakeawayOfferDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { notify } = useNotification();
  const [offer, setOffer] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  useEffect(() => {
    const fetchOffer = async () => {
      try {
        const data = await takeawayOfferService.getById(id);
        setOffer(data);
      } catch (error) {
        notify('error', error.message || 'Kunne ikke hente tilbud.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchOffer();
  }, [id]);

  const handleUpdate = async (formData) => {
    try {
      const updated = await takeawayOfferService.update(id, formData);
      setOffer(updated);
      notify('success', 'Tilbud opdateret!');
      setIsEditing(false);
    } catch (error) {
      notify('error', error.message || 'Kunne ikke opdatere tilbud.');
      throw error;
    }
  };

  const handleEnable = async () => {
    try {
      const updated = await takeawayOfferService.enable(id);
      setOffer(updated);
      notify('success', 'Tilbud aktiveret!');
    } catch (error) {
      notify('error', error.message || 'Kunne ikke aktivere tilbud.');
    }
  };

  const handleDisable = async () => {
    try {
      const updated = await takeawayOfferService.disable(id);
      setOffer(updated);
      notify('success', 'Tilbud deaktiveret!');
    } catch (error) {
      notify('error', error.message || 'Kunne ikke deaktivere tilbud.');
    }
  };

  const handleDelete = async () => {
    try {
      await takeawayOfferService.remove(id);
      navigate('/admin/takeaway', {
        state: { successMessage: 'Tilbud slettet.' },
      });
    } catch (error) {
      if (error?.status === 409) {
        notify('error', 'Tilbuddet kan ikke slettes da der findes ordrer på det.');
        setShowConfirm(false);
        return;
      }
      notify('error', error.message || 'Kunne ikke slette tilbud.');
    }
  };

  return (
    <div className={styles.pageContainer}>
      <PageHeader
        title="Takeaway-tilbud"
        subtitle="Gennemse og administrer tilbud"
      />

      <div className={styles.contentWrapper}>
        <Card variant="flat">
          {isLoading || !offer ? (
            <LoadingSpinner text="Henter tilbud..." inline />
          ) : !isEditing ? (
            <AdminTakeawayOfferDetail
              offer={offer}
              onEdit={() => setIsEditing(true)}
              onEnable={handleEnable}
              onDisable={handleDisable}
              onDelete={() => setShowConfirm(true)}
            />
          ) : (
            <TakeawayOfferEditForm
              offer={offer}
              onSubmit={handleUpdate}
              onCancel={() => setIsEditing(false)}
            />
          )}
        </Card>

        {showConfirm && (
          <ConfirmDialog
            message={`Slet tilbud på "${offer.dish.dishNameDA}"?`}
            onConfirm={() => {
              handleDelete();
              setShowConfirm(false);
            }}
            onCancel={() => setShowConfirm(false)}
          />
        )}
      </div>
    </div>
  );
};

export default AdminTakeawayOfferDetailPage;
