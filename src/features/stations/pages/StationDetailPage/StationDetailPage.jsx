import styles from './StationDetailPage.module.css';
import { useNavigate, useParams } from 'react-router';
import PageHeader from '../../../../components/layout/PageHeader/PageHeader';
import stationService from '../../services/stationService';
import StationDetail from '../../components/StationDetail/StationDetail';
import Card from '../../../../components/ui/Card/Card';
import Button from '../../../../components/ui/Button/Button';
import ConfirmDialog from '../../../../components/ui/ConfirmDialog/ConfirmDialog';
import StationEditForm from '../../components/StationEditForm/StationEditForm';
import { useState, useEffect } from 'react';
import { useNotification } from '../../../../context/NotificationContext';
import { formatStationName } from '../../../../utils/formatters';

const StationDetailPage = () => {
  const { id } = useParams();
  const { notify } = useNotification();
  const navigate = useNavigate();
  const [station, setStation] = useState(null);
  const [users, setUsers] = useState([]);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const stationData = await stationService.getById(id);
        const usersData = await stationService.getUsersByStation(id);

        setStation(stationData);
        setUsers(usersData);
      } catch (error) {
        notify('error', error.message || 'Kunne ikke hente station');
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const handleToggleEdit = () => {
    setIsEditing((prev) => !prev);
  };

  const handleDelete = async () => {
    try {
      await stationService.remove(id);
      navigate('/admin/stations', {
        state: {
          successMessage: `${formatStationName(station.name)} blev slettet`,
        },
      });
    } catch (error) {
      notify('error', error.message || 'Kunne ikke slette stationen.');
    }
  };

  const handleUpdate = async (formData) => {
    try {
      const updated = await stationService.update(station.id, formData);
      setSuggestion(updated);
      notify('success', 'Station opdateret.');
    } catch (error) {
      notify('error', error.message || 'Kunne ikke opdatere forslaget.');
      throw error;
    }
  };

  if (isLoading || !station) {
    return (
      <div className={styles.pageContainer}>
        <p>Henter station...</p>
      </div>
    );
  }

  return (
    <>
      <div className={styles.pageContainer}>
        <PageHeader
          title="Brugerprofil"
          subtitle="Detaljer og rettigheder for brugeren"
        />

        <div className={styles.contentWrapper}>
          <Card variant="flat">
            {isEditing ? (
              <StationEditForm
                station={station}
                onSubmit={handleUpdate}
                handleToggleEdit={handleToggleEdit}
              />
            ) : (
              <StationDetail station={station} users={users}>
                <Button
                  variant="danger"
                  name="Slet station"
                  onClick={() => setShowConfirm(true)}
                />
                <div className={styles.positiveActions}>
                  <Button
                    variant="secondary"
                    name="Rediger station"
                    onClick={() => setIsEditing(true)}
                  />
                </div>
              </StationDetail>
            )}
          </Card>

          {showConfirm && (
            <ConfirmDialog
              message={`Slet "${formatStationName(station.name)}"?`}
              onConfirm={() => {
                handleDelete();
                setShowConfirm(false);
              }}
              onCancel={() => setShowConfirm(false)}
            />
          )}
        </div>
      </div>
    </>
  );
};

export default StationDetailPage;
