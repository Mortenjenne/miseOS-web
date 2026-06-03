import styles from './StationSelect.module.css';

const StationSelect = ({
  stations,
  value,
  onChange,
  name = 'stationId',
  label,
  hasError,
  errorMessage,
}) => {
  return (
    <div className={styles.inputGroup}>
      <label className={styles.labelWrapper}>
        {label && <span className={styles.labelText}>{label}</span>}
        <select
          className={`${styles.select} ${hasError ? styles.errorField : ''}`}
          value={value}
          onChange={onChange}
          name={name}
        >
          <option value="">-- Vælg station --</option>
          {stations.map((station) => (
            <option key={station.id} value={station.id}>
              {station.name}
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

export default StationSelect;
