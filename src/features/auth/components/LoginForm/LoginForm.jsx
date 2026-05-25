import { useState } from 'react';
import { useAuth } from '../../../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { FiMail, FiLock } from 'react-icons/fi';
import Button from '../../../../components/ui/Button/Button';
import Input from '../../../../components/ui/Input/Input';
import Notification from '../../../../components/ui/Notification/Notification';
import FormLayout from '../../../../layouts/FormLayout/FormLayout';
import authService from '../../services/authService';

const errorTranslations = {
  'Invalid email or password': 'Email eller adgangskode er forkert.',
  'Missing email or password': 'Du skal udfylde både email og adgangskode.',
};

const roleRoutes = {
  HEAD_CHEF: '/admin/dashboard',
  SOUS_CHEF: '/admin/dashboard',
  LINE_COOK: '/kitchen',
  CUSTOMER: '/',
};

const LoginForm = () => {
  const { login: saveSession } = useAuth();
  const [errorMessage, setErrorMessage] = useState(null);
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState({
    email: '',
    password: '',
  });

  const handleLogin = async (event) => {
    event.preventDefault();
    setErrorMessage(null);

    try {
      const data = await authService.login(credentials);
      saveSession(data, data.token);
      const destination = roleRoutes[data.userRole] || '/';
      navigate(destination);
    } catch (error) {
      setErrorMessage(
        errorTranslations[error.message] || 'Der opstod en fejl ved login.',
      );
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCredentials((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <>
      <Notification message={errorMessage} type="error" inline={true} />
      <FormLayout onSubmit={handleLogin}>
        <Input
          label="Email adresse"
          type="email"
          name="email"
          value={credentials.email}
          onChange={handleChange}
          placeholder={'Email'}
          icon={<FiMail size={16} />}
          required
        />

        <Input
          label="Password"
          type="password"
          name="password"
          value={credentials.password}
          onChange={handleChange}
          placeholder={'Password'}
          icon={<FiLock size={16} />}
          required
        />

        <Button type="submit" variant="primary" name={'Log ind'} />
      </FormLayout>
    </>
  );
};

export default LoginForm;
