import styles from './DishDetailLayout.module.css';
import { FiArrowLeft } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import Badge from '../../../components/ui/Badge/Badge';
import AllergenIcon from '../../../components/ui/AllergenIcon/AllergenIcon';
import { formatDate, getWeekDateString } from '../../../utils/dateHelpers';
import BackButton from '../../../components/ui/BackButton/BackButton';

const DishDetailLayout = ({ dish, actions }) => {
  const navigate = useNavigate();

  return (
    <div className={styles.container}>
      <BackButton />

      <div className={styles.header}>
        <div className={styles.titleRow}>
          <h1 className={styles.title}>{dish.nameDA}</h1>
          <Badge status={dish.active} />
        </div>

        {dish.descriptionDA && (
          <p className={styles.description}>{dish.descriptionDA}</p>
        )}
      </div>

      {dish.allergens?.length > 0 && (
        <div className={styles.group}>
          <h3 className={styles.groupLabel}>Allergener</h3>

          <div className={styles.allergenGrid}>
            {dish.allergens
              .slice()
              .sort((a, b) => a.displayNumber - b.displayNumber)
              .map((a) => (
                <div key={a.id} className={styles.allergenItem}>
                  <AllergenIcon displayNumber={a.displayNumber} size="sm" />
                  <div className={styles.allergenText}>
                    <span className={styles.allergenName}>{a.nameDA}</span>
                    <span className={styles.allergenMeta}>
                      #{a.displayNumber}
                    </span>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      <div className={styles.group}>
        <h3 className={styles.groupLabel}>Detaljer</h3>

        <div className={styles.metaGrid}>
          <div className={styles.field}>
            <span className={styles.label}>Station</span>
            <span className={styles.value}>{dish.station.name ?? '-'}</span>
          </div>

          <div className={styles.field}>
            <span className={styles.label}>Oprindelse</span>
            <span className={styles.value}>
              {`Uge ${dish.originWeek} / ${dish.originYear} - ${getWeekDateString(dish.originYear, dish.originWeek)}`}
            </span>
          </div>

          <div className={styles.field}>
            <span className={styles.label}>Oprettet af</span>
            <span className={styles.value}>
              {dish.createdBy?.firstName} {dish.createdBy?.lastName}
            </span>
          </div>

          <div className={styles.field}>
            <span className={styles.label}>Oversættelser</span>
            <span className={styles.value}>
              {dish.hasTranslations ? 'Ja' : 'Nej'}
            </span>
          </div>

          <div className={styles.field}>
            <span className={styles.label}>Brugt i menuer</span>
            <span className={styles.value}>
              {dish.menuCount ?? '-'} {dish.menuCount === 1 ? 'menu' : 'menuer'}
            </span>
          </div>

          <div className={styles.field}>
            <span className={styles.label}>Senest brugt i menu</span>
            <span className={styles.value}>{dish.lastServed ?? '-'}</span>
          </div>

          <div className={styles.field}>
            <span className={styles.label}>Oprettet</span>
            <span className={styles.value}>{formatDate(dish.createdAt)}</span>
          </div>

          <div className={styles.field}>
            <span className={styles.label}>Opdateret</span>
            <span className={styles.value}>{formatDate(dish.updatedAt)}</span>
          </div>
        </div>
      </div>

      <div className={styles.group}>
        <h3 className={styles.groupLabel}>Engelsk oversættelse</h3>

        {dish.hasTranslations ? (
          <div className={styles.metaGrid}>
            <div className={styles.field}>
              <span className={styles.label}>Navn (EN)</span>
              <span className={styles.value}>{dish.nameEN}</span>
            </div>
            <div className={styles.field}>
              <span className={styles.label}>Beskrivelse (EN)</span>
              <span className={styles.value}>{dish.descriptionEN}</span>
            </div>
          </div>
        ) : (
          <span className={styles.muted}>Ingen engelsk oversættelse</span>
        )}
      </div>

      {actions && (
        <div className={styles.actionsGroup}>
          <div className={styles.actionsLeft}>{actions.left}</div>

          <div className={styles.actionsRight}>{actions.right}</div>
        </div>
      )}
    </div>
  );
};

export default DishDetailLayout;
