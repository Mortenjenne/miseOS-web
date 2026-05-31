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
  const { user, token } = useAuth();
  const isAdmin = user?.userRole === 'HEAD_CHEF' || user?.userRole === 'SOUS_CHEF';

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
  }, [token, refreshSnapshot]);

  const dismissStaffEvent = useCallback((id) => {
    setStaffEvents((prev) => prev.filter((e) => e.id !== id));
  }, []);

  const handleMessage = useCallback((message) => {
    const { notificationType, category, count } = message;

    if (
      notificationType === 'NEW_INGREDIENT_REQUEST' ||
      notificationType === 'NEW_DISH_SUGGESTION' ||
      notificationType === 'PENDING_COUNT_UPDATED'
    ) {
      setSnapshot((prev) => {
        const next = {
          ...prev,
          ...(category === 'INGREDIENT_REQUEST' && {
            pendingIngredientRequests: count,
          }),
          ...(category === 'DISH_SUGGESTION' && {
            pendingDishSuggestions: count,
          }),
        };
        return {
          ...next,
          totalPending: next.pendingIngredientRequests + next.pendingDishSuggestions,
        };
      });
      return;
    }

    if (
      [
        'REQUEST_APPROVED',
        'REQUEST_REJECTED',
        'SUGGESTION_APPROVED',
        'SUGGESTION_REJECTED',
      ].includes(notificationType)
    ) {
      setStaffEvents((prev) => [
        ...prev,
        { ...message, id: crypto.randomUUID() },
      ]);
    }
  }, []);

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
