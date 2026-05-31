import styles from './InspirationPage.module.css';
import Button from '../../../components/ui/Button/Button';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import inspirationService from '../services/inspirationService';
import Notification from '../../../components/ui/Notification/Notification';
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
    navigate('/kitchen/suggestions', {
      state: { inspirationDish: dish },
    });
  };

  return (
    <div className={styles.pageContainer}>
      <div className={styles.topRow}>
        <PageHeader
          title="Menu Inspiration"
          subtitle="Få AI-genererede menuidéer baseret på vejr, sæson og dit køkken"
        />
        {hasGenerated && (
          <div className={styles.pageAction}>
            <Button
              name={isStreaming ? 'Genererer...' : 'Generér nye forslag'}
              onClick={handleShowSuggestions}
              variant="secondary"
              disabled={isStreaming}
            />
          </div>
        )}
      </div>

      <Notification type="error" message={error} inline={true} />

      {statusMessages.length > 0 && (
        <StatusBar
          messages={statusMessages}
          isWorking={isStreaming || statusQueue.length > 0}
        />
      )}

      {!hasGenerated && !isStreaming && statusMessages.length === 0 && (
        <div className={styles.emptyState}>
          <p className={styles.emptyTitle}>Klar til dagens inspiration?</p>
          <p className={styles.emptySubtext}>
            AI'en analyserer vejr, sæson og dit køkken og foreslår retter du kan
            bruge som udgangspunkt.
          </p>
          <Button
            name="Hent inspiration"
            onClick={handleShowSuggestions}
            variant="primary"
          />
        </div>
      )}

      <div className={styles.grid}>
        {inspirations.map((dish, index) => (
          <InspirationCard
            label={'Brug som forslag'}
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
