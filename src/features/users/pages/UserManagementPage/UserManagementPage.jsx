import { useEffect, useState } from 'react';
import styles from './UserManagementPage.module.css';
import PageHeader from '../../../../components/layout/PageHeader/PageHeader';
import { useNotification } from '../../../../context/NotificationContext';
import { useNavigate } from 'react-router';
import userService from '../../services/userService';
import Card from '../../../../components/ui/Card/Card';
import UsersTable from '../../components/UsersTable/UsersTable';
import StationFilter from '../../../../components/forms/StationFilter/StationFilter';
import { FiSearch } from 'react-icons/fi';

const UserManagementPage = () => {
  const navigate = useNavigate();
  const { notify } = useNotification();
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [filter, setFilter] = useState({
    search: '',
    station: 'ALL',
  });

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setIsLoading(true);
        const data = await userService.getAll();
        setUsers(data);
      } catch (error) {
        notitfy(
          'error',
          error.message || 'Noget gik galt ved henting af brugerene',
        );
      } finally {
        setIsLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const handleOnView = (id) => {
    navigate(`/admin/users/${id}`);
  };

  const handleFilterChange = (key, value) => {
    setFilter((prev) => ({ ...prev, [key]: value }));
  };

  const filteredUsers = users
    .filter((u) => {
      const search = filter.search.toLowerCase();

      const fullName = `${u.firstName} ${u.lastName}`.toLowerCase();

      return (
        fullName.includes(search) ||
        u.email.toLowerCase().includes(search) ||
        u.userRole.toLowerCase().includes(search)
      );
    })
    .filter(
      (u) =>
        filter.station === 'ALL' ||
        u.station?.name?.toUpperCase().includes(filter.station),
    );

  if (isLoading) return <p className={styles.loading}>Henter forslag...</p>;

  return (
    <div className={styles.pageContainer}>
      <PageHeader
        title="Brugeradministration"
        subtitle="Administrer brugere, roller og stationstilknytninger"
      />

      <Card variant="table">
        <div className={styles.cardHeader}>
          <div className={styles.searchWrapper}>
            <FiSearch className={styles.searchIcon} />
            <input
              type="text"
              placeholder="Søg efter navn, email eller rolle"
              value={filter.search}
              onChange={(e) => handleFilterChange('search', e.target.value)}
              className={styles.searchInput}
            />
          </div>

          <div className={styles.filterGroup}>
            <StationFilter
              value={filter.station}
              onChange={(value) => handleFilterChange('station', value)}
            />
          </div>
        </div>
        <div className={styles.tableCount}>{users.length} brugere</div>

        <UsersTable users={filteredUsers} onView={handleOnView} />
        {filteredUsers.length === 0 && (
          <div className={styles.empty}>Ingen brugere matcher dit filter.</div>
        )}
      </Card>
    </div>
  );
};

export default UserManagementPage;
