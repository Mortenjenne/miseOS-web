import { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../common/Button/Button';
import Input from '../common/Input/Input';
import Logo from '../common/Logo/Logo';
import Notification from '../common/Notification/Notification';
import styles from './LoginForm.module.css';
import { useLogin } from '../../hooks/useLogin';

const errorTranslations = {
  'Invalid email or password': 'Email eller adgangskode er forkert.',
  'Missing email or password': 'Du skal udfylde både email og adgangskode.',
};

const LoginForm = () => {
  const { email, setEmail, password, setPassword, errorMessage, handleLogin } = useLogin();

  return (
    <>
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
    </>
  );
};

export default LoginForm;
