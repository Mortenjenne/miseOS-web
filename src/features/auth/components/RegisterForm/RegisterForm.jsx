import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Input from '../../../../components/common/Input/Input';
import Button from '../../../../components/common/Button/Button';
import Notification from '../../../../components/common/Notification/Notification';
import authService from '../../services/authService';
import styles from './RegisterForm.module.css';
import { validateRegistration } from '../../../../utils/validators';
import FormLayout from '../../../../layouts/FormLayout/FormLayout';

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

const RegisterForm = ({ onCancel }) => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    password: '',
    confirmPassword: '',
  });

  const [errors, setErrors] = useState({
    email: false,
    firstName: false,
    lastName: false,
    password: false,
  });

  const [errorMessage, setErrorMessage] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleRegister = async (event) => {
    event.preventDefault();

    const {
      errors: validationErrors,
      message,
      hasErrors,
    } = validateRegistration(formData);

    if (hasErrors) {
      setErrors(validationErrors);
      setErrorMessage(message);
      setTimeout(() => setErrorMessage(null), 5000);
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setErrors((prev) => ({
        ...prev,
        password: true,
      }));

      setErrorMessage('Password skal være ens');
      setTimeout(() => setErrorMessage(null), 3000);
      return;
    }

    setErrorMessage(null);
    setErrors({
      email: false,
      firstName: false,
      lastName: false,
      password: false,
    });

    const { confirmPassword, ...newUser } = formData;

    try {
      const createdUser = await authService.register(newUser);
      setSuccessMessage(
        `Velkommen ${createdUser.firstName} ${createdUser.lastName}. Du viderestilles til login...`,
      );
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } catch (error) {
      console.log(error);
      const translatedMessage =
        errorTranslations[error.message] ||
        'Der opstod en fejl. Tjek dine indtastninger.';
      setErrorMessage(translatedMessage);

      const backendMsg = (error.message || '').toLowerCase();
      setErrors({
        email: backendMsg.includes('email'),
        password: backendMsg.includes('password'),
        firstName: backendMsg.includes('first name'),
        lastName: backendMsg.includes('last name'),
      });

      setTimeout(() => setErrorMessage(null), 5000);
    }
  };

  return (
    <>
      <Notification message={errorMessage} type="error" />
      <Notification message={successMessage} type="success" />

      <FormLayout onSubmit={handleRegister}>
        <Input
          label="Email adresse"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Email"
          hasError={errors.email}
          required
        />
        <Input
          label="Fornavn"
          type="text"
          name="firstName"
          value={formData.firstName}
          onChange={handleChange}
          placeholder="Fornavn"
          hasError={errors.firstName}
          required
        />
        <Input
          label="Efternavn"
          type="text"
          name="lastName"
          value={formData.lastName}
          onChange={handleChange}
          placeholder="Efternavn"
          hasError={errors.lastName}
          required
        />
        <Input
          label="Password"
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Password"
          hasError={errors.password}
          required
        />
        <Input
          label="Bekræft password"
          type="password"
          name="confirmPassword"
          value={formData.confirmPassword}
          onChange={handleChange}
          placeholder="Bekræft password"
          hasError={errors.password}
          required
        />

        <div className={styles.buttonContainer}>
          <Button type="submit" variant="primary" name="Opret bruger" />

          <Button
            type="button"
            onClick={onCancel}
            variant="danger"
            name="Fortryd"
          />
        </div>
      </FormLayout>
    </>
  );
};

export default RegisterForm;
