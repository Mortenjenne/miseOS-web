import styles from './SuggestionDetailLayout.module.css';
import Badge from '../../../components/ui/Badge/Badge';
import AllergenIcon from '../../../components/ui/AllergenIcon/AllergenIcon';
import { getWeekDateString, formatDate } from '../../../utils/dateHelpers';
import { formatStationName } from '../../../utils/formatters';
import { useNavigate } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';

const SuggestionDetailLayout = ({ suggestion, children }) => {
  const navigate = useNavigate();
  const isPending = suggestion.dishStatus === 'PENDING';

  return (
    <div className={styles.container}>
      <button className={styles.backButton} onClick={() => navigate(-1)}>
        <FiArrowLeft />
        <span>Tilbage</span>
      </button>

      <div className={styles.header}>
        <div className={styles.titleRow}>
          <h1 className={styles.title}>{suggestion.nameDA}</h1>
          <Badge status={suggestion.dishStatus} />
        </div>
        <p className={styles.description}>{suggestion.descriptionDA}</p>
      </div>

            {suggestion.allergens?.length > 0 && (
        <div className={styles.group}>
          <h3 className={styles.groupLabel}>Allergener</h3>

          <div className={styles.allergenGrid}>
            {suggestion.allergens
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
        <div className={styles.metaGrid}>
          <div className={styles.field}>
            <span className={styles.label}>Station</span>
            <span className={styles.value}>
              {formatStationName(suggestion.station?.name)}
            </span>
          </div>
          <div className={styles.field}>
            <span className={styles.label}>Måluge</span>
            <span className={styles.value}>
              Uge {suggestion.targetWeek} —{' '}
              {getWeekDateString(suggestion.targetYear, suggestion.targetWeek)}
            </span>
          </div>
          <div className={styles.field}>
            <span className={styles.label}>Oprettet af</span>
            <span className={styles.value}>
              {suggestion.createdBy.firstName} {suggestion.createdBy.lastName}
            </span>
          </div>
          <div className={styles.field}>
            <span className={styles.label}>Vurderet af</span>
            <span className={styles.value}>
              {suggestion.reviewedBy ? (
                `${suggestion.reviewedBy.firstName} ${suggestion.reviewedBy.lastName}`
              ) : (
                <span className={styles.muted}>Afventer</span>
              )}
            </span>
          </div>
          <div className={styles.field}>
            <span className={styles.label}>Deadline</span>
            <span
              className={`${styles.value} ${suggestion.isPastDeadline && isPending ? styles.overdue : ''}`}
            >
              {formatDate(suggestion.deadline)}
              {suggestion.isPastDeadline && isPending && ' (overskredet)'}
            </span>
          </div>
          <div className={styles.field}>
            <span className={styles.label}>Oprettet</span>
            <span className={styles.value}>
              {formatDate(suggestion.createdAt)}
            </span>
          </div>
        </div>
      </div>

      {suggestion.dishStatus === 'REJECTED' && suggestion.feedback && (
        <div className={styles.group}>
          <h3 className={styles.groupLabel}>Feedback</h3>
          <p className={styles.feedbackText}>{suggestion.feedback}</p>
        </div>
      )}

      {children && <div className={styles.actionsGroup}>{children}</div>}
    </div>
  );
};

export default SuggestionDetailLayout;
