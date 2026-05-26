import styles from './IngredientRequestPage.module.css';
import { FiTool } from 'react-icons/fi';

const IngredientRequestPage = () => {
  return (
    <div className={styles.wrapper}>
      <FiTool className={styles.icon} />
      <h1 className={styles.title}>Kommer snart</h1>
      <p className={styles.text}>
        Vareanmodninger er under udvikling og vil snart være tilgængeligt.
      </p>
    </div>
  );
};

export default IngredientRequestPage;