import styles from './SuggestionsTable.module.css';
import Badge from '../../../../components/ui/Badge/Badge';
import { FiChevronRight } from 'react-icons/fi';
import { formatDate } from '../../../../utils/dateHelpers';

const SuggestionsTable = ({ suggestions, onView }) => {
  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Ret</th>
            <th>Station</th>
            <th>Foreslået af</th>
            <th>Måluge</th>
            <th>Deadline</th>
            <th>Status</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {suggestions.map((s) => (
            <tr key={s.id} className={styles.row} onClick={() => onView(s.id)}>
              <td>
                <div className={styles.nameCell}>
                  <span className={styles.dishName}>{s.nameDA}</span>
                  <span className={styles.dishDesc}>{s.descriptionDA}</span>
                </div>
              </td>
              <td>{s.station.name}</td>
              <td>
                {s.createdBy.firstName} {s.createdBy.lastName}
              </td>
              <td>Uge {s.targetWeek}</td>
              <td>
                <span
                  className={
                    s.isPastDeadline && s.dishStatus === 'PENDING'
                      ? styles.overdue
                      : ''
                  }
                >
                  {s.isPastDeadline && s.dishStatus === 'PENDING'
                    ? `Overskredet (${formatDate(s.deadline)})`
                    : formatDate(s.deadline)}
                </span>
              </td>
              <td>
                <Badge status={s.dishStatus} />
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

export default SuggestionsTable;
