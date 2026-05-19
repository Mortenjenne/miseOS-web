import { useEffect, useState } from 'react';
import styles from './UserManagementPage.module.css';
import PageHeader from '../../../../components/layout/PageHeader/PageHeader';
import { useNotification } from '../../../../context/NotificationContext';
import { useLocation, useNavigate, useOutletContext } from 'react-router';
import userService from '../../services/userService';
import Card from '../../../../components/ui/Card/Card';
import UsersTable from '../../components/UsersTable/UsersTable';
import StationFilter from '../../../../components/forms/StationFilter/StationFilter';
import RoleFilter from '../../../../components/forms/RoleFilter/RoleFilter';
import { createStationOptions } from '../../../../utils/formatters';
import { FiSearch } from 'react-icons/fi';

const UserManagementPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { notify } = useNotification();
  const [users, setUsers] = useState([]);
  const { stations } = useOutletContext();
  const stationOptions = createStationOptions(stations);
  const [isLoading, setIsLoading] = useState(false);
  const [filter, setFilter] = useState({
    search: '',
    station: 'ALL',
    role: 'ALL',
  });

  useEffect(() => {
    if (location.state?.successMessage) {
      notify('success', location.state.successMessage);
      window.history.replaceState({}, '');
    }
  }, []);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setIsLoading(true);
        const data = await userService.getAll();
        setUsers(data);
      } catch (error) {
        notify(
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
        fullName.includes(search) || u.email.toLowerCase().includes(search)
      );
    })
    .filter(
      (u) =>
        filter.station === 'ALL' ||
        u.station?.name?.toUpperCase().includes(filter.station),
    )
    .filter((u) => filter.role === 'ALL' || u.userRole === filter.role);

  if (isLoading) return <p className={styles.loading}>Henter brugere...</p>;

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
              placeholder="Søg efter navn eller email"
              value={filter.search}
              onChange={(e) => handleFilterChange('search', e.target.value)}
              className={styles.searchInput}
            />
          </div>

          <div className={styles.filterGroup}>
            <StationFilter
              stationOptions={stationOptions}
              value={filter.station}
              onChange={(value) => handleFilterChange('station', value)}
            />

            <RoleFilter
              value={filter.role}
              onChange={(value) => handleFilterChange('role', value)}
            />
          </div>
        </div>

        <div className={styles.tableCount}>
          Viser {filteredUsers.length}{' '}
          {filteredUsers.length === 1 ? 'bruger' : 'brugere'}
          {filteredUsers.length !== users.length && ` (ud af ${users.length})`}
        </div>

        <UsersTable users={filteredUsers} onView={handleOnView} />
        {filteredUsers.length === 0 && (
          <div className={styles.empty}>Ingen brugere matcher dit filter.</div>
        )}
      </Card>
    </div>
  );
};

export default UserManagementPage;
