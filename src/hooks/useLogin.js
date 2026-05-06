import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../services/authService';

const errorTranslations = {
  'Invalid email or password': 'Email eller adgangskode er forkert.',
  'Missing email or password': 'Du skal udfylde både email og adgangskode.',
};

export const useLogin = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState(null);

  const handleLogin = async (event) => {
    event.preventDefault();
    try {
      const user = await authService.login({ email, password });
      console.log(user);
    } catch (error) {
      setErrorMessage(
        errorTranslations[error.message] || 'Forkert email eller adgangskode',
      );
      setTimeout(() => setErrorMessage(null), 5000);
    }
  };

  return { email, setEmail, password, setPassword, errorMessage, handleLogin };
};
