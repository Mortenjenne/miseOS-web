import { Link, useNavigate } from 'react-router-dom';
import Logo from '../../../../components/ui/Logo/Logo';
import RegisterForm from '../../components/RegisterForm/RegisterForm';
import styles from './RegisterPage.module.css';

const RegisterPage = () => {
  const navigate = useNavigate();

  return (
    <>
      <Logo size="lg" className={styles.logo} />
      <h1 className={styles.title}>Opret bruger</h1>
      <p className={styles.subtitle}>Få adgang til dit digitale køkken</p>

      <p className={styles.alreadyUser}>
        Allerede bruger?{' '}
        <Link to="/login" className={styles.loginLink}>Log ind</Link>
      </p>

      <RegisterForm onCancel={() => navigate('/')} />
    </>
  );
};

export default RegisterPage;
