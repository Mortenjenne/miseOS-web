import { Link, NavLink } from 'react-router-dom';
import styles from './Header.module.css';
import Logo from '../../common/Logo/Logo';

const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.logoContainer}>
        <Link to="/">
          <Logo size="md" />
        </Link>
      </div>

      <nav className={styles.nav}>
        <NavLink
          to="/menu"
          className={({ isActive }) =>
            isActive ? styles.activeLink : styles.link
          }
        >
          Menu
        </NavLink>

        <NavLink
          to="/takeaway"
          className={({ isActive }) =>
            isActive ? styles.activeLink : styles.link
          }
        >
          TakeAway
        </NavLink>
      </nav>

      <div className={styles.actions}>
        <Link to="/login" className={styles.signInBtn}>
          Log ind
        </Link>
      </div>
    </header>
  );
};

export default Header;
