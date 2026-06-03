import styles from './AllergensTable.module.css';
import { FiChevronRight } from 'react-icons/fi';
import AllergenIcon from '../../../../components/ui/AllergenIcon/AllergenIcon';

const AllergensTable = ({ allergens, onView }) => {
  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Display nummer</th>
            <th>Allergen</th>
            <th>Beskrivelse</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {allergens.map((a) => (
            <tr key={a.id} className={styles.row} onClick={() => onView(a.id)}>
              <td>{a.displayNumber}</td>
              <td>
                <div className={styles.nameCell}>
                  <AllergenIcon
                    displayNumber={a.displayNumber}
                    name={a.nameDA}
                    size="sm"
                  />
                  <span className={styles.name}>{a.nameDA}</span>
                </div>
              </td>
              <td>{a.descriptionDA}</td>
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

export default AllergensTable;
