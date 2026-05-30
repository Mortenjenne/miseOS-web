import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from 'react';
import { useAuth } from './AuthContext';
import notificationService from '../features/notifications/services/notificationService';
import useNotificationWebSocket from '../features/notifications/hooks/useNotificationWebSocket';

const RealtimeNotificationsContext = createContext(null);

export const RealtimeNotificationsProvider = ({ children }) => {
  const { user } = useAuth();
  const token = localStorage.getItem('token');
  const isAdmin =
    user?.userRole === 'HEAD_CHEF' || user?.userRole === 'SOUS_CHEF';

  const [snapshot, setSnapshot] = useState({
    pendingDishSuggestions: 0,
    pendingIngredientRequests: 0,
    totalPending: 0,
  });

  const [staffEvents, setStaffEvents] = useState([]);

  const refreshSnapshot = useCallback(async () => {
    if (!isAdmin) {
      return;
    }
    try {
      const data = await notificationService.getSnapShot();
      setSnapshot(data);
    } catch (error) {
      console.log(error);
    }
  }, [isAdmin]);

  useEffect(() => {
    if (token) {
      refreshSnapshot();
    }
  }, [token]);

  const dismissStaffEvent = useCallback((id) => {
    setStaffEvents((prev) => prev.filter((e) => e.id !== id));
  }, []);

  const handleMessage = useCallback( (message) => {
      const { notificationType } = message;

      if (
        notificationType === 'PENDING_COUNT_UPDATED' ||
        notificationType === 'NEW_INGREDIENT_REQUEST' ||
        notificationType === 'NEW_DISH_SUGGESTION'
      ) {
        refreshSnapshot();
        return;
      }

      if (
        notificationType === 'REQUEST_APPROVED' ||
        notificationType === 'REQUEST_REJECTED' ||
        notificationType === 'SUGGESTION_APPROVED' ||
        notificationType === 'SUGGESTION_REJECTED'
      ) {
        setStaffEvents((prev) => [
          ...prev,
          { ...message, id: crypto.randomUUID() },
        ]);
      }
    },
    [refreshSnapshot],
  );

  useNotificationWebSocket(token, handleMessage);

  return (
    <RealtimeNotificationsContext.Provider
      value={{ snapshot, refreshSnapshot, staffEvents, dismissStaffEvent }}
    >
      {children}
    </RealtimeNotificationsContext.Provider>
  );
};

export const useRealtimeNotifications = () =>
  useContext(RealtimeNotificationsContext);
