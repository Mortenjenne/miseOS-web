import styles from '/StaffToastItem.module.css';
import { FiCheck, FiX, FiXCircle } from 'react-icons/fi';

const APPROVED_TYPES = ['REQUEST_APPROVED', 'SUGGESTION_APPROVED'];

const getTitle = (notificationType) => {
    
  switch (notificationType) {
    case 'REQUEST_APPROVED': return 'Vareanmodning godkendt';
    case 'REQUEST_REJECTED': return 'Vareanmodning afvist';
    case 'SUGGESTION_APPROVED': return 'Ret-forslag godkendt';
    case 'SUGGESTION_REJECTED': return 'Ret-forslag afvist';
    default: return 'Notifikation';
  }
};

const StaffToastItem = ({ event, onDismiss }) => {
  const isApproved = APPROVED_TYPES.includes(event.notificationType);

  return (
    <div className={`${styles.toast} ${isApproved ? styles.approved : styles.rejected}`}>
      <div className={styles.iconWrapper}>
        {isApproved
          ? <FiCheck className={styles.icon} />
          : <FiXCircle className={styles.icon} />
        }
      </div>
      <div className={styles.content}>
        <p className={styles.title}>{getTitle(event.notificationType)}</p>
        {event.itemName && (
          <p className={styles.item}>{event.itemName}</p>
        )}
        {event.reviewedBy && (
          <p className={styles.reviewer}>
            {isApproved ? 'Godkendt' : 'Afvist'} af {event.reviewedBy.firstName} {event.reviewedBy.lastName}
          </p>
        )}
      </div>
      <button className={styles.close} onClick={() => onDismiss(event.id)}>
        <FiX />
      </button>
    </div>
  );
};

export default StaffToastItem;