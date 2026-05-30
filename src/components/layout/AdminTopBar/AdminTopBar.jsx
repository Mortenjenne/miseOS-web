import styles from './AdminTopBar.module.css';
import { FiBell } from 'react-icons/fi';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext';
import { useState, useRef, useEffect } from 'react';
import Avatar from '../../ui/Avatar/Avatar';
import {
  getGreetingWelcomeMessage,
  getTodaysFormattedDate,
} from '../../../utils/dateHelpers';
import { formatUserRole } from '../../../utils/formatters';
import LogOut from '../../../components/layout/LogOut/LogOut';

const routeLabels = [
  { route: '/admin/dashboard', label: 'Dashboard' },
  { route: '/admin/dish-suggestions', label: 'Ret-forslag' },
  { route: '/admin/ingredient-requests', label: 'Vareanmodninger' },
  { route: '/admin/menu-inspirations', label: 'Menu inspiration' },
  { route: '/admin/menus', label: 'Ugemenuer' },
  { route: '/admin/dishes', label: 'Retter' },
  { route: '/admin/users', label: 'Brugere' },
  { route: '/admin/profile', label: 'Profil' },
  { route: '/admin/stations', label: 'Stationer' },
  { route: '/admin/allergens', label: 'Allergener' },
  { route: '/admin/shopping-lists', label: 'Indkøbsliste' },
];

const AdminTopBar = ({ snapshot }) => {
  const navigate = useNavigate();
  const { user, logOut } = useAuth();
  const { pathname } = useLocation();
  const [showBell, setShowBell] = useState(false);
  const bellRef = useRef(null);
  const greeting = getGreetingWelcomeMessage();
  const todaysDate = getTodaysFormattedDate();
  const pageTitle =
    routeLabels.find((r) => pathname.startsWith(r.route))?.label ?? 'MiseOS';

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (bellRef.current && !bellRef.current.contains(e.target)) {
        setShowBell(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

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
        <div className={styles.bellWrapper} ref={bellRef}>
          <button
            className={styles.bellBtn}
            onClick={() => setShowBell((p) => !p)}
          >
            <FiBell className={styles.bell} />
            {snapshot?.totalPending > 0 && (
              <span className={styles.badge}>
                {snapshot.totalPending > 99 ? '99+' : snapshot.totalPending}
              </span>
            )}
          </button>

          {showBell && (
            <div className={styles.bellDropdown}>
              {!snapshot?.totalPending ? (
                <p className={styles.bellEmpty}>Ingen afventende opgaver</p>
              ) : (
                <>
                  {snapshot?.pendingIngredientRequests > 0 && (
                    <button
                      className={styles.bellItem}
                      onClick={() => {
                        navigate('/admin/ingredient-requests');
                        setShowBell(false);
                      }}
                    >
                      <span className={styles.bellCount}>
                        {snapshot.pendingIngredientRequests}
                      </span>
                      vareanmodninger afventer
                    </button>
                  )}
                  {snapshot?.pendingDishSuggestions > 0 && (
                    <button
                      className={styles.bellItem}
                      onClick={() => {
                        navigate('/admin/dish-suggestions');
                        setShowBell(false);
                      }}
                    >
                      <span className={styles.bellCount}>
                        {snapshot.pendingDishSuggestions}
                      </span>
                      ret-forslag afventer
                    </button>
                  )}
                </>
              )}
            </div>
          )}
        </div>

        <div
          onClick={() => navigate('/admin/profile')}
          className={styles.profileContainer}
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
            <span className={styles.role}>{formatUserRole(user.userRole)}</span>
          </div>
        </div>

        <LogOut onLogOut={logOut} />
      </div>
    </div>
  );
};

export default AdminTopBar;
