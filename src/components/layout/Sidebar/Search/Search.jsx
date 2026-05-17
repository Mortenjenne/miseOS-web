import styles from './Search.module.css';
import { FiSearch, FiCommand } from 'react-icons/fi';

const Search = ({ collapsed }) => {
  return (
    <>
      {!collapsed && (
        <div className={styles.searchContainer}>
          <FiSearch className={styles.icon} />

          <input type="text" placeholder="Søg" className={styles.input} />

          <span className={styles.command}>
            <FiCommand />
          </span>
        </div>
      )}
    </>
  );
};

export default Search;
