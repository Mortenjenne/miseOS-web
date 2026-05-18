import styles from './UserDetail.module.css';
import { FiArrowLeft } from 'react-icons/fi';
import Avatar from '../../../../components/ui/Avatar/Avatar';
import { formatDate } from '../../../../utils/dateHelpers';
import {
  formatStationName,
  formatUserRole,
} from '../../../../utils/formatters';
import { useNavigate } from 'react-router';

const UserDetail = ({ user, children }) => {
  const navigate = useNavigate();

  return (
    <div className={styles.container}>
      <button className={styles.backButton} onClick={() => navigate(-1)}>
        <FiArrowLeft />
        <span>Tilbage</span>
      </button>

      <div className={styles.header}>
        <Avatar
          firstName={user?.firstName.charAt(0)}
          lastName={user?.lastName.charAt(0)}
          size="lg"
        />
        <div className={styles.titleWrapper}>
          <h1 className={styles.title}>
            {user.firstName} {user.lastName}
          </h1>
          <span className={styles.roleBadge}>
            {formatUserRole(user.userRole)}
          </span>
        </div>
      </div>

      <div className={styles.group}>
        <h3 className={styles.groupLabel}>Brugerinformation</h3>
        <div className={styles.metaGrid}>
          <div className={styles.field}>
            <span className={styles.label}>Email</span>
            <span className={styles.value}>{user.email}</span>
          </div>
          <div className={styles.field}>
            <span className={styles.label}>Rolle</span>
            <span className={styles.value}>
              {formatUserRole(user.userRole)}
            </span>
          </div>
          <div className={styles.field}>
            <span className={styles.label}>Station</span>
            <span className={styles.value}>
              {formatStationName(user.station?.name)}
            </span>
          </div>
          <div className={styles.field}>
            <span className={styles.label}>Oprettet</span>
            <span className={styles.value}>{formatDate(user.createdAt)}</span>
          </div>
        </div>
      </div>

      {children && <div className={styles.actionsGroup}>{children}</div>}
    </div>
  );
};

export default UserDetail;
