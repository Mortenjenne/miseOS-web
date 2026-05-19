import styles from './StationEditForm.module.css';
import FormLayout from '../../../../layouts/FormLayout/FormLayout';
import Input from '../../../../components/ui/Input/Input';
import Button from '../../../../components/ui/Button/Button';
import { validateField } from '../../../../utils/validation/fieldValidators';
import { useState } from 'react';

const StationEditForm = ({ station, onSubmit, handleToggleEdit }) => {
  const [formData, setFormData] = useState({
    name: station.name,
    description: station.description,
  });

  const [errors, setErrors] = useState({
    name: '',
    description: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const newErrors = {
      nameDA: validateField('name', formData.name),
      descriptionDA: validateField('description', formData.description),
    };

    setErrors(newErrors);

    const hasErrors = Object.values(newErrors).some(Boolean);

    if (hasErrors) return;

    try {
      setIsSubmitting(true);
      await onSubmit(formData);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <FormLayout onSubmit={handleSubmit}>
        <Input
          label="Stationsnavn"
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          hasError={!!errors.name}
          errorMessage={errors.name}
          required
        />

        <Input
          label="Stationsbeskrivelse"
          type="text"
          name="description"
          value={formData.description}
          onChange={handleChange}
          hasError={!!errors.description}
          errorMessage={errors.description}
          required
        />

        <div className={styles.actions}>
          <Button
            type="submit"
            variant="primary"
            name={isSubmitting ? 'Opdaterer...' : 'Opdater station'}
          />
          <Button
            onClick={handleToggleEdit}
            variant="secondary"
            name="Fortryd"
          />
        </div>
      </FormLayout>
    </>
  );
};

export default StationEditForm;
