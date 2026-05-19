import { useState, useEffect } from 'react';
import styles from './StationManagmentPage.module.css';
import { useNotification } from '../../../../context/NotificationContext';
import stationService from '../../services/stationService';
import PageHeader from '../../../../components/layout/PageHeader/PageHeader';

const StationPage = () => {
  const [stations, setStations] = useState();
  const { notify } = useNotification();
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchStations = async () => {
      try {
        setIsLoading(true);
        const data = await stationService.getAll();
        setStations(data);
      } catch (error) {
        notify(
          'error',
          error.message || 'Noget gik galt ved hentning af stationer',
        );
      } finally {
        setIsLoading(false);
      }
    };
    fetchStations();
  }, []);

  return(
    <div className={styles.pageContainer}>
      <PageHeader
        title="Stations administration"
        subtitle="Administrer stationer"
      />

      

      </div>

  )
};

export default StationPage;
