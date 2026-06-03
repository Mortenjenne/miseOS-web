import styles from './AdminSuggestionPage.module.css';
import { useState, useEffect } from 'react';
import { useNotification } from '../../../../context/NotificationContext';
import { useNavigate, useOutletContext } from 'react-router';
import SuggestionsTabel from '../../components/SuggestionsTable/SuggestionsTabel';
import SearchFilterBar from '../../../../components/forms/SearchFilterBar/SearchFilterBar';
import StationFilter from '../../../../components/forms/StationFilter/StationFilter';
import WeekFilter from '../../../../components/forms/WeekFilter/WeekFilter';
import dishSuggestionService from '../../services/dishSuggestionService';
import PageHeader from '../../../../components/layout/PageHeader/PageHeader';
import Card from '../../../../components/ui/Card/Card';
import TableEmptyState from '../../../../components/ui/TableEmptyState/TableEmptyState';
import LoadingSpinner from '../../../../components/ui/LoadingSpinner/LoadingSpinner';
import { createStationOptions } from '../../../../utils/formatters';
import { STATUS_OPTIONS } from '../../utils/statusOptions';

const DEFAULT_FILTER = {
  status: 'PENDING',
  search: '',
  station: 'ALL',
  week: 'ALL',
};

const AdminSuggestionPage = () => {
  const navigate = useNavigate();
  const { stations } = useOutletContext();
  const stationOptions = createStationOptions(stations);
  const [suggestions, setSuggestions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState(DEFAULT_FILTER);
  const { notify } = useNotification();

  useEffect(() => {
    const fetchSuggestions = async () => {
      try {
        const data = await dishSuggestionService.getAll({
          orderBy: 'station',
        });
        setSuggestions(data);
      } catch (error) {
        notify(
          'error',
          error.message || 'Noget gik galt ved hentning af forslag.',
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchSuggestions();
  }, []);

  const handleFilterChange = (key, value) => {
    setFilter((prev) => ({ ...prev, [key]: value }));
  };

  const handleOnView = (id) => {
    navigate(`/admin/dish-suggestions/${id}`);
  };

  const resetFilter = () => setFilter(DEFAULT_FILTER);

  const searchTerm = filter.search.trim().toLowerCase();

  const filteredSuggestions = suggestions
    .filter((s) => filter.status === 'ALL' || s.dishStatus === filter.status)
    .filter((s) => filter.station === 'ALL' || s.station.name.toUpperCase().includes(filter.station),
    )
    .filter((s) => {
      if (!searchTerm) return true;
      return (
        s.nameDA.toLowerCase().includes(searchTerm) ||
        s.createdBy.firstName.toLowerCase().includes(searchTerm) ||
        s.createdBy.lastName.toLowerCase().includes(searchTerm) ||
        String(s.targetWeek).includes(searchTerm)
      );
    })
    .filter((s) => filter.week === 'ALL' || s.targetWeek === Number(filter.week),
    );

  return (
    <div className={styles.pageContainer}>
      <PageHeader
        title="Menu forslag"
        subtitle="Godkend eller afvis, forslag til den kommende uges menu"
      />

      <Card variant="table">
        <div className={styles.cardHeader}>
          <SearchFilterBar
            filter={filter}
            onChange={handleFilterChange}
            options={STATUS_OPTIONS}
            valueKey="status"
            searchKey="search"
            placeholder="Søg på ret-navn eller uge"
            layout='row'
          />

          <div className={styles.filterGroup}>
            <StationFilter
              stationOptions={stationOptions}
              value={filter.station}
              onChange={(value) => handleFilterChange('station', value)}
            />

            <WeekFilter
              value={filter.week}
              onChange={(value) => handleFilterChange('week', value)}
            />
          </div>
        </div>
        <div className={styles.tableCount}>
          {filteredSuggestions.length} forslag
        </div>

        {isLoading ? (
          <LoadingSpinner text="Henter forslag..." inline />
        ) : (
          <>
            <SuggestionsTabel
              suggestions={filteredSuggestions}
              onView={handleOnView}
            />
            {filteredSuggestions.length === 0 && (
              <TableEmptyState
                text="Ingen forslag matcher din søgning."
                onReset={resetFilter}
              />
            )}
          </>
        )}
      </Card>
    </div>
  );
};

export default AdminSuggestionPage;
