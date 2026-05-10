import styles from './InspirationPage.module.css';
import Button from '../../../components/common/Button/Button';
import { useEffect, useState } from 'react';
import inspirationService from '../services/inspirationService';
import StatusBar from '../components/StatusBar/StatusBar';
import InspirationCard from '../components/InspirationCard/InspirationCard';

const InspirationPage = () => {
  const [inspirations, setInspirations] = useState([]);
  const [status, setStatus] = useState('');
  const [error, setError] = useState(null);
  const [statusQueue, setStatusQueue] = useState([]);
  const [isStreaming, setIsStreaming] = useState(false);

  useEffect(() => {
    if(statusQueue.length === 0) {
        return;
    }

    const timer = setTimeout(() =>{
        setStatus(statusQueue[0]);
        setStatusQueue(prev => prev.slice(1));
    }, 800);

    return () => clearTimeout(timer);
  },[statusQueue])

  const handleShowSuggestions = async () => {
    setInspirations([]);
    setError(null);
    setStatus('Forbinder til AI...');
    setStatusQueue([]);
    setIsStreaming(true);

    await inspirationService.streamInspirations({
        onStatus: (message) => {
            setStatusQueue(prev => [...prev, message]);
        },
        onDish: (newDish) => {
            setInspirations((prev) => [...prev, newDish]);
        },
        onDone: () => {
            setStatus('Færdig! Her er dine forslag');
            setIsStreaming(false);
        },
        onError: (errorMessage) => {
            setError(errorMessage);
            setIsStreaming(false);
        }
    });
  };

  return (
    <div className={styles.pageContainer}>
      <header className={styles.header}>
        <h1 className={styles.title}>Menu Inspiration</h1>
        <p className={styles.subtitle}>
          Få AI-genereret inspiration til den kommende uges menu
        </p>
        <Button
          name={
            isStreaming ? 'Genererer forslag...' : 'Start forslags hentning'
          }
          onClick={handleShowSuggestions}
          type="primary"
        />
      </header>

      {error && <div className={styles.error}>{error}</div>}
      {status && <StatusBar status={status} isWorking={isStreaming} />}

      <p>DEBUG STATUS: {status}</p>

      <div className={styles.grid}>
        {inspirations.map((dish, index) => (
          <InspirationCard key={index} dish={dish} />
        ))}
      </div>
    </div>
  );
};

export default InspirationPage;
