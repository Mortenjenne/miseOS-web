import styles from './DishDetailPage.module.css';
import { useParams, useNavigate, useOutletContext } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useNotification } from '../../../../context/NotificationContext';
import dishService from '../../services/dishService';
import DishDetail from '../../components/DishDetail/DishDetail';
import Card from '../../../../components/ui/Card/Card';
import PageHeader from '../../../../components/layout/PageHeader/PageHeader';
import LoadingSpinner from '../../../../components/ui/LoadingSpinner/LoadingSpinner';

const DishDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [dish, setDish] = useState(null);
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
  }, [id, notify]);

  const handleUpdate = async (formData) => {
    try {
      const updated = await dishService.update(dish.id, formData);
      setDish(updated);
      notify('success', `${updated.nameDA} opdateret!`);
    } catch (error) {
      notify('error', error.message || 'Kunne ikke opdatere ret.');
      throw error;
    }
  };

  const handleDeActivate = async (id) => {
    try {
      const data = await dishService.deActivate(id);
      setDish(data);
      notify('success', `${updated.nameDA} deaktiveret!`);
    } catch (error) {
      notify('error', error.message || 'Kunne ikke deaktivere ret.');
      throw error;
    }
  };

  const handleActivate = async (id) => {
    try {
      const data = await dishService.activate(id);
      setDish(data);
      notify('success', `${updated.nameDA} aktiveret!`);
    } catch (error) {
      notify('error', error.message || 'Kunne ikke aktivere ret.');
      throw error;
    }
  };

  const handleRemove = async (id) => {
    try {
      await dishService.remove(id);
      navigate('/kitchen/suggestions', {
        state: {
          successMessage: 'Forslaget blev slettet.',
        },
      });
    } catch (error) {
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
              <DishDetail
                dish={dish}
                onUpdate={handleUpdate}
                onDeactivate={handleDeActivate}
                onActivate={handleActivate}
                onDelete={handleRemove}
    
              />
            </>
          )}
        </Card>
      </div>
    </div>
  );
};

export default DishDetailPage;
