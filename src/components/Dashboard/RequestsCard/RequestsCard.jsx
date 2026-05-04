import styles from './RequestsCard.module.css';
import Card from '../../common/Card/Card';
import Button from '../../common/Button/Button';

const RequestsCard = () => {
  return (
    <Card cols={6}>
      <div className={styles.requestCard}>
        
        <div className={styles.header}>
          <h3 className={styles.title}>Seneste vareanmodninger</h3>
          <Button name={'Se alle'} variant="secondary" />
        </div>

        <RequestTable />
        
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
            <td><span className={`${styles.badge} ${styles.badgePending}`}>Afventer</span></td>
          </tr>
          <tr>
            <td>Frisk dild</td>
            <td>5 Bdt</td>
            <td>Til laks</td>
            <td><span className={`${styles.badge} ${styles.badgeApproved}`}>Godkendt</span></td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

const Request = ({ request }) => {};

export default RequestsCard;
