import styles from './DishesTable.module.css';
import Badge from '../../../../components/ui/Badge/Badge';
import AllergenIconStock from '../../../../components/ui/AllergenIconStack/AllergenIconStack';
import { FiChevronRight } from 'react-icons/fi';
import { formatDate } from '../../../../utils/dateHelpers';

const DishesTable = ({ dishes, onView }) => {
  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Ret</th>
            <th>Station</th>
            <th>Allergener</th>
            <th>Oprettet af</th>
            <th>Oprindelse</th>
            <th>Antal menuer</th>
            <th>Aktiv</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {dishes.map((d) => (
            <tr key={d.id} className={styles.row} onClick={() => onView(d.id)}>
              <td>
                <div className={styles.nameCell}>
                  <span className={styles.dishName}>{d.nameDA}</span>
                  <span className={styles.dishDesc}>{d.descriptionDA}</span>
                </div>
              </td>
              <td>{d.station.name}</td>
              <td><AllergenIconStock  allergens={d.allergens} max={4} /></td>
              <td>
                {d.createdBy.firstName} {d.createdBy.lastName}
              </td>
              <td>Uge {d.originWeek} / {d.originYear}</td>
              <td>{d?.menuCount ?? 0}</td>
              <td>
                <Badge status={d.active} />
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

export default DishesTable;
