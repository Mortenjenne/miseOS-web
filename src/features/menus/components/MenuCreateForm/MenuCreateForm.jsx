import styles from './MenuCreateForm.module.css';
import Input from '../../../../components/ui/Input/Input';
import Textarea from '../../../../components/ui/Input/Textarea';
import Button from '../../../../components/ui/Button/Button';
import FormLayout from '../../../../layouts/FormLayout/FormLayout';
import Card from '../../../../components/ui/Card/Card';
import { useState } from 'react';
import { validateField } from '../../../../utils/validation/fieldValidators';
import { mapError } from '../../../../utils/errorMapper';
import { useNotification } from '../../../../context/NotificationContext';

const MenuCreateForm = ({ onSubmit, onCancel }) => {
  const { notify } = useNotification();

  const emptyForm = {
    week: '',
    year: '',
  };

  const [menu, setMenu] = useState(emptyForm);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [errors, setErrors] = useState({
    week: '',
    year: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setMenu((prev) => ({ ...prev, [name]: value }));
  };


  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = {
      week: validateField('menu', 'week', menu.week),
      year: validateField('menu', 'year', menu.year,),
    };

    setErrors(newErrors);
    if (Object.values(newErrors).some(Boolean)) return;

    try {
      setIsSubmitting(true);
      await onSubmit(menu);
      notify('success', `Menuen blev oprettet!`);
      setMenu(emptyForm);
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
          <h2>Ny menu</h2>
        </div>

        <FormLayout onSubmit={handleSubmit}>
          <Input
            label="Menuens uge"
            type="number"
            name="week"
            value={menu.week}
            onChange={handleChange}
            placeholder="Fx. 12"
            hasError={!!errors.week}
            errorMessage={errors.week}
            min='1'
            max='52'
            required
          />

           <Input
            label="Menuens år"
            type="number"
            name="year"
            value={menu.year}
            onChange={handleChange}
            placeholder="Fx. 2026"
            hasError={!!errors.year}
            errorMessage={errors.year}
            required
          />

          <div className={styles.actions}>
            <Button onClick={onCancel} variant="secondary" name="Fortryd" />

            <Button
              type="submit"
              variant="primary"
              name={isSubmitting ? 'Gemmer menu....' : 'Opret'}
            />
          </div>
        </FormLayout>
      </Card>
    </div>
  );
};

export default MenuCreateForm;
