import { Outlet } from 'react-router-dom';
import { useState } from 'react';
import KitchenTopBar from '../../components/KitchenTopBar/KitchenTopBar';
import styles from './KitchenLayout.module.css';
import { useNotification } from '../../context/NotificationContext';
import Notification from '../../components/common/Notification/Notification';
import useAllergens from '../../features/allergens/hooks/useAllergens';

const KitchenLayout = () => {
  const { notification } = useNotification();
  const { allergens } = useAllergens();
  const [inspirations, setInspirations] = useState([]);
  const [hasGenerated, setHasGenerated]  = useState(false);

  return (
    <div className={styles.layoutWrapper}>
      <KitchenTopBar />
      <main className={styles.content}>
        <Notification type={notification?.type} message={notification?.message} />
        <Outlet context={{ inspirations, setInspirations, hasGenerated, setHasGenerated, allergens }} />
      </main>
    </div>
  );
};

export default KitchenLayout;
