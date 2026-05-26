import { NavLink } from 'react-router-dom';
import { FiBell, FiMenu, FiX } from 'react-icons/fi';
import { useState } from 'react';
import { useAuth } from '../../../context/AuthContext';
import Avatar from '../../ui/Avatar/Avatar';
import Logo from '../../ui/Logo/Logo';
import LogOut from '../LogOut/Logout';
import styles from './KitchenHeader.module.css';
import { formatUserRole } from '../../../utils/formatters';

const KitchenTopBar = () => {
  const { user, logOut } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const notificationCount = 2;

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className={styles.topBar}>
      <div className={styles.headerInner}>
        <div className={styles.left}>
          <Logo size="md" />
        </div>

        <button
          className={styles.burgerBtn}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <FiX /> : <FiMenu />}
        </button>
        <div
          className={`${styles.menuContainer} ${isMenuOpen ? styles.menuOpen : ''}`}
        >
          <nav className={styles.nav}>
            <NavLink
              to="/kitchen/suggestions"
              className={navClass}
              onClick={closeMenu}
            >
              Forslag
            </NavLink>
            <NavLink
              to="/kitchen/inspiration"
              className={navClass}
              onClick={closeMenu}
            >
              Inspiration
            </NavLink>
            <NavLink
              to="/kitchen/menu"
              className={navClass}
              onClick={closeMenu}
            >
              Ugemenu
            </NavLink>
            <NavLink
              to="/kitchen/requests"
              className={navClass}
              onClick={closeMenu}
            >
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

            <NavLink 
            to="/kitchen/profile" 
            className={styles.profile}
            onClick={closeMenu}
            > 
              <Avatar
                firstName={user?.firstName}
                lastName={user?.lastName}
                size="md"
              />
              <div className={styles.profileInfo}>
                <span className={styles.name}>
                  {user.firstName} {user.lastName}
                </span>
                <span className={styles.role}>
                  {formatUserRole(user.userRole)}
                </span>
              </div>
            </NavLink>

            <div className={styles.logoutWrapper}>
              <LogOut onLogOut={logOut} />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

const navClass = ({ isActive }) =>
  `${styles.navLink} ${isActive ? styles.active : ''}`;

export default KitchenTopBar;
