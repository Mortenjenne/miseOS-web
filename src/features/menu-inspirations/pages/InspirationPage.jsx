import styles from './InspirationPage.module.css';
import Button from '../../../components/common/Button/Button';
import { useEffect, useState } from 'react';
import inspirationService from '../services/inspirationService';
import Notification from '../../../components/common/Notification/Notification';
import StatusBar from '../components/StatusBar/StatusBar';
import InspirationCard from '../components/InspirationCard/InspirationCard';
import PageHeader from '../../../components/layout/PageHeader/PageHeader';
import { useOutletContext } from 'react-router';

const InspirationPage = () => {
  const { inspirations, setInspirations, hasGenerated, setHasGenerated } = useOutletContext();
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

  return (
    <div className={styles.pageContainer}>
      <PageHeader
        title="Menu Inspiration"
        subtitle="Få AI-genereret inspiration til den kommende uges menu baseret på vejr og sæson."
      />

      <div className={styles.actionContainer}>
        {!hasGenerated && (
          <Button
            name={isStreaming ? 'Genererer forslag...' : 'Hent inspiration'}
            onClick={handleShowSuggestions}
            type="primary"
            disabled={isStreaming}
          />
        )}

        {hasGenerated && (
          <Button
            name={isStreaming ? 'Genererer forslag...' : 'Generér nye forslag'}
            onClick={handleShowSuggestions}
            variant="primary"
            disabled={isStreaming}
          />
        )}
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
          <InspirationCard key={index} dish={dish} />
        ))}
      </div>
    </div>
  );
};

export default InspirationPage;
