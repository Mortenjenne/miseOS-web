import styles from './IngredientRequestEditForm.module.css';
import Input from '../../../../components/ui/Input/Input';
import Select from '../../../../components/forms/Select/Select';
import Textarea from '../../../../components/ui/Input/Textarea';
import Button from '../../../../components/ui/Button/Button';
import FormLayout from '../../../../layouts/FormLayout/FormLayout';
import FormHeader from '../../../../components/layout/FormHeader/FormHeader';
import LoadingSpinner from '../../../../components/ui/LoadingSpinner/LoadingSpinner';
import { useState } from 'react';
import { mapError } from '../../../../utils/errorMapper';
import { useNotification } from '../../../../context/NotificationContext';
import { UNIT_OPTIONS } from '../../utils/unitOptions';
import { REQUEST_TYPE_OPTIONS } from '../../utils/requestTypes';
import { getDateBounds } from '../../utils/getDateBoundsHelper';
import { validateIngredientRequest } from '../../../../utils/validation/formValidators/validateIngredientRequest';

const IngredientRequestEditForm = ({
  request,
  dishOptions = [],
  menuDishesLoading = false,
  selectedWeek,
  onWeekChange,
  onSubmit,
  onCancel,
}) => {

  const { notify } = useNotification();
  const [formData, setFormData] = useState({
    name: request.name,
    quantity: String(request.quantity),
    unit: request.unit,
    preferredSupplier: request.preferredSupplier ?? '',
    note: request.note ?? '',
    requestType: request.requestType,
    deliveryDate: request.deliveryDate,
    dishId: request.dish?.id ? String(request.dish.id) : '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const { min, max } = getDateBounds();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSelectChange = (name) => (value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleWeekSwitch = (week) => {
    onWeekChange(week);
    setFormData((prev) => ({ ...prev, dishId: '' }));
    if (errors.dishId) setErrors((prev) => ({ ...prev, dishId: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { errors: newErrors, hasErrors } = validateIngredientRequest(formData);
    if (hasErrors) {
      setErrors(newErrors);
      return;
    }
    try {
      setIsSubmitting(true);
      await onSubmit({
        ...formData,
        quantity: parseFloat(formData.quantity),
        dishId: formData.dishId ? parseInt(formData.dishId) : null,
      });
    } catch (error) {
      notify('error', mapError(error));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <FormLayout onSubmit={handleSubmit}>
      <FormHeader
        title="Rediger anmodning"
        subtitle="Opdater din vareanmodning"
      />

      <Select
        label="Anmodningstype"
        name="requestType"
        value={formData.requestType}
        onChange={handleSelectChange('requestType')}
        options={REQUEST_TYPE_OPTIONS}
        hasError={!!errors.requestType}
        errorMessage={errors.requestType}
        required
      />

      {formData.requestType === 'DISH_SPECIFIC' && (
        <>
          <div className={styles.weekToggleGroup}>
            <span className={styles.fieldLabel}>
              Hvilken uges retter skal du forspørge til?
            </span>
            <div className={styles.weekToggle}>
              <Button
                name="Denne uge"
                type="button"
                onClick={() => handleWeekSwitch('THIS')}
                variant={selectedWeek === 'THIS' ? 'primary' : 'secondary'}
              />
              <Button
                name="Næste uge"
                type="button"
                onClick={() => handleWeekSwitch('NEXT')}
                variant={selectedWeek === 'NEXT' ? 'primary' : 'secondary'}
              />
            </div>
          </div>

          {menuDishesLoading ? (
            <LoadingSpinner text="Henter næste uges menu..." inline />
          ) : (
            <Select
              label="Ret"
              name="dishId"
              value={formData.dishId}
              onChange={handleSelectChange('dishId')}
              options={dishOptions}
              placeholder={
                dishOptions.length === 0
                  ? selectedWeek === 'NEXT'
                    ? 'Næste uges menu er ikke publiceret endnu'
                    : 'Ingen retter på denne uges menu'
                  : 'Vælg en ret'
              }
              required
              hasError={!!errors.dishId}
              errorMessage={errors.dishId}
            />
          )}
        </>
      )}

      <Input
        label="Ingrediensnavn"
        type="text"
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="Fx. Frisk dild"
        hasError={!!errors.name}
        errorMessage={errors.name}
        required
      />

      <div className={styles.unitContainer}>
        <Input
          label="Mængde"
          type="number"
          name="quantity"
          value={formData.quantity}
          onChange={handleChange}
          placeholder="Fx. 10"
          hasError={!!errors.quantity}
          errorMessage={errors.quantity}
          required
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
          required
        />
      </div>

      <Input
        label="Leveringsdato"
        type="date"
        name="deliveryDate"
        value={formData.deliveryDate}
        onChange={handleChange}
        min={min}
        max={max}
        hasError={!!errors.deliveryDate}
        errorMessage={errors.deliveryDate}
        required
      />

      <Input
        label="Foretrukken leverandør"
        type="text"
        name="preferredSupplier"
        value={formData.preferredSupplier}
        onChange={handleChange}
        placeholder="Fx. Grønttorvet"
      />

      <Textarea
        label="Note"
        name="note"
        value={formData.note}
        onChange={handleChange}
        placeholder="Fx. Til laksen på fredag"
        maxLength={200}
      />

      <div className={styles.actions}>
        <Button
          type="submit"
          variant="primary"
          name={isSubmitting ? 'Opdaterer...' : 'Opdater anmodning'}
          disabled={isSubmitting}
        />
        <Button
          type="button"
          onClick={onCancel}
          variant="secondary"
          name="Fortryd"
        />
      </div>
    </FormLayout>
  );
};

export default IngredientRequestEditForm;
