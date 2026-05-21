import styles from './AllergenManagementPage.module.css';
import PageHeader from '../../../../components/layout/PageHeader/PageHeader';
import Card from '../../../../components/ui/Card/Card';
import { FiSearch, FiX } from 'react-icons/fi';
import { FiPlusCircle } from 'react-icons/fi';
import AllergensTable from '../../components/AllergensTable/AllergensTable';
import Button from '../../../../components/ui/Button/Button';
import { useNotification } from '../../../../context/NotificationContext';
import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import allergenService from '../../services/allergenService';
import AllergenCreateForm from '../../components/AllergenCreateForm/AllergenCreateForm';
import TableSearch from '../../../../components/forms/TableSearch/TableSearch';
import TableEmptyState from '../../../../components/ui/TableEmptyState/TableEmptyState';

const AllergenManagementPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { notify } = useNotification();
  const [isLoading, setIsLoading] = useState(false);
  const [allergens, setAllergens] = useState([]);
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    if (location.state?.successMessage) {
      notify('success', location.state.successMessage);
      window.history.replaceState({}, '');
    }
  }, []);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        setIsLoading(true);
        const data = await allergenService.getAll();
        setAllergens(data);
      } catch (error) {
        notify(
          'error',
          error.message || 'Noget gik galt ved hentning af allergener',
        );
      } finally {
        setIsLoading(false);
      }
    };
    fetchAll();
  }, []);

  const handleOnView = (id) => {
    navigate(`/admin/allergens/${id}`);
  };

  const handleSubmit = async (formData) => {
    try {
      const data = await allergenService.create(formData);
      setAllergens((prev) => [...prev, data]);
      setShowForm(false);
      notify('success', `${data.nameDA} blev oprettet.`);
    } catch (error) {
      throw error;
    }
  };

  const filteredAllergens = allergens.length
    ? allergens.filter((s) =>
        s.nameDA.toLowerCase().includes(search.toLowerCase()),
      )
    : [];

  return (
    <div className={styles.pageContainer}>
      <PageHeader
        title="Allergen administration"
        subtitle="Opret og administrér allergener"
      />

      {showForm && (
        <Card variant="flat">
          <AllergenCreateForm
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
            placeholder="Søg efter allergen navn"
          />

          <Button
            icon={<FiPlusCircle />}
            name="Opret allergene"
            variant={showForm ? 'secondary' : 'primary'}
            onClick={() => setShowForm((p) => !p)}
          />
        </div>

        <div className={styles.tableCount}>
          Viser {filteredAllergens.length}{' '}
          {filteredAllergens.length === 1 ? 'allergen' : 'allergener'}
          {filteredAllergens.length !== allergens.length &&
            ` (ud af ${allergens.length})`}
        </div>

        <AllergensTable allergens={filteredAllergens} onView={handleOnView} />
        {filteredAllergens.length === 0 && (
          <TableEmptyState
            text="Ingen allergener matcher din søgning."
            onReset={() => setSearch('')}
          />
        )}
      </Card>
    </div>
  );
};

export default AllergenManagementPage;
