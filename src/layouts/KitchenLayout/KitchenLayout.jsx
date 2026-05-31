import { Outlet } from 'react-router-dom';
import { useState, useEffect } from 'react';
import KitchenHeader from '../../components/layout/KitchenHeader/KitchenHeader';
import Footer from '../../components/layout/Footer/Footer';
import styles from './KitchenLayout.module.css';
import { useNotification } from '../../context/NotificationContext';
import Notification from '../../components/ui/Notification/Notification';
import useAllergens from '../../features/allergens/hooks/useAllergens';
import StaffToast from '../../features/notifications/components/StaffToast/StaffToast';

const KitchenLayout = () => {
  const { notify } = useNotification();
  const { notification } = useNotification();
  const { allergens } = useAllergens();
  const [inspirations, setInspirations] = useState([]);
  const [hasGenerated, setHasGenerated] = useState(false);

  return (
    <div className={styles.layoutWrapper}>
      <KitchenHeader />
      <StaffToast />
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
