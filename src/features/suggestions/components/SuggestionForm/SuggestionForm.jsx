import Input from '../../../../components/common/Input/Input';
import Textarea from '../../../../components/common/Input/Textarea';
import Notification from '../../../../components/common/Notification/Notification';
import Button from '../../../../components/common/Button/Button';
import FormLayout from '../../../../layouts/FormLayout/FormLayout';
import AllergenSelector from '../../../../components/common/AllergenSelector/AllergenSelector';
import WeekSelector from '../../../../components/WeekSelector/WeekSelector';
import { useState } from 'react';
import { validateField } from '../../../../utils/validators';
import { useAuth } from '../../../../context/AuthContext';

const errorTranslations = {
  'Deadline passed': 'Deadline er overskredet for den valgte uge.',
};

const getErrorMessage = (err) => {
  const match = Object.keys(errorTranslations).find((key) =>
    err.message?.includes(key),
  );
  return match ? errorTranslations[match] : 'Noget gik galt. Prøv igen.';
};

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

  const [errors, setErrors] = useState({
    nameDA: false,
    descriptionDA: false,
    targetWeek: false,
  });

  const [errorMessage, setErrorMessage] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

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

    const nameError = validateField('nameDA', suggestion.nameDA);
    const descriptionError = validateField(
      'descriptionDA',
      suggestion.descriptionDA,
    );

    const weekError = !suggestion.targetWeek ? 'Vælg en uge' : '';

    const newErrors = {
      nameDA: !!nameError,
      descriptionDA: !!descriptionError,
      targetWeek: !!weekError,
    };

    const firstMessage = nameError || descriptionError || weekError || null;

    if (firstMessage) {
      setErrors(newErrors);
      setErrorMessage(firstMessage);
      setSuccessMessage(null);
      return;
    }

    setErrors({ nameDA: false, descriptionDA: false, targetWeek: false });
    setErrorMessage(null);

    try {
      await onSubmit(suggestion);
      setSuccessMessage('Forslag sendt!');
      setSuggestion(emptyForm);
      setTimeout(() => setSuccessMessage(null), 5000);
    } catch (err) {
      setErrorMessage(getErrorMessage(err));
      setTimeout(() => setErrorMessage(null), 10000);
    }
  };

  return (
    <>
      <Notification message={errorMessage} type="error" />
      <Notification message={successMessage} type="success" />

      <FormLayout onSubmit={handleSubmit}>
        <Input
          label="Rettens titel"
          type="text"
          name="nameDA"
          value={suggestion.nameDA}
          onChange={handleChange}
          placeholder="Fx. Butter chicken"
          hasError={errors.nameDA}
          required
        />

        <Textarea
          label="Rettens beskrivelse"
          name="descriptionDA"
          value={suggestion.descriptionDA}
          onChange={handleChange}
          placeholder="Fx: Cremet butter chicken med ris, stegt blomkål, sprøde cashewnødder og frisk koriander"
          hasError={errors.descriptionDA}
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
        />

        <Button type="submit" variant="primary" name="Send forslag" />
      </FormLayout>
    </>
  );
};

export default SuggestionForm;
