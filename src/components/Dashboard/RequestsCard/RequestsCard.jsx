import styles from './RequestsCard.module.css';
import Card from '../../common/Card/Card';
import Button from '../../common/Button/Button';

const RequestsCard = () => {
  return (
    <>
      <Card cols={6}>
        <div className={styles.requestCard}>

        <Button name={'Se alle'} />
        </div>
      </Card>
    </>
  );
};

const RequestTable = () => {
    
}

const Request = ({ request }) => {

};


export default RequestsCard;
