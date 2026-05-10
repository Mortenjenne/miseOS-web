import styles from './SuggestionEditForm.module.css';
import Notification from '../../../../components/common/Notification/Notification';
import FormLayout from '../../../../layouts/FormLayout/FormLayout';
import Input from '../../../../components/common/Input/Input';
import Textarea from '../../../../components/common/Input/Textarea';
import AllergenSelector from '../../../../components/common/AllergenSelector/AllergenSelector';
import Button from '../../../../components/common/Button/Button';
import { validateField } from '../../../../utils/validators';
import { useState } from 'react';

const SuggestionEditForm = ({ suggestion, allergens, onSubmit, handleEdit }) => {
  const [formData, setFormData] = useState({
  nameDA: suggestion.nameDA,
  descriptionDA: suggestion.descriptionDA,
  allergenIds: suggestion.allergenIds || []
});

  const [errors, setErrors] = useState({
    nameDA: false,
    descriptionDA: false,
  });

  const [errorMessage, setErrorMessage] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleToggleAllergen = (id) => {
    setFormData((prev) => ({
      ...prev,
      allergenIds: prev.allergenIds.includes(id)
        ? prev.allergenIds.filter((allergenId) => allergenId !== id)
        : [...prev.allergenIds, id],
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const nameError = validateField('nameDA', formData.nameDA);
    const descriptionError = validateField(
      'descriptionDA',
      formData.descriptionDA,
    );

    const newErrors = {
      nameDA: !!nameError,
      descriptionDA: !!descriptionError,
    };

    const firstMessage = nameError || descriptionError || null;

    if (firstMessage) {
      setErrors(newErrors);
      setErrorMessage(firstMessage);
      setSuccessMessage(null);
      return;
    }

    setErrors({ nameDA: false, descriptionDA: false, targetWeek: false });
    setErrorMessage(null);

    try {
      await onSubmit(formData);
      setSuccessMessage('Forslag opdateret!');
      setTimeout(() => setSuccessMessage(null), 5000);
    } catch (error) {
      setErrorMessage(error.message || 'Kunne ikke opdatere forslaget.');
      setTimeout(() => setErrorMessage(null), 10000);
    }
  };

  return (
    <>
      <Notification message={errorMessage} type="error" />
      <Notification message={successMessage} type="success" />

      <FormLayout onSubmit={handleSubmit}>
        <Input
          label="Rettens titel"
          type="text"
          name="nameDA"
          value={formData.nameDA}
          onChange={handleChange}
          hasError={errors.nameDA}
          required
        />

        <Textarea
          label="Rettens beskrivelse"
          name="descriptionDA"
          value={formData.descriptionDA}
          onChange={handleChange}
          hasError={errors.descriptionDA}
          required
          maxLength={200}
        />

        <AllergenSelector
          allergens={allergens}
          selectedIds={formData.allergenIds}
          onToggle={handleToggleAllergen}
        />
        
        <div className={styles.actions}>
        <Button type="submit" variant="primary" name="Opdater forslag" />
        <Button onClick={handleEdit} variant='highlight' name="Fortryd" />
        </div>
      </FormLayout>
    </>
  );
};

export default SuggestionEditForm;
