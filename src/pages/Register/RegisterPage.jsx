import { Link, useNavigate } from 'react-router-dom';
import SplitLayout from '../../layouts/SplitLayout/SplitLayout';
import Logo from '../../components/common/Logo/Logo';
import RegisterForm from '../../components/RegisterForm/RegisterForm';
import styles from './RegisterPage.module.css';

const RegisterPage = () => {
  const navigate = useNavigate();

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

      <RegisterForm onCancel={handleCancel} />
    </SplitLayout>
  );
};

export default RegisterPage;
