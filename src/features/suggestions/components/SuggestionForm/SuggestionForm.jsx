import Input from '../../../../components/common/Input/Input';
import Textarea from '../../../../components/common/Input/Textarea';
import Notification from '../../../../components/common/Notification/Notification';
import Button from '../../../../components/common/Button/Button';
import FormLayout from '../../../../layouts/FormLayout/FormLayout';
import AllergenSelector from '../../../../components/common/AllergenSelector/AllergenSelector';
import WeekSelector from '../../../../components/WeekSelector/WeekSelector';
import { useState } from 'react';
import { validateField } from '../../../../utils/validators';
import { mapError } from '../../../../utils/errorMapper';
import { useAuth } from '../../../../context/AuthContext';

const SuggestionForm = ({ allergens, onSubmit }) => {
  const { user } = useAuth();

  const emptyForm = {
    nameDA: '',
    descriptionDA: '',
    stationId: user.station.id,
    allergenIds: [],
    targetWeek: '',
    targetYear: '',
  };

  const [suggestion, setSuggestion] = useState(emptyForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState(null);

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
      nameDA: validateField('nameDA', suggestion.nameDA),
      descriptionDA: validateField('descriptionDA', suggestion.descriptionDA),
      targetWeek: suggestion.targetWeek ? '' : 'Vælg en uge',
      general: '',
    };

    setErrors(newErrors);
    if (Object.values(newErrors).some(Boolean)) return;

    try {
      setIsSubmitting(true);
      await onSubmit(suggestion);
      setSuggestion(emptyForm);
      setSuccessMessage('Forslag sendt!');
      setTimeout(() => setSuccessMessage(null), 3000);
    } catch (error) {
      const message = mapError(error);

      if (message.includes('Deadline')) {
        setErrors((prev) => ({ ...prev, targetWeek: message }));
      } else {
        setErrors((prev) => ({ ...prev, general: message }));
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {errors.general && <Notification message={errors.general} type="error" />}
      <Notification message={successMessage} type="success" />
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

        <Button
          type="submit"
          variant="primary"
          name={isSubmitting ? 'Sender forslag....' : 'Send forslag'}
        />
      </FormLayout>
    </>
  );
};

export default SuggestionForm;
