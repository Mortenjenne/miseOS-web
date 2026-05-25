import { Link, useNavigate } from 'react-router-dom';
import Logo from '../../../../components/ui/Logo/Logo';
import LoginForm from '../../components/LoginForm/LoginForm';
import Button from '../../../../components/ui/Button/Button';
import styles from './LoginPage.module.css';

const LoginPage = () => {
  const navigate = useNavigate();

  return (
    <>
      <Logo size="lg" className={styles.logo} />
      <h1 className={styles.title}>Log ind</h1>
      <p className={styles.subtitle}>Velkommen tilbage til dit digitale køkken</p>

      <LoginForm />

      <p className={styles.noAccount}>
        Ingen bruger?{' '}
        <Link to="/register" className={styles.link}>Opret bruger</Link>
      </p>

      <div className={styles.backWrapper}>
        <Button
          name="Gå til forsiden"
          variant="secondary"
          onClick={() => navigate('/')}
        />
      </div>
    </>
  );
};

export default LoginPage;