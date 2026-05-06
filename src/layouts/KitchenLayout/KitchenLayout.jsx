import { Outlet } from 'react-router-dom';
import KitchenTopBar from './KitchenTopBar/KitchenTopBar';
import styles from './KitchenLayout.module.css';

const KitchenLayout = () => {
  return (
    <div className={styles.layoutWrapper}>
      <KitchenTopBar />
      <main className={styles.content}>
        <Outlet />
      </main>
    </div>
  );
};

export default KitchenLayout;
