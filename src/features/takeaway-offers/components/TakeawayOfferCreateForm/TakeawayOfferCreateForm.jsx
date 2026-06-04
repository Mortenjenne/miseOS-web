import styles from './TakeawayOfferCreateForm.module.css';
import Input from '../../../../components/ui/Input/Input';
import Button from '../../../../components/ui/Button/Button';
import FormLayout from '../../../../components/layout/FormLayout/FormLayout';
import Card from '../../../../components/ui/Card/Card';
import Select from '../../../../components/forms/Select/Select';
import { useState } from 'react';
import { useNotification } from '../../../../context/NotificationContext';
import { validateTakeawayOffer } from '../../utils/validateOffer';

const TakeawayOfferCreateForm = ({ dishes, onSubmit, onCancel }) => {
  const { notify } = useNotification();
  const [form, setForm] = useState({
    dishId: '',
    offeredPortions: '',
    price: '',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const dishOptions = dishes.map((d) => ({
    value: d.id,
    label: d.nameDA,
  }));

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSelectChange = (name) => (value) => {
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const { errors: newErrors, hasErrors } = validateTakeawayOffer(form);

    if (hasErrors) {
      setErrors(newErrors);
      return;
    }

    try {
      setIsSubmitting(true);
      await onSubmit({
        dishId: Number(form.dishId),
        offeredPortions: Number(form.offeredPortions),
        price: parseFloat(form.price),
      });
      notify('success', 'Takeaway-tilbud oprettet!');
      onCancel();
    } catch (error) {
      notify('error', error.message || 'Kunne ikke oprette tilbud');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.contentWrapper}>
      <Card variant="flat">
        <div className={styles.cardHeader}>
          <h2>Nyt tilbud</h2>
        </div>

        <FormLayout onSubmit={handleSubmit}>
          <Select
            label="Ret"
            name="dishId"
            value={form.dishId}
            onChange={handleSelectChange('dishId')}
            options={dishOptions}
            placeholder="Vælg en ret"
            hasError={!!errors.dishId}
            errorMessage={errors.dishId}
          />

          <div className={styles.row}>
            <Input
              label="Antal portioner"
              type="number"
              name="offeredPortions"
              value={form.offeredPortions}
              onChange={handleChange}
              placeholder="Fx. 20"
              hasError={!!errors.offeredPortions}
              errorMessage={errors.offeredPortions}
            />
            <Input
              label="Pris (kr.)"
              type="number"
              name="price"
              value={form.price}
              onChange={handleChange}
              placeholder="Fx. 65"
              hasError={!!errors.price}
              errorMessage={errors.price}
            />
          </div>

          <div className={styles.actions}>
            <Button onClick={onCancel} variant="secondary" name="Fortryd" />

            <Button
              type="submit"
              variant="primary"
              name={isSubmitting ? 'Opretter...' : 'Opret tilbud'}
              disabled={isSubmitting}
            />
          </div>
        </FormLayout>
      </Card>
    </div>
  );
};

export default TakeawayOfferCreateForm;
