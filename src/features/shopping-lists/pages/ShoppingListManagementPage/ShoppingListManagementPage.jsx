import styles from './ShoppingListManagementPage.module.css';
import { STATUS_OPTIONS } from '../../utils/statusOptions';
import { useNotification } from '../../../../context/NotificationContext';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { FiPlusCircle } from 'react-icons/fi';
import { formatDate, getWeekAndYearFromDate} from '../../../../utils/dateHelpers';
import shoppingListService from '../../services/shoppingListService';
import Card from '../../../../components/ui/Card/Card';
import Modal from '../../../../components/ui/Modal/Modal';
import PageHeader from '../../../../components/layout/PageHeader/PageHeader';
import TableEmptyState from '../../../../components/ui/TableEmptyState/TableEmptyState';
import LoadingSpinner from '../../../../components/ui/LoadingSpinner/LoadingSpinner';
import Button from '../../../../components/ui/Button/Button';
import SearchFilterBar from '../../../../components/forms/SearchFilterBar/SearchFilterBar';
import ShoppingListsTable from '../../components/ShoppingListsTable/ShoppingListsTable';
import GenerateShoppingListForm from '../../components/GenerateShoppingListForm/GenerateShoppingListForm';

const DEFAULT_FILTER = {
  status: 'DRAFT',
  search: '',
};

const ShoppingListManagementPage = () => {
  const { notify } = useNotification();
  const navigate = useNavigate();
  const [lists, setLists] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState(DEFAULT_FILTER);

  useEffect(() => {
    const fetchShoppingLists = async () => {
      try {
        const data = await shoppingListService.getAll();
        setLists(data);
      } catch (error) {
        notify('error', error.message || 'Kunne ikke hente indkøbslister');
      } finally {
        setIsLoading(false);
      }
    };

    fetchShoppingLists();
  }, []);

  const handleGenerate = async (payLoad) => {
    const data = await shoppingListService.create(payLoad);
    setLists((prev) => [data, ...prev]);
    setShowForm(false);
  };

  const handleOnView = (id) => {
    navigate(`/admin/shopping-lists/${id}`);
  };

  const handleFilterChange = (key, value) => {
    setFilter((prev) => ({ ...prev, [key]: value }));
  };

  const resetFilter = () => setFilter(DEFAULT_FILTER);

  const searchTerm = filter.search.trim().toLowerCase();

  const filteredLists = lists
    .filter((l) => filter.status === 'ALL' || l.status === filter.status)
    .filter((l) => {
      if (!searchTerm) return true;
      const { week, year } = getWeekAndYearFromDate(l.deliveryDate);

      const searchable = [
        String(l.deliveryDate),
        formatDate(l.deliveryDate),
        `uge ${week}`,
        `uge${week}`,
        String(year),
        `${l.createdBy.firstName} ${l.createdBy.lastName}`,
      ]
        .join(' ')
        .toLowerCase();

      return searchable.includes(searchTerm);
    })
    .sort((a, b) => new Date(a.deliveryDate) - new Date(b.deliveryDate));

  return (
    <div className={styles.pageContainer}>
      <PageHeader
        title="Indkøbslister"
        subtitle="Opret og administrer indkøbslister"
      />
      <Card variant="table">
        <div className={styles.cardHeader}>
          <div className={styles.filterGroup}>
            <SearchFilterBar
              filter={filter}
              onChange={handleFilterChange}
              options={STATUS_OPTIONS}
              valueKey="status"
              searchKey="search"
              placeholder="Søg på dag/uge/år"
              layout="row"
            />

            <Button
              icon={<FiPlusCircle />}
              name="Generer indkøbsliste"
              variant={showForm ? 'secondary' : 'primary'}
              onClick={() => setShowForm((p) => !p)}
            />
          </div>
        </div>
        <div className={styles.tableCount}>
          {filteredLists.length} indkøbslister
        </div>

        {isLoading ? (
          <LoadingSpinner text="Henter indkøbslister..." inline />
        ) : (
          <>
            <ShoppingListsTable lists={filteredLists} onView={handleOnView} />
            {filteredLists.length === 0 && (
              <TableEmptyState
                text="Ingen indkøbslister matcher din søgning."
                onReset={resetFilter}
              />
            )}
          </>
        )}
      </Card>
      {showForm && (
        <Modal
          onClose={() => setShowForm(false)}
          className={styles.generateModal}
        >
          <GenerateShoppingListForm
            onCancel={() => setShowForm(false)}
            onSubmit={handleGenerate}
          />
        </Modal>
      )}
    </div>
  );
};

export default ShoppingListManagementPage;
