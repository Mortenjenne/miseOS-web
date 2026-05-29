import styles from './ShoppingListsTable.module.css';
import { formatDate, getWeekDateString } from '../../../../utils/dateHelpers';
import Badge from '../../../../components/ui/Badge/Badge';
import { FiChevronRight } from 'react-icons/fi';

const ShoppingListsTable = ({ menus, onView }) => {
  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Leveringsdato</th>
            <th>Status</th>
            <th>Antal varer</th>
            <th>Oprettet af</th>
            <th>Oprettet</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {menus?.map((m) => (
            <tr key={m.id} className={styles.row} onClick={() => onView(m.id)}>
              <td>{formatDate(list.deliveryDate)}</td>
              <td>
                <Badge status={l.status} />
              </td>
              <td>{list.itemCount}</td>
              <td>
                {list.createdBy.firstName} {list.createdBy.lastName}
              </td>
              <td>{formatDate(list.createdAt)}</td>
              <td className={styles.chevron}>
                <ChevronRight size={16} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ShoppingListsTable;
