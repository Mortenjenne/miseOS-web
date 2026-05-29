import styles from './CreateShoppingListItemForm.module.css';
import { useState } from 'react';
import { useNotification } from '../../../../context/NotificationContext';
import Input from '../../../../components/ui/Input/Input';
import Select from '../../../../components/forms/Select/Select';
import Button from '../../../../components/ui/Button/Button';
import FormLayout from '../../../../layouts/FormLayout/FormLayout';
import { UNIT_OPTIONS } from '../../../ingredient-requests/utils/unitOptions';
import { validateCreateShoppingListItem } from '../../../../utils/validation/formValidators/validateShoppingListItem';

const emptyForm = {
  ingredientName: '',
  quantity: '',
  unit: '',
  supplier: '',
};

const CreateShoppingListItemForm = ({ onSubmit, onCancel }) => {
  const { notify } = useNotification();
  const [formData, setFormData] = useState(emptyForm);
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
    const { errors: newErrors, hasErrors } =
      validateCreateShoppingListItem(formData);
    if (hasErrors) {
      setErrors(newErrors);
      return;
    }
    try {
      setIsSubmitting(true);
      await onSubmit({
        ingredientName: formData.ingredientName.trim(),
        quantity: parseFloat(formData.quantity),
        unit: formData.unit,
        supplier: formData.supplier.trim() || null,
      });
      notify('success', `${formData.ingredientName} tilføjet`);
      setFormData(emptyForm);
      onCancel();
    } catch (error) {
      notify('error', error.message || 'Kunne ikke oprette varen til listen');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <FormLayout onSubmit={handleSubmit}>
    <div className={styles.unitContainer}>
      <Input
        label="Ingrediensnavn"
        type="text"
        name="ingredientName"
        value={formData.ingredientName}
        onChange={handleChange}
        placeholder="Fx. Smør"
        hasError={!!errors.ingredientName}
        errorMessage={errors.ingredientName}
      />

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
          name={isSubmitting ? 'Tilføjer...' : 'Tilføj vare'}
          disabled={isSubmitting}
        />
      </div>
    </div>
    </FormLayout>
  );
};

export default CreateShoppingListItemForm;
