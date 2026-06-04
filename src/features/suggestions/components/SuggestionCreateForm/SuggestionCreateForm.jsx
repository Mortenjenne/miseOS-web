import styles from './SuggestionCreateForm.module.css';
import Input from '../../../../components/ui/Input/Input';
import Textarea from '../../../../components/ui/Input/Textarea';
import Button from '../../../../components/ui/Button/Button';
import FormLayout from '../../../../components/layout/FormLayout/FormLayout';
import AllergenSelector from '../../../../components/ui/AllergenSelector/AllergenSelector';
import WeekSelector from '../../../../components/forms/WeekSelector/WeekSelector';
import { useState } from 'react';
import { validateField } from '../../../../utils/validation/fieldValidators';
import { mapError } from '../../utils/errorMapper';
import { useAuth } from '../../../../context/AuthContext';
import { useNotification } from '../../../../context/NotificationContext';

const createEmptyForm = (user, prefill) => ({
  nameDA: prefill?.nameDA ?? '',
  descriptionDA: prefill?.descriptionDA ?? '',
  stationId: user?.station?.id ?? null,
  allergenIds: [],
  targetWeek: '',
  targetYear: '',
});

const SuggestionCreateForm = ({ allergens, onSubmit, onCancel, prefill }) => {
  const { user } = useAuth();
  const { notify } = useNotification();
  const [suggestion, setSuggestion] = useState(() => createEmptyForm(user, prefill));
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [errors, setErrors] = useState({
    nameDA: '',
    descriptionDA: '',
    targetWeek: '',
    general: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSuggestion((prev) => ({ ...prev, [name]: value }));
  };

  const handleToggleAllergen = (id) => {
    setSuggestion((prev) => ({
      ...prev,
      allergenIds: prev.allergenIds.includes(id)
        ? prev.allergenIds.filter((allergenId) => allergenId !== id)
        : [...prev.allergenIds, id],
    }));
  };

  const handleSelectedWeek = (week, year) => {
    setSuggestion((prev) => ({
      ...prev,
      targetWeek: week,
      targetYear: year,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const newErrors = {
      nameDA: validateField('suggestion', 'nameDA', suggestion.nameDA),
      descriptionDA: validateField(
        'suggestion',
        'descriptionDA',
        suggestion.descriptionDA,
      ),
      targetWeek: suggestion.targetWeek ? '' : 'Vælg en uge',
      general: '',
    };

    setErrors(newErrors);
    if (Object.values(newErrors).some(Boolean)) return;

    try {
      setIsSubmitting(true);
      await onSubmit(suggestion);
      setSuggestion(createEmptyForm(user, null))
      notify('success', 'Forslag sendt!');
    } catch (error) {
      const message = mapError(error);

      if (message.includes('Deadline')) {
        setErrors((prev) => ({ ...prev, targetWeek: message }));
      } else {
        notify('error', message);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <FormLayout onSubmit={handleSubmit}>
        <Input
          label="Rettens titel"
          type="text"
          name="nameDA"
          value={suggestion.nameDA}
          onChange={handleChange}
          placeholder="Fx. Butter chicken"
          hasError={!!errors.nameDA}
          errorMessage={errors.nameDA}
          required
        />

        <Textarea
          label="Rettens beskrivelse"
          name="descriptionDA"
          value={suggestion.descriptionDA}
          onChange={handleChange}
          placeholder="Fx: Cremet butter chicken med ris, stegt blomkål, sprøde cashewnødder og frisk koriander"
          hasError={!!errors.descriptionDA}
          errorMessage={errors.descriptionDA}
          required
          maxLength={200}
        />

        <AllergenSelector
          allergens={allergens}
          selectedIds={suggestion.allergenIds}
          onToggle={handleToggleAllergen}
        />

        <WeekSelector
          label="Hvilken uge skal retten serveres?"
          numberOfWeeks={4}
          selectedWeek={suggestion.targetWeek}
          selectedYear={suggestion.targetYear}
          onChange={handleSelectedWeek}
          hasError={!!errors.targetWeek}
          errorMessage={errors.targetWeek}
        />

        <div className={styles.actions}>
        <Button
            onClick={onCancel}
            variant="secondary"
            name="Fortryd"
          />

        <Button
          type="submit"
          variant="primary"
          name={isSubmitting ? 'Sender forslag....' : 'Send forslag'}
        />

        </div>
      </FormLayout>
    </>
  );
};

export default SuggestionCreateForm;
