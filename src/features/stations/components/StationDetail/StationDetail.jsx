import styles from './StationDetail.module.css';
import { FiArrowLeft } from 'react-icons/fi';
import Avatar from '../../../../components/ui/Avatar/Avatar';
import { formatDate } from '../../../../utils/dateHelpers';
import { formatUserRole } from '../../../../utils/formatters';
import { useNavigate } from 'react-router-dom';

const StationDetail = ({ station, users = [], children }) => {
  const navigate = useNavigate();

  return (
    <div className={styles.container}>
      <button className={styles.backButton} onClick={() => navigate(-1)}>
        <FiArrowLeft />
        <span>Tilbage</span>
      </button>

      <div className={styles.header}>
        <div className={styles.titleWrapper}>
          <h1 className={styles.title}>{station.name}</h1>
          <p className={styles.description}>{station.description}</p>
        </div>
      </div>

      <div className={styles.group}>
        <div className={styles.metaGrid}>
          <div className={styles.field}>
            <span className={styles.label}>Oprettet</span>
            <span className={styles.value}>
              {formatDate(station.createdAt)}
            </span>
          </div>
          <div className={styles.field}>
            <span className={styles.label}>Senest opdateret</span>
            <span className={styles.value}>
              {station.updatedAt ? formatDate(station.updatedAt) : 'Aldrig'}
            </span>
          </div>
        </div>
      </div>

      <div className={styles.group}>
        <h3 className={styles.groupLabel}>
          Tilknyttede kokke ({users.length})
        </h3>

        {users.length === 0 ? (
          <p className={styles.emptyText}>
            Ingen medarbejdere er tilknyttet dette parti endnu.
          </p>
        ) : (
          <div className={styles.userList}>
            {users.map((user) => (
              <div
                key={user.id}
                className={styles.userItem}
                onClick={() => navigate(`/admin/users/${user.id}`)}
              >
                <Avatar
                  firstName={user.firstName}
                  lastName={user.lastName}
                  size="md"
                />
                <div className={styles.userInfo}>
                  <span className={styles.userName}>
                    {user.firstName} {user.lastName}
                  </span>
                  <span className={styles.userRole}>
                    {formatUserRole(user.userRole)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {children && <div className={styles.actionsGroup}>{children}</div>}
    </div>
  );
};

export default StationDetail;
