import styles from './DishSelectorModal.module.css';
import Modal from '../../../../components/ui/Modal/Modal';
import TableSearch from '../../../../components/forms/TableSearch/TableSearch';
import DishSelectionCard from '../DishSelectionCard/DishSelectionCard';
import { FiX } from 'react-icons/fi';
import { useState } from 'react';

const DishSelectorModal = ({
  station,
  availableDishes,
  onClose,
  onDishSelected,
}) => {
  const [search, setSearch] = useState('');
  const term = search.trim().toLowerCase();

  const filterDishes = (dishes) =>
    dishes.filter(
      (d) =>
        !term ||
        d.dishName.toLowerCase().includes(term) ||
        (d.dishDescription ?? '').toLowerCase().includes(term),
    );

  const stationName = station.name;
  const thisWeekDishes = availableDishes?.thisWeekDishes?.[stationName] || [];
  const fromBankDishes = availableDishes?.fromDishBank?.[stationName] || [];

  const filteredThisWeek = filterDishes(thisWeekDishes);
  const filteredFromBank = filterDishes(fromBankDishes);

  const hasThisWeek = filteredThisWeek.length > 0;
  const hasFromBank = filteredFromBank.length > 0;

  return (
    <Modal onClose={onClose}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div>
            <h2 className={styles.title}>Vælg til {stationName}</h2>
            <p className={styles.subtitle}>Søg og tilføj en ret</p>
          </div>

          <button
            className={styles.closeBtn}
            onClick={onClose}
            aria-label="Luk"
          >
            <FiX />
          </button>
        </div>

        <div className={styles.searchContainer}>
          <TableSearch
            value={search}
            onChange={setSearch}
            placeholder="Søg efter retnavne..."
          />
        </div>

        <div className={styles.gridContainer}>
          {hasThisWeek && (
            <div className={styles.dishSection}>
              <h3 className={styles.sectionTitle}>Denne uges retter</h3>
              <div className={styles.cardGrid}>
                {filteredThisWeek.map((dish) => (
                  <DishSelectionCard
                    key={dish.dishId}
                    dish={dish}
                    onSelect={onDishSelected}
                  />
                ))}
              </div>
            </div>
          )}

          {hasFromBank && (
            <div className={styles.dishSection}>
              <h3 className={styles.sectionTitle}>Fra retternes bank</h3>
              <div className={styles.cardGrid}>
                {filteredFromBank.map((dish) => (
                  <DishSelectionCard
                    key={dish.dishId}
                    dish={dish}
                    onSelect={onDishSelected}
                  />
                ))}
              </div>
            </div>
          )}

          {!hasThisWeek && !hasFromBank && (
            <div className={styles.empty}>
              <p>Ingen retter tilgængelige for din søgning.</p>
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
};

export default DishSelectorModal;
