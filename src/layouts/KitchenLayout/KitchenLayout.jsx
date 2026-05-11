import { Outlet } from 'react-router-dom';
import KitchenTopBar from '../../components/KitchenTopBar/KitchenTopBar';
import styles from './KitchenLayout.module.css';
import { useNotification } from '../../context/NotificationContext';
import Notification from '../../components/common/Notification/Notification';

const KitchenLayout = () => {
  const { notification } = useNotification();

  return (
    <div className={styles.layoutWrapper}>
      <KitchenTopBar />
      <main className={styles.content}>
        <Notification type={notification?.type} message={notification?.message} />
        <Outlet />
      </main>
    </div>
  );
};

export default KitchenLayout;
