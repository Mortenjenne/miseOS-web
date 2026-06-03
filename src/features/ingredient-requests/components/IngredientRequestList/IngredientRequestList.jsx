import styles from './IngredientRequestList.module.css';
import Badge from '../../../../components/ui/Badge/Badge';
import { FiChevronRight } from 'react-icons/fi';
import { formatUnit } from '../../utils/formatters' 

const IngredientRequestList = ({ requests, onSeeMore, count }) => {
  if (requests.length === 0) {
    return <p className={styles.empty}>Ingen anmodninger fundet</p>;
  }

  return (
    <div className={styles.list}>
      <div className={styles.listHeader}>
        <span className={styles.listTitle}>Dine anmodninger</span>
        <span className={styles.listCount}>
          {count} {count === 1 ? 'anmodning' : 'anmodninger'}
        </span>
      </div>
      {requests.map((r) => (
        <div
          key={r.id}
          className={styles.listItem}
          onClick={() => onSeeMore(r.id)}
        >
          <div className={styles.info}>
            <h3 className={styles.name}>{r.name}</h3>
            <span className={styles.meta}>
              {r.quantity} {formatUnit(r.unit).toLowerCase()} · {r.deliveryDate}
            </span>
          </div>
          <div className={styles.right}>
            <Badge status={r.status} />
            <FiChevronRight className={styles.chevron} />
          </div>
        </div>
      ))}
    </div>
  );
};

export default IngredientRequestList;
