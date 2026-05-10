import styles from './SuggestionDetail.module.css';
import { useState } from 'react';
import Badge from '../../../../components/common/Badge/Badge';
import Button from '../../../../components/common/Button/Button';
import AllergenPill from '../../../../components/common/AllergenPill/AllergenPill';
import { getWeekDateString, formatDate } from '../../../../utils/dateHelpers';
import { useNavigate } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';
import ConfirmDialog from '../../../../components/common/ConfirmDialog/ConfirmDialog';

const SuggestionDetail = ({ suggestion, handleToggleEdit, handleDelete }) => {
  const navigate = useNavigate();
  const [showConfirm, setShowConfirm] = useState(false);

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
          <div className={styles.allergenList}>
            {suggestion.allergens.map((a) => (
              <AllergenPill key={a.id} allergen={a} />
            ))}
          </div>
        </div>
      )}

      <div className={styles.group}>
        <div className={styles.metaGrid}>
          <div className={styles.field}>
            <span className={styles.label}>Station</span>
            <span className={styles.value}>
              {suggestion.station?.name ?? '—'}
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
              className={`${styles.value} ${suggestion.isPastDeadline ? styles.overdue : ''}`}
            >
              {formatDate(suggestion.deadline)}
              {suggestion.isPastDeadline && ' (overskredet)'}
            </span>
          </div>

          <div className={styles.field}>
            <span className={styles.label}>Oprettet</span>
            <span className={styles.value}>{suggestion.createdAt}</span>
          </div>
        </div>
      </div>

      {suggestion.dishStatus === 'REJECTED' && suggestion.feedback && (
        <div className={styles.group}>
          <h3 className={styles.groupLabel}>Feedback</h3>
          <p className={styles.feedbackText}>{suggestion.feedback}</p>
        </div>
      )}

      {suggestion.dishStatus === 'PENDING' && (
        <div className={styles.actions}>
          <Button
            name="Rediger forslag"
            onClick={handleToggleEdit}
            variant="primary"
          />

          <Button
            name="Slet forslag"
            onClick={() => setShowConfirm(true)}
            variant="danger"
          />
        </div>
      )}

      {showConfirm && (
        <ConfirmDialog
          message="Er du sikker på at du vil slette dette forslag?"
          onConfirm={handleDelete}
          onCancel={() => setShowConfirm(false)}
        />
      )}
    </div>
  );
};

export default SuggestionDetail;
