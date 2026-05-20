import styles from './StationsTable.module.css';
import { FiChevronRight } from 'react-icons/fi';
import { formatStationName } from '../../../../utils/formatters';

const StationsTable = ({ stations, onView }) => {
  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Navn</th>
            <th>Beskrivelse</th>
            <th>Antal kokke</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {stations.map((s) => (
            <tr key={s.id} className={styles.row} onClick={() => onView(s.id)}>
              <td>{formatStationName(s.name)}</td>
              <td>{s.description}</td>
              <td>
                {s.userCount > 0 ? (
                  `${s.userCount} tilknyttet`
                ) : (
                  <span className={styles.emptyText}>Ingen</span>
                )}
              </td>
              <td>
                <FiChevronRight className={styles.chevron} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StationsTable;
