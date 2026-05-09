import { NavLink } from 'react-router-dom';
import { FiBell, FiUser } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import Logo from '../common/Logo/Logo';
import styles from './KitchenTopBar.module.css';

const roleTranslations = {
  HEAD_CHEF: 'Køkkenchef',
  SOUS_CHEF: 'Souschef',
  LINE_COOK: 'Kok',
};

const KitchenTopBar = () => {
  const { user } = useAuth();
  const initials = `${user.firstName.charAt(0)}${user.lastName.charAt(0)}`;
  const roleLabel = roleTranslations[user.userRole] || role;
  const notificationCount = 2;

  return (
    <header className={styles.topBar}>
      <div className={styles.left}>
        <Logo size="md" />
      </div>

      <nav className={styles.nav}>
        <NavLink to="/kitchen/suggestions" className={navClass}>
          Forslag
        </NavLink>
        <NavLink to="/kitchen/inspiration" className={navClass}>
          Inspiration
        </NavLink>
        <NavLink to="/kitchen/menu" className={navClass}>
          Ugemenu
        </NavLink>
        <NavLink to="/kitchen/requests" className={navClass}>
          Vareanmodninger
        </NavLink>
      </nav>

      <div className={styles.right}>
        <div className={styles.bellWrapper}>
          <FiBell className={styles.bell} />
          {notificationCount > 0 && (
            <span className={styles.badge}>
              {notificationCount > 9 ? '9+' : notificationCount}
            </span>
          )}
        </div>

        <NavLink to="/kitchen/profile" className={styles.profile}>
          <div className={styles.avatar}>{initials}</div>
          <div className={styles.profileInfo}>
            <span className={styles.name}>
              {user.firstName} {user.lastName}
            </span>
            <span className={styles.role}>{roleLabel}</span>
          </div>
        </NavLink>
      </div>
    </header>
  );
};

const navClass = ({ isActive }) =>
  `${styles.navLink} ${isActive ? styles.active : ''}`;

export default KitchenTopBar;
