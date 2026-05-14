import styles from './LanguageSwitcher.module.css';
import { FiGlobe } from 'react-icons/fi';

const LanguageSwitcher = ({ language, handleOnChange }) => {
  return (
    <div className={styles.switcherContainer}>
      <FiGlobe className={styles.icon} size={20} />
      <select
        className={styles.select}
        value={language}
        onChange={handleOnChange}
      >
        <option value="da">Dansk</option>
        <option value="en">English</option>
      </select>
    </div>
  );
};

export default LanguageSwitcher;
