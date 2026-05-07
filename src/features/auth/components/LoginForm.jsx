import { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../../../components/common/Button/Button';
import Input from '../../../components/common/Input/Input';
import Logo from '../../../components/common/Logo/Logo';
import Notification from '../../../components/common/Notification/Notification';
import { useLogin } from '../../../hooks/useLogin';
import FormLayout from '../../../layouts/FormLayout/FormLayout';

const errorTranslations = {
  'Invalid email or password': 'Email eller adgangskode er forkert.',
  'Missing email or password': 'Du skal udfylde både email og adgangskode.',
};

const LoginForm = () => {
  const { email, setEmail, password, setPassword, errorMessage, handleLogin } =
    useLogin();

  return (
    <>
      <Notification message={errorMessage} type="error" />

      <FormLayout onSubmit={handleLogin}>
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
      </FormLayout>
    </>
  );
};

export default LoginForm;
