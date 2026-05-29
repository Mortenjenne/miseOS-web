import styles from './ShoppingListsTable.module.css';
import { formatDate, getWeekDateString } from '../../../../utils/dateHelpers';
import Badge from '../../../../components/ui/Badge/Badge';
import { FiChevronRight } from 'react-icons/fi';
import { useState } from 'react';

const ShoppingListsTable = ({ lists, onView }) => {
  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Leveringsdato</th>
            <th>Antal varer</th>
            <th>Oprettet af</th>
            <th>Oprettet</th>
                        <th>Status</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {lists?.map((l) => (
            <tr key={l.id} className={styles.row} onClick={() => onView(l.id)}>
              <td>{formatDate(l.deliveryDate)}</td>

              <td>{l.itemCount}</td>
              <td>
                {l.createdBy.firstName} {l.createdBy.lastName}
              </td>
              <td>{formatDate(l.createdAt)}</td>
                            <td><Badge status={l.status} /></td>
              <td className={styles.chevron}>
                <FiChevronRight />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ShoppingListsTable;
