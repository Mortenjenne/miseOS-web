import styles from './AuthLayout.module.css';
import { Outlet } from 'react-router';

const AuthLayout = ({ children, imageSideClass }) => {
  return (
    <div className={styles.splitContainer}>
      <div className={styles.formSide}>
        <div className={styles.formWrapper}>{children}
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
