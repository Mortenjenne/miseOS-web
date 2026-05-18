import styles from './UserDetailPage.module.css';
import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useNotification } from '../../../../context/NotificationContext';
import userService from '../../services/userService';
import UserDetail from '../../components/UserDetail/UserDetail';
import Card from '../../../../components/ui/Card/Card';
import PageHeader from '../../../../components/layout/PageHeader/PageHeader';
import Button from '../../../../components/ui/Button/Button';

const UserDetailPage = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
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
              onClick={() => console.log('Slet')}
            />
            <Button
              variant="primary"
              name="Rediger profil"
              onClick={() => console.log('Rediger')}
            />
          </UserDetail>
        </Card>
      </div>
    </div>
  );
};

export default UserDetailPage;
