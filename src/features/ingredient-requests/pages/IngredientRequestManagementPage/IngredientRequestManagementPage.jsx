import styles from './IngredientRequestManagementPage.module.css';
import { useState, useEffect } from 'react';
import { useNotification } from '../../../../context/NotificationContext';
import { useNavigate, useOutletContext } from 'react-router';
import IngredientRequestsTable from '../../components/IngredientRequestsTable/IngredientRequestsTable';
import SearchFilterBar from '../../../../components/forms/SearchFilterBar/SearchFilterBar';
import StationFilter from '../../../../components/forms/StationFilter/StationFilter';
import PageHeader from '../../../../components/layout/PageHeader/PageHeader';
import Card from '../../../../components/ui/Card/Card';
import TableEmptyState from '../../../../components/ui/TableEmptyState/TableEmptyState';
import LoadingSpinner from '../../../../components/ui/LoadingSpinner/LoadingSpinner';
import ingredientRequestService from '../../services/ingredientRequestService';
import { createStationOptions } from '../../../../utils/formatters';
import { STATUS_OPTIONS } from '../../utils/statusOptions';

const DEFAULT_FILTER = {
  status: 'PENDING',
  search: '',
  station: 'ALL',
};

const IngredientRequestManagementPage = () => {
  const navigate = useNavigate();
  const { stations } = useOutletContext();
  const stationOptions = createStationOptions(stations);
  const [requests, setRequests] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState(DEFAULT_FILTER);
  const { notify } = useNotification();

  useEffect(() => {
    const fetchRequests = async () => {
      setIsLoading(true);
      try {
        const data = await ingredientRequestService.getAll();
        setRequests(data);
      } catch (error) {
        notify('error', error.message || 'Kunne ikke hente anmodninger.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchRequests();
  }, []);

  const handleFilterChange = (key, value) => {
    setFilter((prev) => ({ ...prev, [key]: value }));
  };

  const handleOnView = (id) => {
    navigate(`/admin/ingredient-requests/${id}`);
  };

  const resetFilter = () => setFilter(DEFAULT_FILTER);

  const searchTerm = filter.search.trim().toLowerCase();

  const filteredRequests = requests
    .filter((r) => filter.status === 'ALL' || r.status === filter.status)
    .filter(
      (r) =>
        filter.station === 'ALL' ||
        r.station?.name?.toUpperCase() === filter.station,
    )
    .filter((r) => {
      if (!searchTerm) return true;
      return (
        r.name.toLowerCase().includes(searchTerm) ||
        r.requestedBy?.firstName?.toLowerCase().includes(searchTerm) ||
        r.requestedBy?.lastName?.toLowerCase().includes(searchTerm)
      );
    })
    .sort((a, b) => new Date(a.deliveryDate) - new Date(b.deliveryDate));

  return (
    <div className={styles.pageContainer}>
      <PageHeader
        title="Vareanmodninger"
        subtitle="Oversigt over indsendte vareanmodninger"
      />

      <Card variant="table">
        <div className={styles.cardHeader}>
          <SearchFilterBar
            filter={filter}
            onChange={handleFilterChange}
            options={STATUS_OPTIONS}
            valueKey="status"
            searchKey="search"
            placeholder="Søg på ingrediens eller navn"
            layout="row"
          />
          <div className={styles.filterGroup}>
            <StationFilter
              stationOptions={stationOptions}
              value={filter.station}
              onChange={(value) => handleFilterChange('station', value)}
            />
          </div>
        </div>

        <div className={styles.tableCount}>
          {filteredRequests.length} anmodninger
        </div>

        {isLoading ? (
          <LoadingSpinner text="Henter anmodninger..." inline />
        ) : (
          <>
            <IngredientRequestsTable
              requests={filteredRequests}
              onView={handleOnView}
            />
            {filteredRequests.length === 0 && (
              <TableEmptyState
                text="Ingen anmodninger matcher din søgning."
                onReset={resetFilter}
              />
            )}
          </>
        )}
      </Card>
    </div>
  );
};

export default IngredientRequestManagementPage;
