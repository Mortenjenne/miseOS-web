import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../common/Button/Button';
import Input from '../common/Input/Input';
import Logo from '../common/Logo/Logo';
import Notification from '../common/Notification/Notification';
import authService from '../../services/authService';
import styles from './Login.module.css';
import SplitLayout from '../../layouts/SplitLayout/SplitLayout';

const errorTranslations = {
  'Invalid email or password': 'Email eller adgangskode er forkert.',
  'Missing email or password': 'Du skal udfylde både email og adgangskode.',
};

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [user, setUser] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);

  const handleLogin = async (event) => {
    event.preventDefault();

    try {
      const user = await authService.login({ email, password });
      console.log(user);
      setUser(user);
      setEmail('');
      setPassword('');
      //navigate("/dashboard");
    } catch (error) {
      setErrorMessage(
        errorTranslations[error.message] || 'Forkert email eller adgangskode',
      );
      setTimeout(() => {
        setErrorMessage(null);
      }, 5000);
    }
  };

  return (
    <SplitLayout>
      <Logo size="lg" className={styles.logo} />

      <h1 className={styles.title}>Log ind med din email</h1>

      <Notification message={errorMessage} type="error" />

      <form className={styles.form} onSubmit={handleLogin}>
        <Input
          label="Email adresse"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={'Email'}
          required
        />

        <Input
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder={'Password'}
          required
        />

        <Button type="submit" variant="primary" name={'Log ind'} />
      </form>

      <p className={styles.noAccount}>
        Ingen bruger ?
        <Link to="/register" className={styles.signUpBtn}>
          Opret bruger
        </Link>
      </p>
    </SplitLayout>
  );
};

export default Login;
