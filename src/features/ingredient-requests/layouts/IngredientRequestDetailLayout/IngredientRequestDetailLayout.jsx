import styles from './IngredientRequestDetailLayout.module.css';
import Badge from '../../../../components/ui/Badge/Badge';
import { formatDate } from '../../../../utils/dateHelpers';
import { useNavigate } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';
import { UNIT_OPTIONS } from '../../utils/unitOptions';
import { REQUEST_TYPE_OPTIONS } from '../../utils/requestTypes';

const IngredientRequestDetailLayout = ({ request, children }) => {
  const navigate = useNavigate();

  console.log(request);

  const formatUnit = (unit) => {
    return UNIT_OPTIONS.find((o) => o.value === unit)?.label ?? unit;
  };

  const formatRequestType = (type) => {
    return REQUEST_TYPE_OPTIONS.find((o) => o.value === type)?.label ?? type;
  };

  return (
    <div className={styles.container}>
      <button className={styles.backButton} onClick={() => navigate(-1)}>
        <FiArrowLeft />
        <span>Tilbage</span>
      </button>

      <div className={styles.header}>
        <div className={styles.titleRow}>
          <h1 className={styles.title}>{request.name}</h1>
          <Badge status={request.status} />
        </div>
        <p className={styles.subtitle}>
          {request.quantity} {formatUnit(request.unit)}
          {request.requestType === 'DISH_SPECIFIC' && request.dish && (
            <>
              {` ${request.name.toLowerCase()} `}
               til <span className={styles.dishChip}>{request.dish.dishNameDA}</span>
            </>
          )}
        </p>
      </div>

      <div className={styles.group}>
        <div className={styles.metaGrid}>
          <div className={styles.field}>
            <span className={styles.label}>Anmodningstype</span>
            <span className={styles.value}>
              {formatRequestType(request.requestType)}
            </span>
          </div>

          <div className={styles.field}>
            <span className={styles.label}>Leveringsdato</span>
            <span className={styles.value}>
              {formatDate(request.deliveryDate)}
            </span>
          </div>

          {request.requestType === 'DISH_SPECIFIC' && (
            <div className={styles.field}>
              <span className={styles.label}>Ret</span>
              <span className={styles.value}>
                {request.dish.dishNameDA ?? (
                  <span className={styles.muted}>—</span>
                )}
              </span>
            </div>
          )}

          <div className={styles.field}>
            <span className={styles.label}>Station</span>
            <span className={styles.value}>{request.station?.name}</span>
          </div>

          <div className={styles.field}>
            <span className={styles.label}>Oprettet af</span>
            <span className={styles.value}>
              {request.requestedBy?.firstName} {request.requestedBy?.lastName}
            </span>
          </div>

          <div className={styles.field}>
            <span className={styles.label}>Oprettet</span>
            <span className={styles.value}>
              {formatDate(request.createdAt)}
            </span>
          </div>

          <div className={styles.field}>
            <span className={styles.label}>Behandlet af</span>
            <span className={styles.value}>
              {request.reviewedBy ? (
                `${request.reviewedBy.firstName} ${request.reviewedBy.lastName}`
              ) : (
                <span className={styles.muted}>Afventer</span>
              )}
            </span>
          </div>

          {request.reviewedAt && (
            <div className={styles.field}>
              <span className={styles.label}>Behandlet</span>
              <span className={styles.value}>
                {formatDate(request.reviewedAt)}
              </span>
            </div>
          )}

          {request.preferredSupplier && (
            <div className={styles.field}>
              <span className={styles.label}>Foretrukken leverandør</span>
              <span className={styles.value}>{request.preferredSupplier}</span>
            </div>
          )}
        </div>
      </div>

      {request.note && (
        <div className={styles.group}>
          <h3 className={styles.groupLabel}>Note</h3>
          <p className={styles.noteText}>{request.note}</p>
        </div>
      )}

      {request.status === 'REJECTED' && request.feedback && (
        <div className={styles.group}>
          <h3 className={styles.groupLabel}>Afvisningsbegrundelse</h3>
          <p className={styles.feedbackText}>{request.feedback}</p>
        </div>
      )}

      {children && <div className={styles.actionsGroup}>{children}</div>}
    </div>
  );
};

export default IngredientRequestDetailLayout;
