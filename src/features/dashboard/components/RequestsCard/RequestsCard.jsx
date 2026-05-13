import styles from './RequestsCard.module.css';
import cardStyles from '../shared/DashboardCards.module.css';
import Card from '../../../../components/common/Card/Card';
import Button from '../../../../components/common/Button/Button';
import Badge from '../../../../components/common/Badge/Badge';
import { Link } from 'react-router-dom';
import SeeAllLink from '../../../../components/common/SeeAllLink/SeeAllLink';

const RequestsCard = ( {cols} ) => {
  return (
    <Card cols={cols}>
      <div className={styles.requestCard}>
        <div className={styles.header}>
          <h3 className={styles.title}>Seneste vareanmodninger</h3>
        </div>

        <RequestTable />

        <div className={cardStyles.footer}>
            <SeeAllLink to={'/ingredient-requests'} />
        </div>
      </div>
    </Card>
  );
};

const RequestTable = () => {
  return (
    <div className={styles.tableContainer}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Navn</th>
            <th>Mængde</th>
            <th>Note</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Hvedemel</td>
            <td>10 Kg</td>
            <td>Til brød</td>
            <td>
              <Badge status={'APPROVED'} label={'Godkendt'} />
            </td>
          </tr>
          <tr>
            <td>Frisk dild</td>
            <td>5 Bdt</td>
            <td>Til laks</td>
            <td>
              <Badge status={'PENDING'} label={'Afventer'} />
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

const Request = ({ request }) => {};

export default RequestsCard;
