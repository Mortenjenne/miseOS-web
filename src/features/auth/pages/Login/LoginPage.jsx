import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import { useAuth } from '../../../../context/AuthContext';
import Notification from '../../../../components/common/Notification/Notification';
import Logo from '../../../../components/common/Logo/Logo';
import LoginForm from '../../components/LoginForm/LoginForm';
import styles from './LoginPage.module.css';

const LoginPage = () => {

  const { authMessage, setAuthMessage } = useAuth();

   useEffect(() => {
    return () => setAuthMessage(null);
  }, []);

  return (
    <>
      <Logo size="lg" className={styles.logo} />
      <h1 className={styles.title}>Log ind med din email</h1>

      {authMessage && <Notification message={authMessage} type="error" />}

      <LoginForm />

      <p className={styles.noAccount}>
        Ingen bruger?{' '}
        <Link to="/register" className={styles.signUpBtn}>
          Opret bruger
        </Link>
      </p>
    </>
  );
};

export default LoginPage;
