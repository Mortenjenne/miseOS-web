import styles from './Notification.module.css';

const Notification = ({ message, type = 'success' }) => {
  if (!message) return null;

  return (
    <div className={`${styles.notification} ${styles[type]}`}>{message}</div>
  );
};

export default Notification;
