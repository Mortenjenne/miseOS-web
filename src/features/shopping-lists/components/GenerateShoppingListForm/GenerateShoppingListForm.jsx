import styles from './GenerateShoppingListForm.module.css';
import { useState } from 'react';
import { useNotification } from '../../../../context/NotificationContext';
import Button from '../../../../components/ui/Button/Button';
import FormLayout from '../../../../components/layout/FormLayout/FormLayout';
import Select from '../../../../components/forms/Select/Select';
import { LANGUAGE_OPTIONS } from '../../utils/languageOptions';
import Input from '../../../../components/ui/Input/Input';

const GenerateShoppingListForm = ({ onSubmit, onCancel }) => {
  const { notify } = useNotification();
  const [deliveryDate, setDeliveryDate] = useState('');
  const [targetLanguage, setTargetLanguage] = useState('DA');
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const e = {};
    if (!deliveryDate) e.deliveryDate = 'Vælg en leveringsdato';
    if (!targetLanguage) e.targetLanguage = 'Vælg et normaliseringssprog';
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = validate();
    if (Object.keys(errors).length) {
      setErrors(errors);
      return;
    }
    setErrors({});

    try {
      setIsSubmitting(true);
      await onSubmit({ deliveryDate, targetLanguage });
      notify('success', 'Indkøbsliste genereret!');
      onCancel();
    } catch (error) {
      const msg = resolveErrorMessage(error);
      notify('error', msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.form}>
      <div className={styles.header}>
        <h2 className={styles.title}>Generer indkøbsliste</h2>
        <p className={styles.description}>
          Genererer en liste fra godkendte vareanmodninger for den valgte
          leveringsdato.
        </p>
      </div>

      <FormLayout onSubmit={handleSubmit}>
        <Input
          label="Leveringsdato"
          name="deliveryDate"
          type="date"
          value={deliveryDate}
          onChange={(e) => setDeliveryDate(e.target.value)}
          hasError={!!errors.deliveryDate}
          errorMessage={errors.deliveryDate}
        />

        <div>
          <Select
            label="Normaliseringssprog"
            name="targetLanguage"
            value={targetLanguage}
            onChange={setTargetLanguage}
            options={LANGUAGE_OPTIONS}
            hasError={!!errors.targetLanguage}
            errorMessage={errors.targetLanguage}
          />
          <p className={styles.hint}>
            Ingrediensnavne fra alle stationer normaliseres til dette sprog — fx
            bliver "løg", "onions" og "cebolla" til ét samlet navn på listen.
          </p>
        </div>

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
            name={isSubmitting ? 'Genererer...' : 'Generer liste'}
            disabled={isSubmitting}
          />
        </div>
      </FormLayout>
    </div>
  );
};

const resolveErrorMessage = (error) => {
  if (error.statusCode === 409) {
    const msg = error.message.toLowerCase() ?? '';
    if (msg.includes('no approved')) {
      return 'Der er ingen godkendte vareanmodninger for den valgte dato.';
    }
    if (msg.includes('already exists')) {
      return 'Der findes allerede en indkøbsliste for den valgte dato.';
    }
    return 'Konflikt – tjek om listen allerede eksisterer for denne dato.';
  }
  return error?.message || 'Kunne ikke generere indkøbsliste';
};

export default GenerateShoppingListForm;
