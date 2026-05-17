import styles from './WeekSelector.module.css';
import { getUpcomingWeeks } from '../../../utils/dateHelpers';

const WeekSelector = ({
  label,
  selectedWeek,
  selectedYear,
  onChange,
  required,
  hasError,
  errorMessage,
  numberOfWeeks,
}) => {
  const weeks = getUpcomingWeeks(numberOfWeeks);

  const handleSelectChange = (e) => {
    const value = e.target.value;
    if (!value) {
      return;
    }

    const [week, year] = value.split('-').map(Number);
    onChange(week, year);
  };

  return (
    <div className={styles.inputGroup}>
      <label className={styles.labelWrapper}>
        {label && <span className={styles.labelText}>{label}</span>}

        <select
          className={`${styles.selectField} ${hasError ? styles.errorField : ''}`}
          value={`${selectedWeek}-${selectedYear}`}
          onChange={handleSelectChange}
          required={required}
        >
          <option value="">Vælg uge...</option>
          {weeks.map((item) => (
            <option
              key={`${item.week}-${item.year}`}
              value={`${item.week}-${item.year}`}
            >
              {item.label}
            </option>
          ))}
        </select>
      </label>
      {hasError && errorMessage && (
        <span className={styles.errorText}>{errorMessage}</span>
      )}
    </div>
  );
};

export default WeekSelector;
