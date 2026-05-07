import { useState } from 'react';
import { useAuth } from '../../../../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../../../../components/common/Button/Button';
import Input from '../../../../components/common/Input/Input';
import Logo from '../../../../components/common/Logo/Logo';
import Notification from '../../../../components/common/Notification/Notification';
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
  const navigate = useNavigate();

  const [credentials, setCredentials] = useState({
    email: '',
    password: '',
  });

  const [errorMessage, setErrorMessage] = useState(null);

  const handleLogin = async (event) => {
    event.preventDefault();

    try {
      const data = await authService.login(credentials);
      console.log(data);

      saveSession(
        {
          email: data.email,
          role: data.role,
        },
        data.token,
      );

      const destination = roleRoutes[data.role] || '/';
      console.log(destination);
      navigate(destination);
    } catch {
      setErrorMessage(
        errorTranslations[error.message] || 'Der opstod en fejl ved login.',
      );
      setTimeout(() => setErrorMessage(null), 5000);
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
      <Notification message={errorMessage} type="error" />

      <FormLayout onSubmit={handleLogin}>
        <Input
          label="Email adresse"
          type="email"
          name='email'
          value={credentials.email}
          onChange={handleChange}
          placeholder={'Email'}
          required
        />

        <Input
          label="Password"
          type="password"
          name='password'
          value={credentials.password}
          onChange={handleChange}
          placeholder={'Password'}
          required
        />

        <Button type="submit" variant="primary" name={'Log ind'} />
      </FormLayout>
    </>
  );
};

export default LoginForm;
