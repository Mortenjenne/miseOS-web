import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiUser, FiMail, FiLock } from 'react-icons/fi';
import Input from '../../../../components/ui/Input/Input';
import Button from '../../../../components/ui/Button/Button';
import authService from '../../services/authService';
import styles from './RegisterForm.module.css';
import { validateRegistration } from '../../../../utils/validation/authValidators';
import Notification from '../../../../components/ui/Notification/Notification';
import FormLayout from '../../../../layouts/FormLayout/FormLayout';

const errorTranslations = {
  'A user with this email already exists':
    'Der findes allerede en bruger med denne email.',
  'Password must be at least 8 characters':
    'Adgangskoden skal være mindst 8 tegn.',
  'Password must contain at least one uppercase letter':
    'Adgangskoden skal indeholde mindst ét stort bogstav.',
};

const emptyErrors = {
  firstName: '',
  lastName: '',
  email: '',
  password: '',
  confirmPassword: '',
};

const RegisterForm = ({ onCancel }) => {
  const navigate = useNavigate();
  const [formError, setFormError] = useState(null);
  const [formSuccess, setFormSuccess] = useState(null);

  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    password: '',
    confirmPassword: '',
  });

  const [errors, setErrors] = useState(emptyErrors);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleRegister = async (event) => {
    event.preventDefault();
    setFormError(null);
    setFormSuccess(null);

    const { errors: validationErrors, hasErrors } =
      validateRegistration(formData);

    if (hasErrors) {
      setErrors(validationErrors);
      return;
    }

    setErrors(emptyErrors);
    const { confirmPassword, ...newUser } = formData;

    try {
      setIsSubmitting(true);
      const createdUser = await authService.register(newUser);
      setFormSuccess(
        `Velkommen ${createdUser.firstName} ${createdUser.lastName}. Du viderestilles til login...`,
      );
      setTimeout(() => navigate('/login'), 2000);
    } catch (error) {
      console.log(error);
      const translated =
        errorTranslations[error.message] ||
        'Der opstod en fejl. Tjek dine indtastninger.';
      const msg = (error.message || '').toLowerCase();

      if (msg.includes('email')) {
        setErrors((prev) => ({ ...prev, email: translated }));
      } else if (msg.includes('password')) {
        setErrors((prev) => ({ ...prev, password: translated }));
      } else if (msg.includes('first name')) {
        setErrors((prev) => ({ ...prev, firstName: translated }));
      } else if (msg.includes('last name')) {
        setErrors((prev) => ({ ...prev, lastName: translated }));
      } else {
        setFormError('error', translated);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Notification message={formError} type="error" inline={true} />
      <Notification message={formSuccess} type="success" inline={true} />
      <FormLayout onSubmit={handleRegister}>
        <Input
          label="Fornavn"
          type="text"
          name="firstName"
          value={formData.firstName}
          onChange={handleChange}
          placeholder="Fornavn"
          hasError={!!errors.firstName}
          errorMessage={errors.firstName}
          icon={<FiUser size={16} />}
          required
        />
        <Input
          label="Efternavn"
          type="text"
          name="lastName"
          value={formData.lastName}
          onChange={handleChange}
          placeholder="Efternavn"
          hasError={!!errors.lastName}
          errorMessage={errors.lastName}
          icon={<FiUser size={16} />}
          required
        />
        <Input
          label="Email adresse"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Email"
          hasError={!!errors.email}
          errorMessage={errors.email}
          icon={<FiMail size={16} />}
          required
        />
        <Input
          label="Password"
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Password"
          hasError={!!errors.password}
          errorMessage={errors.password}
          icon={<FiLock size={16} />}
          required
        />
        <Input
          label="Bekræft password"
          type="password"
          name="confirmPassword"
          value={formData.confirmPassword}
          onChange={handleChange}
          placeholder="Bekræft password"
          hasError={!!errors.confirmPassword}
          errorMessage={errors.confirmPassword}
          icon={<FiLock size={16} />}
          required
        />

        <div className={styles.buttonContainer}>
          <Button
            type="submit"
            variant="primary"
            name={isSubmitting ? 'Opretter...' : 'Opret bruger'}
          />
          <Button
            type="button"
            onClick={onCancel}
            variant="highlight"
            name="Fortryd"
          />
        </div>
      </FormLayout>
    </>
  );
};

export default RegisterForm;
