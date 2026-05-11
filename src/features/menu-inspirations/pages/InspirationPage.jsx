import styles from './InspirationPage.module.css';
import Button from '../../../components/common/Button/Button';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import inspirationService from '../services/inspirationService';
import Notification from '../../../components/common/Notification/Notification';
import StatusBar from '../components/StatusBar/StatusBar';
import InspirationCard from '../components/InspirationCard/InspirationCard';
import PageHeader from '../../../components/layout/PageHeader/PageHeader';
import { useOutletContext } from 'react-router';

const InspirationPage = () => {
  const navigate = useNavigate();
  const { inspirations, setInspirations, hasGenerated, setHasGenerated } =
    useOutletContext();
  const [error, setError] = useState(null);
  const [statusMessages, setStatusMessages] = useState([]);
  const [statusQueue, setStatusQueue] = useState([]);
  const [isStreaming, setIsStreaming] = useState(false);

  useEffect(() => {
    if (statusQueue.length === 0) {
      return;
    }

    const timer = setTimeout(() => {
      setStatusMessages((prev) => [...prev, statusQueue[0]]);
      setStatusQueue((prev) => prev.slice(1));
    }, 500);

    return () => clearTimeout(timer);
  }, [statusQueue]);

  const handleShowSuggestions = async () => {
    setInspirations([]);
    setError(null);
    setStatusMessages([]);
    setStatusQueue([]);
    setIsStreaming(true);
    setStatusMessages((prev) => [...prev, 'Forbinder til AI...']);

    await inspirationService.streamInspirations({
      onStatus: (message) => {
        setStatusQueue((prev) => [...prev, message]);
      },
      onDish: (newDish) => {
        setInspirations((prev) => [...prev, newDish]);
      },
      onDone: () => {
        setStatusMessages((prev) => [...prev, 'Færdig! Her er dine forslag']);
        setIsStreaming(false);
        setHasGenerated(true);
      },
      onError: (errorMessage) => {
        setError(errorMessage);
        setIsStreaming(false);
      },
    });
  };

  const handleCreateSuggestion = (dish) => {
    console.log('Ramte her', dish);
    navigate('/kitchen/suggestions', {
      state: { inspirationDish: dish },
    });
  };

  return (
    <div className={styles.pageContainer}>
      <PageHeader
        title="Menu Inspiration"
        subtitle="Få AI-genererede menuidéer baseret på vejr, sæson og dit køkken"
      />

      <div className={styles.actionContainer}>
        <Button
          name={
            isStreaming
              ? 'Genererer forslag...'
              : hasGenerated
                ? 'Generér nye forslag'
                : 'Hent inspiration'
          }
          onClick={handleShowSuggestions}
          variant="primary"
          disabled={isStreaming}
        />
      </div>

      <Notification type="error" message={error} inline={true} />
      {statusMessages.length > 0 && (
        <StatusBar
          messages={statusMessages}
          isWorking={isStreaming || statusQueue.length > 0}
        />
      )}

      <div className={styles.grid}>
        {inspirations.map((dish, index) => (
          <InspirationCard
            key={index}
            dish={dish}
            onClick={() => handleCreateSuggestion(dish)}
          />
        ))}
      </div>
    </div>
  );
};

export default InspirationPage;
