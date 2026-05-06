import styles from './TopBar.module.css';
import { FiBell } from 'react-icons/fi';
import { useLocation } from 'react-router-dom';

const mockUser = {
  firstName: 'Morten',
  lastName: 'Jensen',
  role: 'HEAD_CHEF',
  notificationCount: 3,
};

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

const TopBar = () => {
  const { firstName, lastName, role, notificationCount } = mockUser;
  const { pathname } = useLocation();

  const initials = `${firstName[0]}${lastName[0]}`;
  const roleLabel = roleTranslations[role] || role;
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
        <span className={styles.greeting}>Godmorgen, {firstName}!</span>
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
              {firstName} {lastName}
            </span>
            <span className={styles.role}>{roleLabel}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
