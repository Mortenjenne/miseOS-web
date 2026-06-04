import styles from './DishCreateForm.module.css';
import Input from '../../../../components/ui/Input/Input';
import Textarea from '../../../../components/ui/Input/Textarea';
import Button from '../../../../components/ui/Button/Button';
import FormLayout from '../../../../components/layout/FormLayout/FormLayout';
import AllergenSelector from '../../../../components/ui/AllergenSelector/AllergenSelector';
import Card from '../../../../components/ui/Card/Card';
import { useState } from 'react';
import { validateField } from '../../../../utils/validation/fieldValidators';
import { useAuth } from '../../../../context/AuthContext';
import { useNotification } from '../../../../context/NotificationContext';
import StationSelect from '../../../../components/forms/StationSelect/StationSelect';

const DishCreateForm = ({ allergens, stations, onSubmit, onCancel, prefill }) => {
  const { user } = useAuth();
  const { notify } = useNotification();
  const [dish, setDish] = useState({
    nameDA: prefill?.nameDA ?? '',
    descriptionDA: prefill?.descriptionDA ?? '',
    stationId: user.station.id,
    allergenIds: [],
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({
    nameDA: '',
    descriptionDA: '',
    stationId: ''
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
      descriptionDA: validateField('suggestion', 'descriptionDA', dish.descriptionDA),
      stationId: !dish.stationId ? 'Vælg en station' : '',
    };

    setErrors(newErrors);
    if (Object.values(newErrors).some(Boolean)) return;

    try {
      setIsSubmitting(true);
      await onSubmit(dish);
      notify('success', `${dish.nameDA} oprettet!`);
      onCancel();
    } catch (error) {
      console.log(error)
      notify('error', error.message  || 'Kunne ikke oprette ret');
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
          />

          <Textarea
            label="Rettens beskrivelse"
            name="descriptionDA"
            value={dish.descriptionDA}
            onChange={handleChange}
            placeholder="Fx: Cremet butter chicken med ris, stegt blomkål, sprøde cashewnødder og frisk koriander"
            hasError={!!errors.descriptionDA}
            errorMessage={errors.descriptionDA}
            maxLength={200}
          />

          <StationSelect
          label={'Hvilken station skal retten tilhører'}
          stations={stations}
          value={dish.stationId}
          onChange={handleChange}
          hasError={!!errors.stationId}
          errorMessage={errors.stationId}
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
