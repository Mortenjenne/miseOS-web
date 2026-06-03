import styles from './MenusTable.module.css';
import { formatDate, getWeekDateString } from '../../../../utils/dateHelpers';
import Badge from '../../../../components/ui/Badge/Badge';
import { FiChevronRight } from 'react-icons/fi';

const MenusTable = ({ menus, onView }) => {
  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Uge</th>
            <th>Periode</th>
            <th>Antal retter</th>
            <th>Publiceret</th>
            <th>Status</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {menus?.map((m) => (
            <tr key={m.id} className={styles.row} onClick={() => onView(m.id)}>
              <td>{m.weekNumber}</td>
              <td>{getWeekDateString(m.year, m.weekNumber)}</td>
              <td>{m.slotCount ?? 0}</td>
              <td>{m.publishedAt ? formatDate(m.publishedAt) : '-'}</td>
              <td>
                <Badge status={m.menuStatus} />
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

export default MenusTable;
