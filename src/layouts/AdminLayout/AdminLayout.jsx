import styles from './AdminLayout.module.css';
import { Outlet } from 'react-router-dom';
import { useState } from 'react';
import Sidebar from '../../components/layout/Sidebar/Sidebar';
import AdminTopBar from '../../components/layout/AdminTopBar/AdminTopBar';
import { useNotification } from '../../context/NotificationContext';
import { useRealtimeNotifications } from '../../context/RealtimeNotificationsContext';
import useAllergens from '../../features/allergens/hooks/useAllergens';
import useStations from '../../features/stations/hooks/useStations';
import Notification from '../../components/ui/Notification/Notification';

const AdminLayout = () => {
  const { notification } = useNotification();
  const { snapshot } = useRealtimeNotifications();
  const { allergens } = useAllergens();
  const { stations } = useStations();
  const [inspirations, setInspirations] = useState([]);
  const [hasGenerated, setHasGenerated] = useState(false);

  return (
    <main className={styles.container}>
      <Sidebar />
      <div className={styles.mainArea}>
        <AdminTopBar snapshot={snapshot} />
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
              snapShot: snapshot,
            }}
          />
        </div>
      </div>
    </main>
  );
};

export default AdminLayout;