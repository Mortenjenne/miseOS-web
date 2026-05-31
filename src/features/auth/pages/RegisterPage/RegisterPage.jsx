import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import Logo from '../../../../components/ui/Logo/Logo';
import RegisterForm from '../../components/RegisterForm/RegisterForm';
import Notification from '../../../../components/ui/Notification/Notification';
import authService from '../../services/authService';
import { authErrorTranslations } from '../../utils/errorTranslations';
import styles from './RegisterPage.module.css';

const RegisterPage = () => {
  const navigate = useNavigate();
  const [formSuccess, setFormSuccess] = useState(null);

  const handleRegister = async (formData) => {
    const createdUser = await authService.register(formData);
    setFormSuccess( `Velkommen ${createdUser.firstName} ${createdUser.lastName}. Du viderestilles til login...`);
    setTimeout(() => navigate('/login'), 1500);
  };

  return (
    <>
      <Logo size="lg" className={styles.logo} />
      <h1 className={styles.title}>Opret bruger</h1>
      <p className={styles.subtitle}>Få adgang til dit digitale køkken</p>

      <p className={styles.alreadyUser}>
        Allerede bruger?{' '}
        <Link to="/login" className={styles.loginLink}>
          Log ind
        </Link>
      </p>

      <Notification message={formSuccess} type="success" inline={true} />

      <RegisterForm onSubmit={handleRegister} onCancel={() => navigate('/')} />
    </>
  );
};

export default RegisterPage;
