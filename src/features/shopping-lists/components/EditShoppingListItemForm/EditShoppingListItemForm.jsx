import styles from './EditShoppingListItemForm.module.css';
import { useState } from 'react';
import { useNotification } from '../../../../context/NotificationContext';
import Input from '../../../../components/ui/Input/Input';
import Select from '../../../../components/forms/Select/Select';
import Button from '../../../../components/ui/Button/Button';
import FormLayout from '../../../../layouts/FormLayout/FormLayout';
import { UNIT_OPTIONS } from '../../../ingredient-requests/utils/unitOptions';
import { validateEditShoppingListItem } from '../../../../utils/validation/formValidators/validateShoppingListItem';

const EditShoppingListItemForm = ({ item, onSubmit, onCancel }) => {
  const { notify } = useNotification();
  const [formData, setFormData] = useState({
    quantity: item.quantity,
    unit: item.unit,
    supplier: item.supplier ?? '',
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

  const handleSelectChange = (name) => (value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { errors: newErrors, hasErrors } = validateEditShoppingListItem(formData);

    if (hasErrors) {
      setErrors(newErrors);
      return;
    }
    try {
      setIsSubmitting(true);
      await onSubmit({
        quantity: parseFloat(formData.quantity),
        unit: formData.unit,
        supplier: formData.supplier.trim() || null,
      });
      notify('success', `${item.ingredientName} opdateret`);
      onCancel();
    } catch (error) {
      notify('error', error.message || 'Kunne ikke opdatere varen');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <div className={styles.context}>
        <div className={styles.contextField}>
          <span className={styles.contextLabel}>Ingrediens</span>
          <span className={styles.contextValue}>{item.ingredientName}</span>
        </div>
        {item.notes && (
          <div className={styles.contextField}>
            <span className={styles.contextLabel}>Kilde</span>
            <span className={styles.contextValue}>{item.notes}</span>
          </div>
        )}
      </div>

      <FormLayout onSubmit={handleSubmit}>
        <div className={styles.unitContainer}>
          <Input
            label="Mængde"
            type="number"
            name="quantity"
            value={formData.quantity}
            onChange={handleChange}
            placeholder="Fx. 5"
            hasError={!!errors.quantity}
            errorMessage={errors.quantity}
          />
          <Select
            label="Enhed"
            name="unit"
            value={formData.unit}
            onChange={handleSelectChange('unit')}
            options={UNIT_OPTIONS}
            placeholder="Vælg enhed"
            hasError={!!errors.unit}
            errorMessage={errors.unit}
          />
        </div>

        <Input
          label="Leverandør (valgfri)"
          type="text"
          name="supplier"
          value={formData.supplier}
          onChange={handleChange}
          placeholder="Fx. Arla"
        />

        <div className={styles.actions}>
          <Button
            type="button"
            onClick={onCancel}
            variant="secondary"
            name="Fortryd"
          />
          <Button
            type="submit"
            variant="primary"
            name={isSubmitting ? 'Gemmer...' : 'Gem ændringer'}
            disabled={isSubmitting}
          />
        </div>
      </FormLayout>
    </>
  );
};

export default EditShoppingListItemForm;
