import styles from './DishManagementPage.module.css';
import { useState, useEffect } from 'react';
import { useNotification } from '../../../../context/NotificationContext';
import { useLocation, useNavigate, useOutletContext } from 'react-router';
import Button from '../../../../components/ui/Button/Button';
import { FiPlusCircle } from 'react-icons/fi';
import DishesTable from '../../components/DishesTable/DishesTable';
import SearchFilterBar from '../../../../components/forms/SearchFilterBar/SearchFilterBar';
import StationFilter from '../../../../components/forms/StationFilter/StationFilter';
import WeekFilter from '../../../../components/forms/WeekFilter/WeekFilter';
import PageHeader from '../../../../components/layout/PageHeader/PageHeader';
import Card from '../../../../components/ui/Card/Card';
import TableEmptyState from '../../../../components/ui/TableEmptyState/TableEmptyState';
import LoadingSpinner from '../../../../components/ui/LoadingSpinner/LoadingSpinner';
import DishCreateForm from '../../components/DishCreateForm/DishCreateForm';
import { createStationOptions } from '../../../../utils/formatters';
import dishService from '../../services/dishService';
import { ACTIVE_OPTIONS } from '../../utils/activeOptions';

const DEFAULT_FILTER = {
  active: 'TRUE',
  search: '',
  station: 'ALL',
  week: 'ALL',
};

const DishManagementPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [prefill, setPrefill] = useState(location.state?.inspirationDish ?? null);
  const { notify } = useNotification();
  const { stations, allergens } = useOutletContext();
  const stationOptions = createStationOptions(stations);
  const [dishes, setDishes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState(DEFAULT_FILTER);
  const [showForm, setShowForm] = useState(!!prefill);

  useEffect(() => {
    if (location.state?.successMessage) {
      notify('success', location.state.successMessage);
    }
    window.history.replaceState({}, '');
  }, []);

  useEffect(() => {
    const fetchDishes = async () => {
      try {
        const data = await dishService.getAll();
        setDishes(data);
      } catch (error) {
        console.log(error);
        notify(
          'error',
          error.message || 'Noget gik galt ved hentning af retter.',
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchDishes();
  }, []);

  const handleFilterChange = (key, value) => {
    setFilter((prev) => ({ ...prev, [key]: value }));
  };

  const handleOnView = (id) => {
    navigate(`/admin/dishes/${id}`);
  };

  const handleSubmit = async (formData) => {
    try {
      const dish = await dishService.create(formData);
      setDishes((prev) => [...prev, dish]);
    } catch (error) {
      throw error;
    }
  };

  const resetFilter = () => setFilter(DEFAULT_FILTER);

  const searchTerm = filter.search.trim().toLowerCase();
  const filteredDishes = dishes
    .filter((d) => {
      if (filter.active === 'ALL') return true;
      const wantActive = filter.active === 'TRUE';
      return d.active === wantActive;
    })
    .filter((d) => {
      if (filter.station === 'ALL') return true;
      return d.station?.name?.toUpperCase().includes(filter.station);
    })
    .filter((d) => {
      if (!searchTerm) return true;
      const nameDA = d.nameDA.toLowerCase();
      const nameEN = (d.nameEN || '').toLowerCase();
      const firstName = d.createdBy.firstName.toLowerCase();
      const lastName = d.createdBy.lastName.toLowerCase();

      return (
        nameDA.includes(searchTerm) ||
        nameEN.includes(searchTerm) ||
        firstName.includes(searchTerm) ||
        lastName.includes(searchTerm)
      );
    })
    .filter((d) => {
      if (filter.week === 'ALL') return true;
      return d.originWeek === Number(filter.week);
    });

  return (
    <div className={styles.pageContainer}>
      <PageHeader
        title="Retadministration"
        subtitle="Opret og administrer retter i retbanken"
      />

      {showForm ? (
        <DishCreateForm
          prefill={prefill}
          onCancel={() => {
            setShowForm(false);
            setPrefill(null);
          }}
          onSubmit={handleSubmit}
          allergens={allergens}
        />
      ) : (
        <>
          <Card variant="table">
            <div className={styles.cardHeader}>
              <SearchFilterBar
                filter={filter}
                onChange={handleFilterChange}
                options={ACTIVE_OPTIONS}
                valueKey="active"
                searchKey="search"
                placeholder="Søg på ret-navn eller kreatør"
                layout="row"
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

                <Button
                  icon={<FiPlusCircle />}
                  name="Opret ret"
                  variant={showForm ? 'secondary' : 'primary'}
                  onClick={() => setShowForm((p) => !p)}
                />
              </div>
            </div>
            <div className={styles.tableCount}>
              {filteredDishes.length} retter
            </div>

            {isLoading ? (
              <LoadingSpinner text="Henter retter..." inline />
            ) : (
              <>
                <DishesTable dishes={filteredDishes} onView={handleOnView} />
                {filteredDishes.length === 0 && (
                  <TableEmptyState
                    text="Ingen retter matcher din søgning."
                    onReset={resetFilter}
                  />
                )}
              </>
            )}
          </Card>
        </>
      )}
    </div>
  );
};

export default DishManagementPage;
