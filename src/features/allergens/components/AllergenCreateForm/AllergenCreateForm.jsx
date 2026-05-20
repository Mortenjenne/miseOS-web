import styles from './AllergenCreateForm.module.css';
import { useState } from 'react';
import { useNotification } from '../../../../context/NotificationContext';
import FormLayout from '../../../../layouts/FormLayout/FormLayout';
import FormHeader from '../../../../components/layout/FormHeader/FormHeader';
import Button from '../../../../components/ui/Button/Button';
import Input from '../../../../components/ui/Input/Input';
import { validateAllergen } from '../../../../utils/validation/formValidators/validateAllergen';
import { mapAllergenFieldError } from '../../../../utils/errors/allergenErrorMapper';

const emptyForm = {
  nameDA: '',
  nameEN: '',
  descriptionDA: '',
  descriptionEN: '',
  displayNumber: '',
};

const AllergenCreateForm = ({ onSubmit, onCancel }) => {
  const { notify } = useNotification();

  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState(emptyForm);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { errors: validationErrors, hasErrors } = validateAllergen(formData);

    if (hasErrors) {
      setErrors(validationErrors);
      return;
    }

    try {
      setIsSubmitting(true);
      await onSubmit(formData);
    } catch (error) {
      const mappedErrors = mapAllergenFieldError(error);

      if (mappedErrors) {
        setErrors((prev) => ({
          ...prev,
          [mappedErrors.field]: mappedErrors.message,
        }));
      } else {
        notify('error', error.message || 'Noget gik galt');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <FormLayout onSubmit={handleSubmit}>
      <FormHeader
        title="Opret allergen"
        subtitle="Tilføj et nyt allergen til systemet"
      />

      <Input
        label="Navn (Dansk)"
        name="nameDA"
        placeholder="Fx. Sennep"
        value={formData.nameDA}
        onChange={handleChange}
        hasError={!!errors.nameDA}
        errorMessage={errors.nameDA}
        required
      />

      <Input
        label="Navn (Engelsk)"
        name="nameEN"
        placeholder="Fx. Mustard"
        value={formData.nameEN}
        onChange={handleChange}
        hasError={!!errors.nameEN}
        errorMessage={errors.nameEN}
        required
      />

      <Input
        label="Beskrivelse (Dansk)"
        name="descriptionDA"
        placeholder="Fx. Indeholder sennepsfrø"
        value={formData.descriptionDA}
        onChange={handleChange}
        hasError={!!errors.descriptionDA}
        errorMessage={errors.descriptionDA}
        required
      />

      <Input
        label="Beskrivelse (Engelsk)"
        name="descriptionEN"
        placeholder="Fx. Contains mustard seeds"
        value={formData.descriptionEN}
        onChange={handleChange}
        hasError={!!errors.descriptionEN}
        errorMessage={errors.descriptionEN}
        required
      />

      <Input
        label="Display nummer"
        name="displayNumber"
        placeholder="Fx. 15"
        type="number"
        value={formData.displayNumber}
        onChange={handleChange}
        hasError={!!errors.displayNumber}
        errorMessage={errors.displayNumber}
        required
      />

      <div className={styles.actions}>
        <Button
          type="button"
          variant="secondary"
          name="Fortryd"
          onClick={onCancel}
        />
        <Button
          type="submit"
          variant="primary"
          name={isSubmitting ? 'Opretter...' : 'Opret allergen'}
          disabled={isSubmitting}
        />
      </div>
    </FormLayout>
  );
};

export default AllergenCreateForm;
