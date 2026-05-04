
import styles from './Badge.module.css';

const Badge = ({ status, label }) => {

  const statusColorMap = {
    PENDING: styles.warning,
    RESERVED: styles.warning,
    APPROVED: styles.success,
    PAID: styles.success,
    ENABLED: styles.success,
    REJECTED: styles.danger,
    CANCELLED: styles.danger,
    SOLD_OUT: styles.danger,
    DISABLED: styles.neutral,
    DRAFT: styles.neutral
  };

  const colorClass = statusColorMap[status] || styles.neutral;
  const displayLabel = label || status;

  return (
    <span className={`${styles.badge} ${colorClass}`}>
      {displayLabel}
    </span>
  );
};

export default Badge;