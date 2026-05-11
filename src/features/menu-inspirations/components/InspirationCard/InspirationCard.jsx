import styles from './InspirationCard.module.css';
import { FiArrowRight } from 'react-icons/fi';

const InspirationCard = ({ dish, onClick }) => {
  return (
    <div className={styles.card} onClick={onClick}>
      <h3 className={styles.title}>{dish.nameDA}</h3>
      <p className={styles.description}>{dish.descriptionDA}</p>

      <div className={styles.action}>
        <span>Brug som forslag</span>
        <FiArrowRight className={styles.arrow} />
      </div>
    </div>
  );
};

export default InspirationCard;
