import { Outlet } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import KitchenTopBar from '../../components/layout/KitchenTopBar/KitchenTopBar';
import Footer from '../../components/layout/Footer/Footer';
import styles from './KitchenLayout.module.css';
import { useNotification } from '../../context/NotificationContext';
import Notification from '../../components/common/Notification/Notification';
import useAllergens from '../../features/allergens/hooks/useAllergens';

const KitchenLayout = () => {
  const { notification } = useNotification();
  const { user } = useAuth();
  const { allergens } = useAllergens();
  const [inspirations, setInspirations] = useState([]);
  const [hasGenerated, setHasGenerated] = useState(false);

  return (
    <div className={styles.layoutWrapper}>
      <KitchenTopBar user={user} />
      <main className={styles.content}>
        <Notification
          type={notification?.type}
          message={notification?.message}
        />
        <Outlet
          context={{
            inspirations,
            setInspirations,
            hasGenerated,
            setHasGenerated,
            allergens,
          }}
        />
      </main>
      <Footer />
    </div>
  );
};

export default KitchenLayout;
