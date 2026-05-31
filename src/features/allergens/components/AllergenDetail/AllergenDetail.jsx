import styles from './AllergenDetail.module.css';
import { FiArrowLeft } from 'react-icons/fi';
import { useNavigate } from 'react-router';
import AllergenIcon from '../../../../components/ui/AllergenIcon/AllergenIcon';
import BackButton from '../../../../components/ui/BackButton/BackButton';

const AllergenDetail = ({ allergen, children }) => {
  const navigate = useNavigate();

  return (
    <div className={styles.container}>

      <BackButton />
      
      <div className={styles.header}>
        <AllergenIcon
          displayNumber={allergen.displayNumber}
          name={allergen.nameDA}
          size="lg"
        />

        <div className={styles.titleWrapper}>
          <h1 className={styles.title}>{allergen.nameDA}</h1>
          <span className={styles.subTitle}>{allergen.nameEN}</span>
        </div>
      </div>

      <div className={styles.group}>
        <h3 className={styles.groupLabel}>Allergeninformation</h3>

        <div className={styles.metaGrid}>
          <div className={styles.field}>
            <span className={styles.label}>Display nummer</span>
            <span className={styles.value}>{allergen.displayNumber}</span>
          </div>

          <div className={styles.field}>
            <span className={styles.label}>ID</span>
            <span className={styles.value}>{allergen.id}</span>
          </div>

          <div className={styles.field}>
            <span className={styles.label}>Beskrivelse (Dansk)</span>
            <span className={styles.value}>{allergen.descriptionDA}</span>
          </div>

          <div className={styles.field}>
            <span className={styles.label}>Beskrivelse (Engelsk)</span>
            <span className={styles.value}>{allergen.descriptionEN}</span>
          </div>
        </div>
      </div>

      {children && <div className={styles.actionsGroup}>{children}</div>}
    </div>
  );
};

export default AllergenDetail;
