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
            <th></th>
          </tr>
        </thead>
        <tbody>
          {stations.map((s) => (
            <tr key={s.id} className={styles.row} onClick={() => onView(u.id)}>
              <td>{formatStationName(s.stationName)}</td>
              <td>{s.description}</td>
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

export default UsersTable;
