import styles from './StationManagementPage.module.css';
import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { useNotification } from '../../../../context/NotificationContext';
import stationService from '../../services/stationService';
import PageHeader from '../../../../components/layout/PageHeader/PageHeader';
import Card from '../../../../components/ui/Card/Card';
import Button from '../../../../components/ui/Button/Button';
import { FiPlusCircle } from 'react-icons/fi';
import StationsTable from '../../components/StationsTable/StationsTable';
import StationCreateForm from '../../components/StationCreateForm/StationCreateForm';
import TableSearch from '../../../../components/forms/TableSearch/TableSearch';
import TableEmptyState from '../../../../components/ui/TableEmptyState/TableEmptyState';
import LoadingSpinner from '../../../../components/ui/LoadingSpinner/LoadingSpinner';

const StationManagementPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [stations, setStations] = useState([]);
  const { notify } = useNotification();
  const [isLoading, setIsLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    if (location.state?.successMessage) {
      notify('success', location.state.successMessage);
      window.history.replaceState({}, '');
    }
  }, []);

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

  const handleOnView = (id) => {
    navigate(`/admin/stations/${id}`);
  };

  const filteredStations = stations.length
    ? stations.filter((s) =>
        s.name.toLowerCase().includes(search.toLowerCase()),
      )
    : [];

  const handleSubmit = async (formData) => {
    try {
      const data = await stationService.create(formData);
      setStations((prev) => [...prev, data]);
      setShowForm(false);
      notify('success', `${data.name} blev oprettet.`);
    } catch (error) {
      throw error;
    }
  };

  return (
    <div className={styles.pageContainer}>
      <PageHeader
        title="Stationsadministration"
        subtitle="Opret og administrer køkkenstationer"
      />

      {showForm && (
        <Card cols={6} variant="flat">
          <StationCreateForm
            onSubmit={handleSubmit}
            onCancel={() => setShowForm(false)}
          />
        </Card>
      )}

      <Card variant="table">
        <div className={styles.cardHeader}>
          <TableSearch
            value={search}
            onChange={setSearch}
            placeholder="Søg efter stations navn"
          />

          <Button
            icon={<FiPlusCircle />}
            name="Opret station"
            variant={showForm ? 'secondary' : 'primary'}
            onClick={() => setShowForm((p) => !p)}
          />
        </div>

        <div className={styles.tableCount}>
          Viser {filteredStations.length}{' '}
          {filteredStations.length === 1 ? 'station' : 'stationer'}
          {filteredStations.length !== stations.length &&
            ` (ud af ${stations.length})`}
        </div>

        {isLoading || !stations ? (
          <LoadingSpinner text="Henter stationer..." inline />
        ) : (
          <>
            <StationsTable stations={filteredStations} onView={handleOnView} />
            {filteredStations.length === 0 && (
              <TableEmptyState
                text="Ingen stationer matcher din søgning."
                onReset={() => setSearch('')}
              />
            )}
          </>
        )}
      </Card>
    </div>
  );
};

export default StationManagementPage;
