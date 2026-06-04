import styles from './DishEditForm.module.css';
import FormLayout from '../../../../components/layout/FormLayout/FormLayout';
import Input from '../../../../components/ui/Input/Input';
import Textarea from '../../../../components/ui/Input/Textarea';
import AllergenSelector from '../../../../components/ui/AllergenSelector/AllergenSelector';
import Button from '../../../../components/ui/Button/Button';
import FormHeader from '../../../../components/layout/FormHeader/FormHeader';
import { validateDish } from '../../utils/validateDish';
import { useState } from 'react';

const DishEditForm = ({ dish, allergens, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    nameDA: dish.nameDA,
    descriptionDA: dish.descriptionDA,
    nameEN: dish.nameEN ?? '',
    descriptionEN: dish.descriptionEN ?? '',
    allergenIds: dish.allergens?.map((a) => a.id) || [],
  });

  const [errors, setErrors] = useState({
    nameDA: '',
    descriptionDA: '',
    nameEN: '',
    descriptionEN: '',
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

    const { errors: validationErrors, hasErrors } = validateDish(
      formData,
      dish.hasTranslations,
    );

    setErrors(validationErrors);

    if (hasErrors) return;

    const payload = {
      ...formData,
      nameEN: formData.nameEN.trim() === '' ? null : formData.nameEN.trim(),
      descriptionEN:
        formData.descriptionEN.trim() === ''
          ? null
          : formData.descriptionEN.trim(),
    };

    try {
      setIsSubmitting(true);
      await onSubmit(payload);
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
          label="Rettens titel (Dansk)"
          type="text"
          name="nameDA"
          value={formData.nameDA}
          onChange={handleChange}
          hasError={!!errors.nameDA}
          errorMessage={errors.nameDA}
        />

        <Input
          label="Rettens titel (Engelsk) (valgfri)"
          type="text"
          name="nameEN"
          value={formData.nameEN}
          onChange={handleChange}
          hasError={!!errors.nameEN}
          errorMessage={errors.nameEN}
        />

        <Textarea
          label="Rettens beskrivelse (Dansk)"
          name="descriptionDA"
          value={formData.descriptionDA}
          onChange={handleChange}
          hasError={!!errors.descriptionDA}
          errorMessage={errors.descriptionDA}
          maxLength={200}
        />

        <Textarea
          label="Rettens beskrivelse (Engelsk) (valgfri)"
          name="descriptionEN"
          value={formData.descriptionEN}
          onChange={handleChange}
          hasError={!!errors.descriptionEN}
          errorMessage={errors.descriptionEN}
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
            name={isSubmitting ? 'Opdaterer...' : 'Opdater ret'}
          />
          <Button onClick={onCancel} variant="secondary" name="Fortryd" />
        </div>
      </FormLayout>
    </>
  );
};

export default DishEditForm;
