import styles from './TakeawayManagementPage.module.css';
import { useState, useEffect } from 'react';
import { useNotification } from '../../../../context/NotificationContext';
import { useLocation, useNavigate } from 'react-router';
import Button from '../../../../components/ui/Button/Button';
import { FiPlusCircle } from 'react-icons/fi';
import TakeawayOffersTable from '../../components/TakeawayOffersTable/TakeawayOffersTable';
import PageHeader from '../../../../components/layout/PageHeader/PageHeader';
import Card from '../../../../components/ui/Card/Card';
import TableEmptyState from '../../../../components/ui/TableEmptyState/TableEmptyState';
import LoadingSpinner from '../../../../components/ui/LoadingSpinner/LoadingSpinner';
import TakeawayOfferCreateForm from '../../components/TakeawayOfferCreateForm/TakeawayOfferCreateForm';
import takeawayOfferService from '../../services/takeawayOfferService';
import { OFFER_STATUS_OPTIONS } from '../../utils/offerStatusOptions';
import SearchFilterBar from '../../../../components/forms/SearchFilterBar/SearchFilterBar';
import { getTodayDate } from '../../../../utils/dateHelpers';
import { getTodaysDishes } from '../../utils/getTodaysDishes';
import useCurrentMenu from '../../../menus/hooks/useCurrentMenu';

const DEFAULT_FILTER = { status: 'ALL', search: '' };

const TakeawayManagementPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { notify } = useNotification();
  const [offers, setOffers] = useState([]);
  const { menu } = useCurrentMenu();
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState(DEFAULT_FILTER);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    if (location.state?.successMessage) {
      notify('success', location.state.successMessage);
    }
    window.history.replaceState({}, '');
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await takeawayOfferService.getAll({
          date: getTodayDate(),
        });
        setOffers(data);
      } catch (error) {
        notify(
          'error',
          error.message || 'Noget gik galt ved hentning af tilbud.',
        );
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleSubmit = async (formData) => {
    try {
      const offer = await takeawayOfferService.create(formData);
      setOffers((prev) => [...prev, offer]);
      setShowForm(false);
    } catch (error) {
      throw error;
    }
  };

  const handleOnView = (id) => {
    navigate(`/admin/takeaway/${id}`);
  };

  const handleFilterChange = (key, value) => {
    setFilter((prev) => ({ ...prev, [key]: value }));
  };

  const resetFilter = () => {
    setFilter(DEFAULT_FILTER);
  };

  const searchTerm = filter.search.trim().toLowerCase();
  const filteredOffers = offers
    .filter((o) => {
      if (filter.status === 'ALL') return true;
      if (filter.status === 'ENABLED') return o.enabled && !o.soldOut;
      if (filter.status === 'DISABLED') return !o.enabled && !o.soldOut;
      if (filter.status === 'SOLD_OUT') return o.soldOut;
      return true;
    })
    .filter(
      (o) => !searchTerm || o.dish.nameDA.toLowerCase().includes(searchTerm),
    );

  const todaysDishes = menu ? getTodaysDishes(menu.menuSlots) : [];

  return (
    <div className={styles.pageContainer}>
      <PageHeader
        title="Takeaway-tilbud"
        subtitle="Opret og administrer dagens takeaway-tilbud"
      />

      {showForm && (
        <TakeawayOfferCreateForm
          dishes={todaysDishes}
          onSubmit={handleSubmit}
          onCancel={() => setShowForm(false)}
        />
      )}

      <Card variant="table">
        <div className={styles.cardHeader}>
          <SearchFilterBar
            filter={filter}
            onChange={handleFilterChange}
            options={OFFER_STATUS_OPTIONS}
            valueKey="status"
            searchKey="search"
            placeholder="Søg på ret-navn"
            layout="row"
          />
          <div className={styles.filterGroup}>
            <Button
              icon={<FiPlusCircle />}
              name="Nyt tilbud"
              variant={showForm ? 'secondary' : 'primary'}
              onClick={() => setShowForm((p) => !p)}
            />
          </div>
        </div>

        <div className={styles.tableCount}>{filteredOffers.length} tilbud</div>

        {isLoading ? (
          <LoadingSpinner text="Henter tilbud..." inline />
        ) : (
          <>
            <TakeawayOffersTable
              offers={filteredOffers}
              onView={handleOnView}
            />
            {filteredOffers.length === 0 && (
              <TableEmptyState
                text="Ingen tilbud matcher din søgning."
                onReset={resetFilter}
              />
            )}
          </>
        )}
      </Card>
    </div>
  );
};

export default TakeawayManagementPage;
