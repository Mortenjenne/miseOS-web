import styles from './AdminTopBar.module.css';
import { FiBell } from 'react-icons/fi';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext';
import {
  getGreetingWelcomeMessage,
  getTodaysFormattedDate,
} from '../../../utils/dateHelpers';
import LogOut from '../../../components/layout/LogOut/LogOut';

const roleTranslations = {
  HEAD_CHEF: 'Køkkenchef',
  SOUS_CHEF: 'Souschef',
  LINE_COOK: 'Kok',
};

const routeLabels = {
  '/admin/dashboard': 'Dashboard',
  '/admin/dish-suggestions': 'Ret-forslag',
  '/admin/menu-inspirations': 'Menu inspiration',
  '/admin/menus': 'Ugemenuer',
};

const AdminTopBar = ({ totalPending }) => {
  const { user, logOut } = useAuth();
  const { pathname } = useLocation();
  const initials = `${user.firstName.charAt(0)}${user.lastName.charAt(0)}`;
  const roleLabel = roleTranslations[user.userRole] || user.userRole;
  const pageTitle = routeLabels[pathname] || 'MiseOS';
  const greeting = getGreetingWelcomeMessage();
  const todaysDate = getTodaysFormattedDate();

  return (
    <div className={styles.topBarContainer}>
      <div className={styles.welcomeContainer}>
        <span
          className={styles.greeting}
        >{`${greeting}, ${user.firstName}!`}</span>
        <span className={styles.date}>{todaysDate}</span>
      </div>

      <span className={styles.pageTitle}>{pageTitle}</span>

      <div className={styles.rightSection}>
        <div className={styles.bellWrapper}>
          <FiBell className={styles.bell} />
          {totalPending > 0 && (
            <span className={styles.badge}>
              {totalPending > 99 ? '100+' : totalPending}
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

    
          <LogOut onLogOut={logOut} />
        
      </div>
    </div>
  );
};

const navClass = ({ isActive }) =>
  `${styles.navLink} ${isActive ? styles.active : ''}`;

export default AdminTopBar;
