import styles from './SearchFilterBar.module.css';
import { FiSearch } from 'react-icons/fi';

const STATUS_OPTIONS = [
  { value: 'ALL', label: 'Alle' },
  { value: 'PENDING', label: 'Afventer' },
  { value: 'APPROVED', label: 'Godkendte' },
  { value: 'REJECTED', label: 'Afviste' },
];

const SearchFilterBar = ({ filter, onChange, placeholder='Søg...', layout='column' }) => {
  return (
    <div className={`${styles.container} ${layout === 'row' ? styles.row : ''}`}>
      <div className={styles.options}>
        {STATUS_OPTIONS.map((option) => (
          <button
            key={option.value}
            type="button"
            className={`${styles.option} ${filter.status === option.value ? styles.activeOption : ''}`}
            onClick={() => onChange('status', option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>

      <div className={styles.searchWrapper}>
        <FiSearch className={styles.searchIcon} />
        <input
          type="text"
          placeholder={placeholder}
          value={filter.search}
          onChange={(e) => onChange('search', e.target.value)}
          className={styles.searchInput}
        />
      </div>
    </div>
  );
};

export default SearchFilterBar;
