import styles from './LanguageSwitcher.module.css';
import { FiGlobe } from 'react-icons/fi';

const LanguageSwitcher = ({ currentLang, onLanguageChange }) => {
  return (
    <div className={styles.switcherContainer}>
      <FiGlobe className={styles.icon} size={18} />
      <select
        className={styles.select}
        value={currentLang}
        onChange={(e) => onLanguageChange(e.target.value)}
      >
        <option value="da">DA</option>
        <option value="en">EN</option>
      </select>
    </div>
  );
};

export default LanguageSwitcher;
