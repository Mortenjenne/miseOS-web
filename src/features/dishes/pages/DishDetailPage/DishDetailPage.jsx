import styles from './DishDetailPage.module.css';
import { useParams, useNavigate, useOutletContext } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useNotification } from '../../../../context/NotificationContext';
import dishService from '../../services/dishService';
import DishDetail from '../../components/DishDetail/DishDetail';
import Card from '../../../../components/ui/Card/Card';
import PageHeader from '../../../../components/layout/PageHeader/PageHeader';
import LoadingSpinner from '../../../../components/ui/LoadingSpinner/LoadingSpinner';
import ConfirmDialog from '../../../../components/ui/ConfirmDialog/ConfirmDialog';
import DishEditForm from '../../components/DishEditForm/DishEditForm';

const DishDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [dish, setDish] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { notify } = useNotification();
  const { allergens } = useOutletContext();

  useEffect(() => {
    const fetchDish = async () => {
      setIsLoading(true);
      try {
        const data = await dishService.getById(id);
        setDish(data);
      } catch (error) {
        notify('error', error.message || 'Kunne ikke hente ret.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchDish();
  }, [id]);

  const handleUpdate = async (formData) => {
    try {
      const updated = await dishService.update(dish.id, formData);
      setDish(updated);
      notify('success', `${updated.nameDA} opdateret!`);
      setIsEditing(false); 
    } catch (error) {
      notify('error', error.message || 'Kunne ikke opdatere ret.');
      throw error;
    }
  };

  const handleDeActivate = async () => {
    try {
      const data = await dishService.deActivate(id);
      setDish(data);
      notify('success', `${data.nameDA} deaktiveret!`);
    } catch (error) {
      notify('error', error.message || 'Kunne ikke deaktivere ret.');
      throw error;
    }
  };

  const handleActivate = async () => {
    try {
      const data = await dishService.activate(id);
      setDish(data);
      notify('success', `${data.nameDA} aktiveret!`);
    } catch (error) {
      notify('error', error.message || 'Kunne ikke aktivere ret.');
      throw error;
    }
  };

  const handleRemove = async () => {
    try {
      console.log(id);
      await dishService.remove(id);
      navigate('/admin/dishes', {
        state: { successMessage: `${dish.nameDA} blev slettet.` },
      });
    } catch (error) {
          const status = error?.status || error?.response?.status;

    if (status === 409) {
      notify(
        'error',
        'Retten kan ikke slettes, fordi den allerede bruges i en eller flere menuer. Deaktiver den i stedet.',
      );
      setShowConfirm(false);
      return;
    }
      notify('error', error.message || 'Kunne ikke slette retten.');
    }
  };

  return (
    <div className={styles.pageContainer}>
      <PageHeader title="Ret detaljer" subtitle="Gennemse og administrer ret" />

      <div className={styles.contentWrapper}>
        <Card variant="flat">
          {isLoading || !dish ? (
            <LoadingSpinner text="Henter ret..." inline />
          ) : (
            <>
            {!isEditing ? (
              <DishDetail
                dish={dish}
                onUpdate={() => setIsEditing(true)}
                onDeactivate={handleDeActivate}
                onActivate={handleActivate}
                onDelete={() => setShowConfirm(true)}
              />
              ) : (
                <DishEditForm
                dish={dish}
                allergens={allergens}
                onSubmit={handleUpdate}
                onCancel={() => setIsEditing(false)} 
                />
              )
              }
            </>
          )}
        </Card>

        {showConfirm && (
          <ConfirmDialog
            message={`Slet "${dish.nameDA}"?`}
            onConfirm={() => {
              handleRemove();
              setShowConfirm(false);
            }}
            onCancel={() => setShowConfirm(false)}
          />
        )}
      </div>
    </div>
  );
};

export default DishDetailPage;
