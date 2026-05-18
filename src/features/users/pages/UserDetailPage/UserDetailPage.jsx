import styles from './UserDetailPage.module.css';
import { useNavigate, useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useNotification } from '../../../../context/NotificationContext';
import userService from '../../services/userService';
import UserDetail from '../../components/UserDetail/UserDetail';
import Card from '../../../../components/ui/Card/Card';
import PageHeader from '../../../../components/layout/PageHeader/PageHeader';
import Button from '../../../../components/ui/Button/Button';
import ConfirmDialog from '../../../../components/ui/ConfirmDialog/ConfirmDialog';
import { formatUserRole } from '../../../../utils/formatters';

const UserDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const { notify } = useNotification();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setIsLoading(true);
        const data = await userService.getById(id);
        setUser(data);
      } catch (error) {
        notify('error', error.message || 'Kunne ikke hente bruger.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchUser();
  }, [id, notify]);

  const handleDelete = async () => {
    try {
      await userService.remove(user.id);
      navigate('/admin/users', {
        state: {
          successMessage: `${user.firstName} ${user.lastName} blev slettet`,
        },
      });
    } catch (error) {
      notify('error', error.message || 'Kunne ikke slette brugeren.');
    }
  };

  const handleAssignStation = async (stationId) => {
    try {
      const data = await userService.assignStation(user.id, stationId);
      setUser(data);
      notify(
        'success',
        `${data.firstName} ${data.lastName} blev tildelt rollen: ${formatUserRole(data.station.name)}`,
      );
    } catch (error) {
      notify(
        'error',
        error.message || 'Kunne ikke tilknytte brugeren til stationen',
      );
    }
  };

  const handleAssignRole = async (role) => {
    try {
      const data = await userService.assignRole(user.id, role);
      notify(
        'success',
        `${data.firstName} ${data.lastName} blev tilknyttet ${data.userRole} parti`,
      );
    } catch (error) {
      notify(
        'error',
        error.message || 'Kunne ikke tilknytte brugeren til stationen',
      );
    }
  };

  if (isLoading || !user) {
    return (
      <div className={styles.pageContainer}>
        <p>Henter brugerprofil...</p>
      </div>
    );
  }

  return (
    <div className={styles.pageContainer}>
      <PageHeader
        title="Brugerprofil"
        subtitle="Detaljer og rettigheder for brugeren"
      />

      <div className={styles.contentWrapper}>
        <Card variant="flat">
          <UserDetail user={user}>
            <Button
              variant="danger"
              name="Slet bruger"
              onClick={() => setShowConfirm(true)}
            />
            <Button
              variant="primary"
              name="Rediger profil"
              onClick={() => console.log('Rediger')}
            />
            {showConfirm && (
              <ConfirmDialog
                message={`Slet "${user.firstName} ${user.firstName}"?`}
                onConfirm={() => {
                  handleDelete();
                  setShowConfirm(false);
                }}
                onCancel={() => setShowConfirm(false)}
              />
            )}
          </UserDetail>
        </Card>
      </div>
    </div>
  );
};

export default UserDetailPage;
