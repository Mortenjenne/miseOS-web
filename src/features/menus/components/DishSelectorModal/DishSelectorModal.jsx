import { useState } from 'react';
import styles from './DishSelectorModal.module.css';
import Modal from '../../../../components/ui/Modal/Modal';
import TableSearch from '../../../../components/forms/TableSearch/TableSearch';
import DishSelectionCard from '../DishSelectionCard/DishSelectionCard';

const DEFAULT_FILTER = {
  search: '',
};

const DishSelectorModal = ({ dishes, onClose, onDishSelected }) => {
  const [filter, setFilter] = useState(DEFAULT_FILTER);

  const handleFilterChange = (key, value) => {
    setFilter((prev) => ({ ...prev, [key]: value }));
  };

  const searchTerm = filter.search.trim().toLowerCase();
  const filteredDishes = dishes?.filter((d) => {
    if (!searchTerm) {
      return true;
    }

    return (
      d.nameDA.toLowerCase().includes(searchTerm) ||
      d.nameEN.toLowerCase().includes(searchTerm)
    );
  });

  return (
    <Modal onClose={onClose}>
      <div className={styles.modalHeader}>
        <h1>Tilføj ret til menuen</h1>
        <button onClick={onClose} className={styles.closeButton}>
          X
        </button>
      </div>

      <TableSearch
        value={filter.search}
        onChange={handleFilterChange}
        placeholder="Søg efter retter (dansk eller engelsk)"
      />

      <div className={styles.resultsContainer}>
        {filteredDishes.length > 0 ? (
          <div className={styles.dishGrid}>
            {filteredDishes.map((dish) => (
              <DishSelectionCard
                key={dish.id}
                dish={dish}
                onSelect={onDishSelected}
              />
            ))}
          </div>
        ) : (
          <p className={styles.noResults}>Ingen retter matchede din søgning.</p>
        )}
      </div>
    </Modal>
  );
};

export default DishSelectorModal;
