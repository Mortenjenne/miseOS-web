import { Link } from 'react-router-dom';
import Logo from '../../../../components/common/Logo/Logo';
import LoginForm from '../../components/LoginForm/LoginForm';
import styles from './LoginPage.module.css';

const LoginPage = () => {

  return (
    <>
      <Logo size="lg" className={styles.logo} />
      <h1 className={styles.title}>Log ind med din email</h1>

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
