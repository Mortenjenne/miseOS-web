import { NavLink } from 'react-router-dom';
import styles from './RouteSelect.module.css';
import {
  FiGrid,
  FiZap,
  FiCompass,
  FiLayers,
  FiUsers,
  FiCalendar,
  FiClipboard,
  FiShoppingCart,
  FiAlertTriangle,
  FiPackage,
  FiHome,
  FiFileText,
  FiMapPin,
} from 'react-icons/fi';

const RouteSelect = () => {
  return (
    <div className={styles.routeContainer}>

      <Route to="/dashboard" title="Dashboard" Icon={FiGrid} />

      <div className={styles.routesHeader}>
        <h4>Menu og Mad</h4>
      </div>
      <Route to="/dish-suggestions" title="Forslag" Icon={FiZap} />
      <Route
        to="/menu-inspirations"
        title="Inspiration"
        Icon={FiCompass}
      />
      <Route to="/dishes" title="Retter" Icon={FiLayers} />
      <Route to="/menus" title="Ugemenuer" Icon={FiCalendar} />

      <div className={styles.routesHeader}>
        <h4>Indkøb</h4>
      </div>
      <Route
        to="/ingredient-requests"
        title="Vareanmodninger"
        Icon={FiClipboard}
      />
      <Route to="/shopping-list" title="Indkøbsliste" Icon={FiShoppingCart} />

      <div className={styles.routesHeader}>
        <h4>Takeaway</h4>
      </div>
      <Route to="/takeaway" title="Takeaway-tilbud" Icon={FiPackage} />
      <Route to="/takeaway-orders" title="Takeaway-ordrer" Icon={FiFileText} />

      <div className={styles.routesHeader}>
        <h4>System</h4>
      </div>
      <Route to="/users" title="Brugere" Icon={FiUsers} />
      <Route to="/stations" title="Stationer" Icon={FiMapPin} />
      <Route to="/allergens" title="Allergener" Icon={FiAlertTriangle} />
    </div>
  );
};

const Route = ({ to, Icon, title }) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `${styles.routeItem} ${isActive ? styles.active : ''}`
      }
    >
      <Icon />
      <span>{title}</span>
    </NavLink>
  );
};

export default RouteSelect;
