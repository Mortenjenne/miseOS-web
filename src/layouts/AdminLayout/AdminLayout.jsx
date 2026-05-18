import styles from './AdminLayout.module.css';
import { Outlet } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Sidebar from '../../components//layout/Sidebar/Sidebar';
import AdminTopBar from '../../components/layout/AdminTopBar/AdminTopBar';
import notificationService from '../../features/notifications/services/notificationService';
import { useNotification } from '../../context/NotificationContext';
import useAllergens from '../../features/allergens/hooks/useAllergens';
import useStations from '../../features/stations/hooks/useStations';
import Notification from '../../components/ui/Notification/Notification';

const AdminLayout = () => {
  const { notification } = useNotification();
  const { notify } = useNotification();
  const { allergens } = useAllergens();
  const { stations } = useStations();
  const [inspirations, setInspirations] = useState([]);
  const [hasGenerated, setHasGenerated] = useState(false);
  const [snapShot, setSnapShot] = useState({
    pendingDishSuggestions: '',
    pendingIngredientRequests: '',
    totalPending: '',
  });

  useEffect(() => {
    const fetchSnapShot = async () => {
      try {
        const data = await notificationService.getSnapShot();
        setSnapShot(data);
      } catch (error) {
        notify('error', error.message || 'Kunne ikke hente notifikations data');
      }
    };
    fetchSnapShot();
  }, []);

  return (
    <main className={styles.container}>
      <Sidebar />
      <div className={styles.mainArea}>
        <AdminTopBar totalPending={snapShot.totalPending} />
        <div className={styles.pageContent}>
          <Notification
            type={notification?.type}
            message={notification?.message}
          />
          <Outlet
            context={{
              allergens,
              stations,
              inspirations,
              setInspirations,
              hasGenerated,
              setHasGenerated,
              snapShot,
            }}
          />
        </div>
      </div>
    </main>
  );
};

export default AdminLayout;
