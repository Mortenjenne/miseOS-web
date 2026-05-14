import styles from './WeekNavigation.module.css';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const WeekNavigation = ({ weekNumber, handlePreviousWeek, handleNextWeek }) => {
  return (
    <div className={styles.navigationContainer}>

      <button className={styles.weekButton} onClick={handlePreviousWeek}>
        <FiChevronLeft size={20} />
      </button>

      <span className={styles.weekLabel}>Uge: {weekNumber}</span>

      <button className={styles.weekButton} onClick={handleNextWeek}>
        <FiChevronRight size={20} />
      </button>
    </div>
  );
};

export default WeekNavigation;
