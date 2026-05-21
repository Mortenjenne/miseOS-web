import styles from './AdminTopBar.module.css';
import { FiBell } from 'react-icons/fi';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext';
import Avatar from '../../ui/Avatar/Avatar';
import {
  getGreetingWelcomeMessage,
  getTodaysFormattedDate,
} from '../../../utils/dateHelpers';
import { formatUserRole } from '../../../utils/formatters';
import LogOut from '../../../components/layout/LogOut/LogOut';

const routeLabels = {
  '/admin/dashboard': 'Dashboard',
  '/admin/dish-suggestions': 'Ret-forslag',
  '/admin/dish-suggestions/:id': 'Ret-forslag detajler',
  '/admin/users/:id': 'Bruger detajler',
  '/admin/profile': 'Bruger profil',
  '/admin/menu-inspirations': 'Menu inspiration',
  '/admin/menus': 'Uge menuer',
};

const AdminTopBar = ({ totalPending }) => {
  const navigate = useNavigate();
  const { user, logOut } = useAuth();
  const { pathname } = useLocation();
  const pageTitle = routeLabels[pathname] || 'MiseOS';
  const greeting = getGreetingWelcomeMessage();
  const todaysDate = getTodaysFormattedDate();

  const goToProfile = () => {
    navigate('/admin/profile');
  };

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

        <div onClick={goToProfile} className={styles.profileContainer}>
          <Avatar
            firstName={user?.firstName}
            lastName={user?.lastName}
            size="md"
          />
          <div className={styles.profileInfo}>
            <span className={styles.name}>
              {user.firstName} {user.lastName}
            </span>
            <span className={styles.role}>{formatUserRole(user.userRole)}</span>
          </div>
        </div>

        <LogOut onLogOut={logOut} />
      </div>
    </div>
  );
};

export default AdminTopBar;
