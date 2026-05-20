import styles from './SuggestionEditForm.module.css';
import FormLayout from '../../../../layouts/FormLayout/FormLayout';
import Input from '../../../../components/ui/Input/Input';
import Textarea from '../../../../components/ui/Input/Textarea';
import AllergenSelector from '../../../../components/ui/AllergenSelector/AllergenSelector';
import Button from '../../../../components/ui/Button/Button';
import FormHeader from '../../../../components/layout/FormHeader/FormHeader';
import { validateField } from '../../../../utils/validation/fieldValidators';
import { useState } from 'react';

const SuggestionEditForm = ({
  suggestion,
  allergens,
  onSubmit,
  handleToggleEdit,
}) => {
  const [formData, setFormData] = useState({
    nameDA: suggestion.nameDA,
    descriptionDA: suggestion.descriptionDA,
    allergenIds: suggestion.allergens?.map((a) => a.id) || [],
  });

  const [errors, setErrors] = useState({
    nameDA: '',
    descriptionDA: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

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

    const newErrors = {
      nameDA: validateField('nameDA', formData.nameDA),
      descriptionDA: validateField('descriptionDA', formData.descriptionDA),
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
        <FormHeader
          title="Rediger forslag"
          subtitle="Opdater titel, beskrivelse og allergener"
        />
        <Input
          label="Rettens titel"
          type="text"
          name="nameDA"
          value={formData.nameDA}
          onChange={handleChange}
          hasError={!!errors.nameDA}
          errorMessage={errors.nameDA}
          required
        />

        <Textarea
          label="Rettens beskrivelse"
          name="descriptionDA"
          value={formData.descriptionDA}
          onChange={handleChange}
          hasError={!!errors.descriptionDA}
          errorMessage={errors.descriptionDA}
          required
          maxLength={200}
        />

        <AllergenSelector
          allergens={allergens}
          selectedIds={formData.allergenIds}
          onToggle={handleToggleAllergen}
        />

        <div className={styles.actions}>
          <Button
            type="submit"
            variant="primary"
            name={isSubmitting ? 'Opdaterer...' : 'Opdater forslag'}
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

export default SuggestionEditForm;
