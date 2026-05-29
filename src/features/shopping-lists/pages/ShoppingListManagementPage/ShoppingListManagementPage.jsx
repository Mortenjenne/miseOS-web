import styles from './ShoppingListManagementPage.module.css';
import { STATUS_OPTIONS } from '../../utils/statusOptions';
import { useNotification } from '../../../../context/NotificationContext';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import shoppingListService from '../../services/shoppingListService';

const ShoppingListManagementPage = () => {
  const { notify } = useNotification();
  const navigate = useNavigate();

  const [lists, setLists] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [statusFilter, setStatusFilter] = useState('DRAFT');

  useEffect(() => {
    const fetchShoppingLists = async () => {
      try {
        const data = shoppingListService.getAll();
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
  }

  const filteredLists = lists
    .filter((l) => !statusFilter || l.status === statusFilter)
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
              placeholder="Søg på uge eller år"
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
        <div className={styles.tableCount}>{filteredLists.length} menuer</div>

        {isLoading ? (
          <LoadingSpinner text="Henter indkøbslister..." inline />
        ) : (
          <>
            <MenusTable menus={filteredLists} onView={handleOnView} />
            {filteredMenus.length === 0 && (
              <TableEmptyState
                text="Ingen indkøbslister matcher din søgning."
                onReset={resetFilter}
              />
            )}
          </>
        )}
      </Card>
      {showForm && (
        <MenuCreateModal onClose={() => setShowForm(false)}>
          <MenuCreateForm
            onCancel={() => setShowForm(false)}
            onSubmit={handleSubmit}
          />
        </MenuCreateModal>
      )}
    </div>
  );
};

export default ShoppingListManagementPage;
