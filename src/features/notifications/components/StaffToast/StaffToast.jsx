import styles from './StaffToast.module.css';
import { useRealtimeNotifications } from '../../../../context/RealtimeNotificationsContext';
import StaffToastItem from '../StaffToastItem/StaffToastItem';

const StaffToast = () => {
  const { staffEvents, dismissStaffEvent } = useRealtimeNotifications();

  if (staffEvents.length === 0) {
    return null;
  }

  return (
    <div className={styles.container}>
      {staffEvents.map((event) => (
        <StaffToastItem
          key={event.id}
          event={event}
          onDismiss={dismissStaffEvent}
        />
      ))}
    </div>
  );
};

export default StaffToast;
