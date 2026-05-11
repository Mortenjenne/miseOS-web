import styles from './StatusBar.module.css';
import { FiLoader, FiCheck } from 'react-icons/fi';

const StatusBar = ({ messages, isWorking }) => {
  return (
    <div className={styles.container}>
      {messages.map((msg, index) => {
        const isLast = index === messages.length - 1;
        return (
          <div
            key={index}
            className={`${styles.item} ${isLast && isWorking ? styles.active : styles.done}`}
          >
            {isLast && isWorking ? (
              <FiLoader className={styles.spinner} />
            ) : (
              <FiCheck className={styles.check} />
            )}
            <span>{msg}</span>
          </div>
        );
      })}
    </div>
  );
};

export default StatusBar;
