import { AuthProvider } from './context/AuthContext';
import { NotificationProvider } from './context/NotificationContext';
import { RealtimeNotificationsProvider } from './context/RealtimeNotificationsContext';
import AppRoutes from './AppRoutes';

function App() {
  return (
    <AuthProvider>
      <NotificationProvider>
        <RealtimeNotificationsProvider>
          <AppRoutes />
        </RealtimeNotificationsProvider>
      </NotificationProvider>
    </AuthProvider>
  );
}

export default App;
