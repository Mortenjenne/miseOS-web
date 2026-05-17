import { useState, useEffect } from 'react';
import allergenService from '../services/allergenService';

const useAllergens = () => {
  const [allergens, setAllergens] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

useEffect(() => {
  const fetchAll = async () => {
    try {
      const data = await allergenService.getAll();
      setAllergens(data);
    } catch (error) {
      setError(error);
    } finally {
      setLoading(false);
    }
  };

  fetchAll();
}, []);

  return { allergens, loading, error };
};

export default useAllergens;
