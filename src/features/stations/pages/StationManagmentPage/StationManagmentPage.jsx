import { useState, useEffect } from 'react';
import styles from './StationManagmentPage.module.css';
import { useNotification } from '../../../../context/NotificationContext';
import stationService from '../../services/stationService';
import PageHeader from '../../../../components/layout/PageHeader/PageHeader';
import Card from '../../../../components/ui/Card/Card';
import { FiSearch } from 'react-icons/fi';
import StationsTable from '../../components/StationsTable/StationsTable';
import StationCreateForm from '../../components/StationCreateForm/StationCreateForm';
import { useNavigate } from 'react-router';

const StationManagmentPage = () => {
  const navigate = useNavigate();
  const [stations, setStations] = useState([]);
  const { notify } = useNotification();
  const [isLoading, setIsLoading] = useState(false);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchStations = async () => {
      try {
        setIsLoading(true);
        const data = await stationService.getAllWithStats();
        setStations(data);
      } catch (error) {
        notify(
          'error',
          error.message || 'Noget gik galt ved hentning af stationer',
        );
      } finally {
        setIsLoading(false);
      }
    };
    fetchStations();
  }, []);

  console.log(stations)

    const handleOnView = (id) => {
    navigate(`/admin/stations/${id}`);
  };

  const filteredStations = stations.length
  ? stations.filter((s) =>
      s.name.toLowerCase().includes(search.toLowerCase())
    )
  : [];

  return (
    <div className={styles.pageContainer}>
      <PageHeader
        title="Stationsadministration"
        subtitle="Opret og administrer køkkenstationer"
      />

      <Card variant="table">
        <div className={styles.cardHeader}>
          <div className={styles.searchWrapper}>
            <FiSearch className={styles.searchIcon} />
            <input
              type="text"
              placeholder="Søg efter stations navn"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className={styles.searchInput}
            />
          </div>
        </div>

        <div className={styles.tableCount}>
          Viser {filteredStations.length}{' '}
          {filteredStations.length === 1 ? 'station' : 'stationer'}
          {filteredStations.length !== stations.length &&
            ` (ud af ${stations.length})`}
        </div>

        <StationsTable stations={filteredStations} onView={handleOnView} />
        {filteredStations.length === 0 && (
          <div className={styles.empty}>
            Ingen stationer matcher dit filter.
          </div>
        )}
      </Card>

      <Card cols={6} variant='flat'>
        <StationCreateForm />
      </Card>
    </div>
  );
};

export default StationManagmentPage;
