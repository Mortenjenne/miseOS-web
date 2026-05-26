import { useEffect, useState } from 'react';
import menuService from '../services/menuService';

const useCurrentMenu = () => {
  const [menu, setMenu] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCurrent = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const data = await menuService.getCurrentWeekMenu();
        setMenu(data);
      } catch (error) {
        setError(error);
        setMenu(null);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCurrent();
  }, []);

  return { menu, setMenu, isLoading, error };
};

export default useCurrentMenu;
