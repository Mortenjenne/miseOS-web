import { useState, useEffect } from 'react';
import stationService from '../services/stationService';

const useStations = () => {
  const [stations, setStations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

useEffect(() => {
  const fetchAll = async () => {
    try {
      const data = await stationService.getAll();
      setStations(data);
    } catch (error) {
      setError(error);
    } finally {
      setLoading(false);
    }
  };

  fetchAll();
}, []);

  return { stations, loading, error };
};

export default useStations;