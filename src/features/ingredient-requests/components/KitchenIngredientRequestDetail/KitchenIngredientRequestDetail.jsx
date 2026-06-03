import styles from './KitchenIngredientRequestDetail.module.css';
import IngredientRequestDetailLayout from '../../layouts/IngredientRequestDetailLayout/IngredientRequestDetailLayout';
import Button from '../../../../components/ui/Button/Button';
import ConfirmDialog from '../../../../components/ui/ConfirmDialog/ConfirmDialog';
import { useState } from 'react';

const KitchenIngredientRequestDetail = ({
  request,
  handleDelete,
  handleToggleEdit,
}) => {
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <>
      <IngredientRequestDetailLayout request={request}>
        {request.status === 'PENDING' && (
          <div className={styles.actions}>
            <Button
              name="Annuller anmodning"
              type='button'
              onClick={() => setShowConfirm(true)}
              variant="danger"
            />

            <Button
              name="Rediger anmodning"
              type="button"
              onClick={handleToggleEdit}
              variant="primary"
            />
          </div>
        )}
      </IngredientRequestDetailLayout>

      {showConfirm && (
        <ConfirmDialog
          message="Er du sikker på at du vil annullere denne anmodning?"
          onConfirm={handleDelete}
          onCancel={() => setShowConfirm(false)}
        />
      )}
    </>
  );
};

export default KitchenIngredientRequestDetail;
