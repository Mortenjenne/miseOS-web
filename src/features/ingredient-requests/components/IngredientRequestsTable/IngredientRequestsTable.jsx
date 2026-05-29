import styles from './IngredientRequestsTable.module.css';
import Badge from '../../../../components/ui/Badge/Badge';
import { FiChevronRight } from 'react-icons/fi';
import { formatDate } from '../../../../utils/dateHelpers';
import { formatUnit } from '../../utils/formatters';

const IngredientRequestsTable = ({ requests, onView }) => {
  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Ingrediens</th>
            <th>Mængde</th>
            <th>Leveringsdato</th>
            <th>Anmodet af</th>
            <th>Station</th>
            <th>Status</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {requests.map((r) => (
            <tr key={r.id} className={styles.row} onClick={() => onView(r.id)}>
              <td>
                <div className={styles.nameCell}>
                  <span className={styles.ingredientName}>{r.name}</span>
                  {r.requestType === 'DISH_SPECIFIC' && r.dish && (
                    <span className={styles.dishSub}>{r.dish.dishNameDA}</span>
                  )}
                </div>
              </td>
              <td className={styles.quantityCell}>
                {r.quantity} {formatUnit(r.unit)}
              </td>
              <td>{formatDate(r.deliveryDate)}</td>
              <td>
                {r.requestedBy?.firstName} {r.requestedBy?.lastName}
              </td>
              <td>{r.station?.name}</td>
              <td>
                <Badge status={r.status} />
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

export default IngredientRequestsTable;
