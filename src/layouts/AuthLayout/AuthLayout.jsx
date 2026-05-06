import styles from './AuthLayout.module.css';
import { Outlet } from 'react-router';

const AuthLayout = () => {
  return (
    <div className={styles.splitContainer}>
      <div className={styles.formSide}>
        <div className={styles.formWrapper}>
           <Outlet />
        </div>
      </div>

      <div
        className={styles.imageSide}
      ></div>
    </div>
  );
};

export default AuthLayout;
