import styles from '../shared/selectStyles.module.css';

const ROLES = [
  { value: 'ALL', label: 'Alle roller' },
  { value: 'HEAD_CHEF', label: 'Køkkenchef' },
  { value: 'SOUS_CHEF', label: 'Souschef' },
  { value: 'LINE_COOK', label: 'Kok' },
  { value: 'CUSTOMER', label: 'Kunde' },
];

const RoleFilter = ({ value, onChange }) => {
  return (
    <select
      className={styles.select}
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      {ROLES.map((s) => (
        <option key={s.value} value={s.value}>
          {s.label}
        </option>
      ))}
    </select>
  );
};

export default RoleFilter;
