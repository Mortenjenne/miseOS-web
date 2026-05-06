import Input from '../../../../components/common/Input/Input';
import Textarea from '../../../../components/common/Input/Textarea';
import Notification from '../../../../components/common/Notification/Notification';
import Button from '../../../../components/common/Button/Button';
import FormLayout from '../../../../layouts/FormLayout/FormLayout';
import AllergenSelector from '../../../../components/common/AllergenSelector/AllergenSelector';
import WeekSelector from '../../../../components/WeekSelector/WeekSelector';
import { useState } from 'react';
import { validateField } from '../../../../utils/validators';

const MOCK_ALLERGENS = [
  { id: 1, nameDA: 'Gluten', displayNumber: 1 },
  { id: 2, nameDA: 'Skaldyr', displayNumber: 2 },
  { id: 3, nameDA: 'Æg', displayNumber: 3 },
  { id: 4, nameDA: 'Fisk', displayNumber: 4 },
  { id: 5, nameDA: 'Jordnødder', displayNumber: 5 },
  { id: 6, nameDA: 'Soya', displayNumber: 6 },
  { id: 7, nameDA: 'Mælk', displayNumber: 7 },
  { id: 8, nameDA: 'Nødder', displayNumber: 8 },
  { id: 9, nameDA: 'Selleri', displayNumber: 9 },
  { id: 10, nameDA: 'Sennep', displayNumber: 10 },
  { id: 11, nameDA: 'Sesam', displayNumber: 11 },
  { id: 12, nameDA: 'Svovldioxid', displayNumber: 12 },
  { id: 13, nameDA: 'Lupin', displayNumber: 13 },
  { id: 14, nameDA: 'Bløddyr', displayNumber: 14 },
];

const SuggestionForm = ({ allergens, onSubmit }) => {
  const [suggestion, setSuggestion] = useState({
    nameDA: '',
    descriptionDA: '',
    stationId: '',
    allergenIds: [],
    targetWeek: '',
    targetYear: '',
  });

  const [errors, setErrors] = useState({
    nameDA: false,
    descriptionDA: false,
    targetWeek: false,
  });

  const [errorMessage, setErrorMessage] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  const handleChange = (e) => {
    console.log(e.target);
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

  console.log(suggestion);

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
      setSuggestion({
        nameDA: '',
        descriptionDA: '',
        stationId: '',
        allergenIds: [],
        targetWeek: '',
        targetYear: '',
      });
      setTimeout(() => setSuccessMessage(null), 3000);
    } catch (err) {
      setErrorMessage('Noget gik galt. Prøv igen.');
      setTimeout(() => setErrorMessage(null), 5000);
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
          allergens={MOCK_ALLERGENS}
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
