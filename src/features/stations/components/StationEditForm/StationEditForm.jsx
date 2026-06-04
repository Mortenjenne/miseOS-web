import styles from './StationEditForm.module.css';
import FormLayout from '../../../../components/layout/FormLayout/FormLayout';
import Input from '../../../../components/ui/Input/Input';
import Button from '../../../../components/ui/Button/Button';
import FormHeader from '../../../../components/layout/FormHeader/FormHeader';
import { validateStation } from '../../utils/validateStation';
import { useState } from 'react';

const StationEditForm = ({ station, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    name: station.name,
    description: station.description,
  });

  const [errors, setErrors] = useState({
    stationName: '',
    description: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

       const { errors: validationErrors, hasErrors } = validateStation(formData);
   
       if (hasErrors) {
         setErrors(validationErrors);
         return;
       }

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
        <FormHeader
          title="Rediger station"
          subtitle="Opdater navn og beskrivelse"
        />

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
          <Button onClick={onCancel} variant="secondary" name="Fortryd" />

          <Button
            type="submit"
            variant="primary"
            name={isSubmitting ? 'Opdaterer...' : 'Opdater station'}
          />
        </div>
      </FormLayout>
    </>
  );
};

export default StationEditForm;
