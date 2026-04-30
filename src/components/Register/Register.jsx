import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import Button from '../common/Button/Button';
import Input from '../common/Input/Input';
import Notification from '../common/Notification/Notification';
import Logo from '../common/Logo/Logo';
import styles from './Register.module.css';
import SplitLayout from '../../layouts/SplitLayout/SplitLayout';
import authService from '../../services/authService';

const errorTranslations = {
  'First name must be at least 2 characters':
    'Fornavn skal være mindst 2 tegn.',
  'Last name must be at least 2 characters':
    'Efternavn skal være mindst 2 tegn.',
  'Password must be at least 8 characters':
    'Adgangskoden skal være mindst 8 tegn.',
  'Password must contain at least one uppercase letter':
    'Adgangskoden skal indeholde mindst ét stort bogstav.',
  'A user with this email already exists':
    'Der findes allerede en bruger med denne email.',
};

const Register = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [firstNameError, setFirstNameError] = useState(false);
  const [lastNameError, setLastNameError] = useState(false);
  const [emailError, setEmailError] = useState(false);
  const [passwordError, setPasswordError] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  const handleRegister = async (event) => {
    event.preventDefault();

    if (password !== confirmPassword) {
      setPasswordError(true);
      setErrorMessage('Password skal være ens');
      setTimeout(() => setErrorMessage(null), 3000);
      return;
    }

    setErrorMessage(null);
    setPasswordError(false);

    const newUser = {
      firstName: firstName,
      lastName: lastName,
      email: email,
      password: password,
    };

    console.log(newUser);

    try {
      const createdUser = await authService.register(newUser);

      setSuccessMessage(
        `Velkommen ${createdUser.firstName} ${createdUser.lastName}. Du viderstilles til login `,
      );

      setTimeout(() => {
        setSuccessMessage(null);
        navigate('/login');
      }, 2000);
    } catch (error) {
      const translatedMessage =
        errorTranslations[error.message] ||
        'Der opstod en fejl. Tjek dine indtastninger.';
      setErrorMessage(translatedMessage);

      const backendMsg = (error.message || '').toLowerCase();

      setEmailError(false);
      setPasswordError(false);
      setFirstNameError(false);
      setLastNameError(false);

      if (backendMsg.includes('email')) {
        setEmailError(true);
      }

      if (backendMsg.includes('password')) {
        setPasswordError(true);
      }

      if (backendMsg.includes('first name')) {
        setFirstNameError(true);
      }

      if (backendMsg.includes('last name')) {
        setLastNameError(true);
      }

      setTimeout(() => setErrorMessage(null), 5000);
    }
  };

  const handleCancel = () => {
    navigate('/');
  };

  return (
    <SplitLayout>
      <Logo size="lg" className={styles.logo} />

      <h1 className={styles.title}>Opret bruger</h1>

      <p className={styles.alreadyUser}>
        Allerede bruger?{' '}
        <Link to="/login" className={styles.loginLink}>
          Log ind
        </Link>
      </p>

      <h2 className={styles.subTitle}>Få adgang til dit digitale køkken</h2>

      <Notification message={errorMessage} type="error" />
      <Notification message={successMessage} type="success" />

      <form className={styles.form} onSubmit={handleRegister}>
        <Input
          label="Email adresse"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={'Email'}
          hasError={emailError}
          required
        />

        <Input
          label="Fornavn"
          type="text"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          placeholder={'Fornavn'}
          hasError={firstNameError}
          required
        />

        <Input
          label="Efternavn"
          type="text"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          placeholder={'Efternavn'}
          hasError={lastNameError}
          required
        />

        <Input
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder={'Password'}
          hasError={passwordError}
          required
        />

        <Input
          label="Bekræft password"
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          placeholder={'Bekræft password'}
          hasError={passwordError}
          required
        />

        <div className={styles.buttonContainer}>
          <Button type="submit" variant="primary" name={'Opret bruger'} />

          <Button onClick={handleCancel} variant="danger" name={'Fortryd'} />
        </div>
      </form>
    </SplitLayout>
  );
};

export default Register;
