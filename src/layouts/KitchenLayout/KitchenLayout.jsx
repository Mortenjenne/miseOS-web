import { Outlet } from 'react-router-dom';
import { useState, useEffect } from 'react';
import KitchenHeader from '../../components/layout/KitchenHeader/KitchenHeader';
import Footer from '../../components/layout/Footer/Footer';
import styles from './KitchenLayout.module.css';
import { useNotification } from '../../context/NotificationContext';
import useCurrentMenu from '../../features/menus/hooks/useCurrentMenu';
import Notification from '../../components/ui/Notification/Notification';
import useAllergens from '../../features/allergens/hooks/useAllergens';
import StaffToast from '../../features/notifications/components/StaffToast/StaffToast';

const KitchenLayout = () => {
  const { notify } = useNotification();
  const { notification } = useNotification();
  const { allergens } = useAllergens();
  const { menu, isLoading, error } = useCurrentMenu();
  const [inspirations, setInspirations] = useState([]);
  const [hasGenerated, setHasGenerated] = useState(false);

   useEffect(() => {
    if (error) {
      notify('error', error.message || 'Kunne ikke hente denne uges menu');
    }
  }, [error]);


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
            menu,
            IsMenuLoading: isLoading
          }}
        />
      </main>
      <Footer />
    </div>
  );
};

export default KitchenLayout;
