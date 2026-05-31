import styles from './DashboardPage.module.css';
import { useOutletContext } from 'react-router';
import { useEffect, useState } from 'react';
import { useNotification } from '../../../context/NotificationContext';
import StatCard from '../components/StatCard/StatCard';
import RequestsCard from '../components/RequestsCard/RequestsCard';
import SuggestionsCard from '../components/SuggestionsCard/SuggestionsCard';
import TakeawayCard from '../components/TakeAwayCard/TakeAwayCard';
import MenuStatusCard from '../components/MenuStatusCard/MenuStatusCard';
import LoadingSpinner from '../../../components/ui/LoadingSpinner/LoadingSpinner';
import dishSuggestionsService from '../../../features/suggestions/services/dishSuggestionService';
import menuService from '../../menus/services/menuService';
import ingredientRequestService from '../../ingredient-requests/services/ingredientRequestService';
import { useRealtimeNotifications } from '../../../context/RealtimeNotificationsContext';

const DashboardPage = () => {
  const { snapshot } = useRealtimeNotifications();
  const [suggestions, setSuggestions] = useState([]);
  const [menus, setMenus] = useState([]);
  const [requests, setRequests] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const { notify } = useNotification();

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const [suggestionsData, menusData, requestsData] = await Promise.all([
          dishSuggestionsService.getAll({ orderBy: 'createdAt', limit: 5 }),
          menuService.getAll({limit: 5}),
          ingredientRequestService.getAll({limit: 5})
        ]);
        setSuggestions(suggestionsData);
        setMenus(menusData);
        setRequests(requestsData);
      } catch (error) {
        notify('error', error.message || 'Noget gik galt');
      } finally {
        setIsLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  return (
    <div className={styles.contentArea}>
      {isLoading || !snapshot ? (
        <LoadingSpinner text="Henter dagens informationer...." inline />
      ) : (
        <>
          <StatCard
            title="Ventende forslag"
            value={snapshot.pendingDishSuggestions}
            subtext="Kræver din godkendelse"
            cols={4}
          />
          <StatCard
            title="Vareanmodninger"
            subtext="Kræver din godkendelse"
            value={snapshot.pendingIngredientRequests}
            cols={4}
          />
          <StatCard
            title="Takeaway i dag"
            subtext="14 portioner til salg"
            value={2}
            cols={4}
          />
          <RequestsCard 
          cols={8}
          requests={requests} 
          />

          <TakeawayCard 
          cols={4} 
          />

          <SuggestionsCard
            cols={6}
            suggestions={suggestions ? suggestions : []}
          />
          <MenuStatusCard 
          cols={6} 
          menus={menus} 
          />
        </>
      )}
    </div>
  );
};

export default DashboardPage;
