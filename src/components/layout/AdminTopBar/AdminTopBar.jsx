import styles from './AdminTopBar.module.css';
import { FiBell } from 'react-icons/fi';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext';

const roleTranslations = {
  HEAD_CHEF: 'Køkkenchef',
  SOUS_CHEF: 'Souschef',
  LINE_COOK: 'Kok',
};

const routeLabels = {
  '/dashboard': 'Dashboard',
  '/dashboard/forslag': 'Ret-forslag',
  '/dashboard/ugemenuer': 'Ugemenuer',
};

const AdminTopBar = () => {
  const { user } = useAuth();
  const { pathname } = useLocation();
  const notificationCount = 3; 
  
  const initials = `${user.firstName.charAt(0)}${user.lastName.charAt(0)}`;
  const roleLabel = roleTranslations[user.userRole] || role;
  const pageTitle = routeLabels[pathname] || 'MiseOS';

  const rawDate = new Date().toLocaleDateString('da-DK', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
  
  const todaysDate =
    rawDate.charAt(0).toUpperCase() +
    rawDate.slice(1).replace(',', '').replace(' ', ', d. ');

  return (
    <div className={styles.topBarContainer}>
      <div className={styles.welcomeContainer}>
        <span className={styles.greeting}>Godmorgen, {user.firstName}!</span>
        <span className={styles.date}>{todaysDate}</span>
      </div>

      <span className={styles.pageTitle}>Dashboard</span>

      <div className={styles.rightSection}>
        <div className={styles.bellWrapper}>
          <FiBell className={styles.bell} />
          {notificationCount > 0 && (
            <span className={styles.badge}>
              {notificationCount > 9 ? '9+' : notificationCount}
            </span>
          )}
        </div>

        <div className={styles.profileContainer}>
          <div className={styles.avatar}>{initials}</div>
          <div className={styles.profileInfo}>
            <span className={styles.name}>
              {user.firstName} {user.lastName}
            </span>
            <span className={styles.role}>{roleLabel}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminTopBar;
