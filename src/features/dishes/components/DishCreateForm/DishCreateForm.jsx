import styles from './DishCreateForm.module.css';
import Input from '../../../../components/ui/Input/Input';
import Textarea from '../../../../components/ui/Input/Textarea';
import Button from '../../../../components/ui/Button/Button';
import FormLayout from '../../../../layouts/FormLayout/FormLayout';
import AllergenSelector from '../../../../components/ui/AllergenSelector/AllergenSelector';
import WeekSelector from '../../../../components/forms/WeekSelector/WeekSelector';
import Card from '../../../../components/ui/Card/Card';
import { useState } from 'react';
import { validateField } from '../../../../utils/validation/fieldValidators';
import { mapError } from '../../../../utils/errorMapper';
import { useAuth } from '../../../../context/AuthContext';
import { useNotification } from '../../../../context/NotificationContext';

const DishCreateForm = ({ allergens, onSubmit, onCancel }) => {
  const { user } = useAuth();
  const { notify } = useNotification();

  const emptyForm = {
    nameDA: '',
    descriptionDA: '',
    stationId: user.station.id,
    allergenIds: [],
  };

  const [dish, setDish] = useState(emptyForm);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [errors, setErrors] = useState({
    nameDA: '',
    descriptionDA: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDish((prev) => ({ ...prev, [name]: value }));
  };

  const handleToggleAllergen = (id) => {
    setDish((prev) => ({
      ...prev,
      allergenIds: prev.allergenIds.includes(id)
        ? prev.allergenIds.filter((allergenId) => allergenId !== id)
        : [...prev.allergenIds, id],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = {
      nameDA: validateField('suggestion', 'nameDA', dish.nameDA),
      descriptionDA: validateField(
        'suggestion',
        'descriptionDA',
        dish.descriptionDA,
      ),
    };

    setErrors(newErrors);
    if (Object.values(newErrors).some(Boolean)) return;

    try {
      setIsSubmitting(true);
      await onSubmit(dish);
      notify('success', `${dish.nameDA} oprettet!`);
      setDish(emptyForm);
      onCancel();
    } catch (error) {
      const message = mapError(error);
      notify('error', message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.contentWrapper}>
      <Card variant="flat">
        <div className={styles.cardHeader}>
          <h2>Nyt ret</h2>
        </div>

        <FormLayout onSubmit={handleSubmit}>
          <Input
            label="Rettens titel"
            type="text"
            name="nameDA"
            value={dish.nameDA}
            onChange={handleChange}
            placeholder="Fx. Butter chicken"
            hasError={!!errors.nameDA}
            errorMessage={errors.nameDA}
            required
          />

          <Textarea
            label="Rettens beskrivelse"
            name="descriptionDA"
            value={dish.descriptionDA}
            onChange={handleChange}
            placeholder="Fx: Cremet butter chicken med ris, stegt blomkål, sprøde cashewnødder og frisk koriander"
            hasError={!!errors.descriptionDA}
            errorMessage={errors.descriptionDA}
            required
            maxLength={200}
          />

          <AllergenSelector
            allergens={allergens}
            selectedIds={dish.allergenIds}
            onToggle={handleToggleAllergen}
          />

          <div className={styles.actions}>
            <Button onClick={onCancel} variant="secondary" name="Fortryd" />

            <Button
              type="submit"
              variant="primary"
              name={isSubmitting ? 'Gemmer ret....' : 'Opret'}
            />
          </div>
        </FormLayout>
      </Card>
    </div>
  );
};

export default DishCreateForm;
