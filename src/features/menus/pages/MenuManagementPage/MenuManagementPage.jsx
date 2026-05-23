import styles from './MenuManagementPage.module.css';
import { useState, useEffect } from 'react';
import { useNotification } from '../../../../context/NotificationContext';
import { useLocation, useNavigate, useOutletContext } from 'react-router';
import Button from '../../../../components/ui/Button/Button';
import { FiPlusCircle } from 'react-icons/fi';
import MenusTable from '../../components/MenusTable/MenusTable';
import TableSearch from '../../../../components/forms/TableSearch/TableSearch';
import PageHeader from '../../../../components/layout/PageHeader/PageHeader';
import Card from '../../../../components/ui/Card/Card';
import TableEmptyState from '../../../../components/ui/TableEmptyState/TableEmptyState';
import LoadingSpinner from '../../../../components/ui/LoadingSpinner/LoadingSpinner';
import MenuCreateForm from '../../components/MenuCreateForm/MenuCreateForm';
import MenuCreateModal from '../../components/MenuCreateModal/MenuCreateModal';
import menuService from '../../services/menuService';
import SearchFilterBar from '../../../../components/forms/SearchFilterBar/SearchFilterBar';
import { STATUS_OPTIONS } from '../../utils/statusOptions';

const DEFAULT_FILTER = {
  status: 'ALL',
  search: '',
};

const MenuManagementPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { notify } = useNotification();
  const [menus, setMenus] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState(DEFAULT_FILTER);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    if (location.state?.successMessage) {
      notify('success', location.state.successMessage);
      window.history.replaceState({}, '');
    }
  }, []);

  useEffect(() => {
    const fetchMenus = async () => {
      try {
        const data = await menuService.getAll();
        setMenus(data);
      } catch (error) {
        console.log(error);
        notify(
          'error',
          error.message || 'Noget gik galt ved hentning af menuer.',
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchMenus();
  }, []);

  const handleFilterChange = (key, value) => {
    setFilter((prev) => ({ ...prev, [key]: value }));
  };

  const handleOnView = (id) => {
    navigate(`/admin/menus/${id}`);
  };

  const handleSubmit = async (formData) => {
    try {
      const menu = await menuService.create(formData);
      setMenus((prev) => [...prev, menu]);
    } catch (error) {
      throw error;
    }
  };

  const resetFilter = () => setFilter(DEFAULT_FILTER);

  const searchTerm = filter.search.trim().toLowerCase();
  const filteredMenus = menus
    .filter((m) => filter.status === 'ALL' || m.menuStatus === filter.status)
    .filter((m) => {
      if (!searchTerm) return true;
      return (
        String(m.weekNumber).includes(searchTerm) ||
        String(m.year).includes(searchTerm)
      );
    });

  return (
    <div className={styles.pageContainer}>
      <PageHeader
        title="Menuadministration"
        subtitle="Opret og administrer menuer"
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
              name="Opret menu"
              variant={showForm ? 'secondary' : 'primary'}
              onClick={() => setShowForm((p) => !p)}
            />
          </div>
        </div>
        <div className={styles.tableCount}>{filteredMenus.length} menuer</div>

        {isLoading ? (
          <LoadingSpinner text="Henter menuer..." inline />
        ) : (
          <>
            <MenusTable menus={filteredMenus} onView={handleOnView} />
            {filteredMenus.length === 0 && (
              <TableEmptyState
                text="Ingen menuer matcher din søgning."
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

export default MenuManagementPage;
