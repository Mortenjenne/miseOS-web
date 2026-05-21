import styles from './AllergenDetailPage.module.css';
import { useNavigate, useParams } from 'react-router';
import { useState, useEffect } from 'react';
import { useNotification } from '../../../../context/NotificationContext';
import PageHeader from '../../../../components/layout/PageHeader/PageHeader';
import allergenService from '../../services/allergenService';
import AllergenDetail from '../../components/AllergenDetail/AllergenDetail';
import AllergenEditForm from '../../components/AllergenEditForm/AllergenEditForm';
import Card from '../../../../components/ui/Card/Card';
import Button from '../../../../components/ui/Button/Button';
import ConfirmDialog from '../../../../components/ui/ConfirmDialog/ConfirmDialog';
import LoadingSpinner from '../../../../components/ui/LoadingSpinner/LoadingSpinner';

const AllergenDetailPage = () => {
  const { id } = useParams();
  const { notify } = useNotification();
  const navigate = useNavigate();
  const [allergen, setAllergen] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    const fetchOne = async () => {
      try {
        setIsLoading(true);
        const allergenData = await allergenService.getById(id);
        setAllergen(allergenData);
      } catch (error) {
        notify('error', error.message || 'Kunne ikke hente allergen');
      } finally {
        setIsLoading(false);
      }
    };

    fetchOne();
  }, [id]);

  const handleDelete = async () => {
    try {
      await allergenService.remove(id);
      navigate('/admin/allergens', {
        state: {
          successMessage: `${allergen.nameDA} blev slettet`,
        },
      });
    } catch (error) {
      notify('error', error.message || 'Kunne ikke slette stationen.');
    }
  };

  const handleUpdate = async (formData) => {
    try {
      const updated = await allergenService.update(allergen.id, formData);
      setAllergen(updated);
      notify('success', 'Allergen opdateret.');
      setIsEditing(false);
    } catch (error) {
      notify('error', error.message || 'Kunne ikke opdatere forslaget.');
      throw error;
    }
  };

  return (
    <div className={styles.pageContainer}>
      {isLoading || !allergen ? (
        <LoadingSpinner text="Henter allergen..." inline />
      ) : (
        <>
          <PageHeader
            title={allergen.nameDA}
            subtitle="Detaljer og administration af allergen"
          />

          <div className={styles.contentWrapper}>
            <Card variant="flat">
              {isEditing ? (
                <AllergenEditForm
                  allergen={allergen}
                  onSubmit={handleUpdate}
                  onCancel={() => setIsEditing(false)}
                />
              ) : (
                <AllergenDetail allergen={allergen}>
                  <Button
                    variant="danger"
                    name="Slet allergen"
                    onClick={() => setShowConfirm(true)}
                  />
                  <div className={styles.positiveActions}>
                    <Button
                      variant="secondary"
                      name="Rediger allergen"
                      onClick={() => setIsEditing(true)}
                    />
                  </div>
                </AllergenDetail>
              )}
            </Card>

            {showConfirm && (
              <ConfirmDialog
                message={`Slet "${allergen.nameDA}"?`}
                onConfirm={() => {
                  handleDelete();
                  setShowConfirm(false);
                }}
                onCancel={() => setShowConfirm(false)}
              />
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default AllergenDetailPage;
