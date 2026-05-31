import styles from './TakeawayOffersTable.module.css';
import { FiChevronRight } from 'react-icons/fi';
import Badge from '../../../../components/ui/Badge/Badge';

const TakeawayOffersTable = ({ offers, onView }) => {

    console.log(offers)
  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Ret</th>
            <th>Tilbudt</th>
            <th>Tilbage</th>
            <th>Solgt</th>
            <th>Pris</th>
            <th>Oprettet af</th>
            <th>Status</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {offers.map((o) => (
            <tr key={o.id} className={styles.row} onClick={() => onView(o.id)}>
              <td><span className={styles.dishName}>{o.dish.dishNameDA}</span></td>
              <td>{o.offeredPortions}</td>
              <td>{o.availablePortions}</td>
              <td>{o.offeredPortions - o.availablePortions}</td>
              <td>{o.price} kr.</td>
              <td>{o.createdBy.firstName} {o.createdBy.lastName}</td>
              <td><Badge status={o.soldOut ? 'SOLD_OUT' : o.enabled ? 'ENABLED' : 'DISABLED'} /></td>
              <td><FiChevronRight className={styles.chevron} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TakeawayOffersTable;