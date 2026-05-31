import styles from '../shared/selectStyles.module.css';

const StationSelect = ({ stations, value, onChange }) => {
  return (
    <select
      className={styles.select}
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      <option value="">-- Vælg station --</option>

      {stations.map((station) => (
        <option key={station.id} value={station.id}>
          {station.name}
        </option>
      ))}
    </select>
  );
};

export default StationSelect;
