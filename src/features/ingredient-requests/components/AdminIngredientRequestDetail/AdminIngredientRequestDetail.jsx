import styles from './AdminIngredientRequestDetail.module.css';
import IngredientRequestDetailLayout from '../../layouts/IngredientRequestDetailLayout/IngredientRequestDetailLayout';
import Button from '../../../../components/ui/Button/Button';
import ConfirmDialog from '../../../../components/ui/ConfirmDialog/ConfirmDialog';
import Input from '../../../../components/ui/Input/Input';
import Textarea from '../../../../components/ui/Input/Textarea';
import FormLayout from '../../../../components/layout/FormLayout/FormLayout';
import { useState } from 'react';
import { formatUnit } from '../../utils/formatters';
import { validateField } from '../../../../utils/validation/fieldValidators';

const AdminIngredientRequestDetail = ({ request, onApprove, onReject }) => {
  const [showRejectConfirm, setShowRejectConfirm] = useState(false);
  const [approveData, setApproveData] = useState({
    quantity: request.quantity,
    note: request.note ?? '',
  });
  const [quantityError, setQuantityError] = useState('');

  const handleApproveChange = (e) => {
    const { name, value } = e.target;
    setApproveData((prev) => ({ ...prev, [name]: value }));
    if (name === 'quantity' && quantityError) {
      setQuantityError(validateField('ingredientRequest', 'quantity', value));
    }
  };

  const handleApproveSubmit = (e) => {
    e.preventDefault();
    const error = validateField(
      'ingredientRequest',
      'quantity',
      approveData.quantity,
    );
    if (error) {
      setQuantityError(error);
      return;
    }
    onApprove({
      quantity: parseFloat(approveData.quantity),
      note: approveData.note,
    });
  };

  return (
    <>
      <IngredientRequestDetailLayout request={request} />

      {request.status === 'PENDING' && (
        <div className={styles.approveSection}>
          <div className={styles.approveSectionHeader}>
            <h3 className={styles.approveTitle}>Godkend anmodning</h3>
            <p className={styles.approveHint}>
              Juster mængde eller note inden godkendelse hvis nødvendigt.
            </p>
          </div>

          <FormLayout onSubmit={handleApproveSubmit}>
            <div className={styles.quantityRow}>
              <Input
                label="Godkendt mængde"
                type="number"
                name="quantity"
                value={approveData.quantity}
                onChange={handleApproveChange}
                hasError={!!quantityError}
                errorMessage={quantityError}
                required
              />
              <span className={styles.unitLabel}>
                {formatUnit(request.unit)}
              </span>
            </div>

            <Textarea
              label="Note til kokken (valgfri)"
              name="note"
              value={approveData.note}
              onChange={handleApproveChange}
              placeholder="Fx. delvist godkendt pga. vi allerede har noget på lager..."
              maxLength={200}
            />

            <div className={styles.formActions}>
              <Button
                name="Afvis anmodning"
                type="button"
                onClick={() => setShowRejectConfirm(true)}
                variant="danger"
              />
              <Button type="submit" name="Send godkendelse" variant="primary" />
            </div>
          </FormLayout>
        </div>
      )}

      {showRejectConfirm && (
        <ConfirmDialog
          message={`Er du sikker på at du vil afvise anmodningen om "${request.name}"?`}
          onConfirm={() => {
            onReject();
            setShowRejectConfirm(false);
          }}
          onCancel={() => setShowRejectConfirm(false)}
        />
      )}
    </>
  );
};

export default AdminIngredientRequestDetail;
