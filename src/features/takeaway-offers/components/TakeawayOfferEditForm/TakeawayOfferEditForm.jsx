import Input from '../../../../components/ui/Input/Input';
import Button from '../../../../components/ui/Button/Button';
import FormLayout from '../../../../components/layout/FormLayout/FormLayout';
import FormHeader from '../../../../components/layout/FormHeader/FormHeader';
import { useState } from 'react';
import { validateTakeawayOffer } from '../../utils/validateOffer';
import styles from './TakeawayOfferEditForm.module.css';

const TakeawayOfferEditForm = ({ offer, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    dishId: offer.dish.id,
    offeredPortions: offer.offeredPortions,
    price: offer.price,
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { errors: newErrors, hasErrors } = validateTakeawayOffer(formData);

    if (hasErrors) {
      setErrors(newErrors);
      return;
    }

    try {
      setIsSubmitting(true);
      await onSubmit({
        dishId: formData.dishId,
        offeredPortions: Number(formData.offeredPortions),
        price: parseFloat(formData.price),
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <FormLayout onSubmit={handleSubmit}>
      <FormHeader title="Rediger tilbud" subtitle="Opdater portioner og pris" />
      <Input
        label="Antal portioner"
        type="number"
        name="offeredPortions"
        value={formData.offeredPortions}
        onChange={handleChange}
        hasError={!!errors.offeredPortions}
        errorMessage={errors.offeredPortions}
        required
      />
      <Input
        label="Pris (kr.)"
        type="number"
        name="price"
        value={formData.price}
        onChange={handleChange}
        hasError={!!errors.price}
        errorMessage={errors.price}
        required
      />
      <div className={styles.actions}>
        <Button
          type="submit"
          variant="primary"
          name={isSubmitting ? 'Opdaterer...' : 'Opdater tilbud'}
          disabled={isSubmitting}
        />
        <Button onClick={onCancel} variant="secondary" name="Fortryd" />
      </div>
    </FormLayout>
  );
};

export default TakeawayOfferEditForm;
