import styles from '../shared/selectStyles.module.css';

const STATIONS = [
  { value: 'ALL', label: 'Alle stationer' },
  { value: 'VARMT', label: 'Varmt' },
  { value: 'KOLDT', label: 'Koldt' },
];

const StationFilter = ({ value, onChange }) => {
  return (
    <select
      className={styles.select}
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      {STATIONS.map((s) => (
        <option key={s.value} value={s.value}>
          {s.label}
        </option>
      ))}
    </select>
  );
};

export default StationFilter;
