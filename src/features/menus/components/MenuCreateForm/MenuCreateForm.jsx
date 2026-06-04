import styles from './MenuCreateForm.module.css';
import Button from '../../../../components/ui/Button/Button';
import FormLayout from '../../../../components/layout/FormLayout/FormLayout';
import Card from '../../../../components/ui/Card/Card';
import { useMemo, useState } from 'react';
import { useNotification } from '../../../../context/NotificationContext';
import { getUpcomingWeeks } from '../../../../utils/dateHelpers';
import Select from '../../../../components/forms/Select/Select';

const MenuCreateForm = ({ onSubmit, onCancel, defaultWeeks = 12 }) => {
  const { notify } = useNotification();

  const weekOptions = useMemo(() => {
    const weeks = getUpcomingWeeks(defaultWeeks);
    return weeks.map((w) => ({
      value: `${w.week}|${w.year}`,
      label: w.label,
    }));
  }, [defaultWeeks]);

  const [selectedWeek, setSelectedWeek] = useState(weekOptions[0]?.value ?? '');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedWeek) return;

    const [weekStr, yearStr] = selectedWeek.split('|');
    const payload = { week: Number(weekStr), year: Number(yearStr) };

    try {
      setIsSubmitting(true);
      await onSubmit(payload);
      notify('success', 'Menuen blev oprettet!');
      onCancel();
    } catch (error) {
      notify('error', error.message || 'Noget gik galt ved oprettelse af menu');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.contentWrapper}>
      <Card variant="flat">
        <div className={styles.cardHeader}>
          <h2>Ny menu</h2>
        </div>

        <FormLayout onSubmit={handleSubmit}>
          <Select
            label="Uge"
            name="week"
            value={selectedWeek}
            onChange={setSelectedWeek}
            options={weekOptions}
            placeholder="Vælg uge"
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
              name={isSubmitting ? 'Opretter...' : 'Opret menu'}
              disabled={isSubmitting || !selectedWeek}
            />
          </div>
        </FormLayout>
      </Card>
    </div>
  );
};

export default MenuCreateForm;
