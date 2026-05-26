import styles from './LanguageSwitcher.module.css';
import { FiGlobe, FiChevronDown } from 'react-icons/fi';

const LABELS = { da: 'Dansk', en: 'English' };

const LanguageSwitcher = ({ language, handleOnChange }) => {
  return (
    <div className={styles.switcherContainer}>
      <FiGlobe className={styles.icon} size={18} />
      <span className={styles.label}>{LABELS[language]}</span>
      <FiChevronDown size={14} className={styles.chevron} />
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