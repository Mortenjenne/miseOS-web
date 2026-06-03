import styles from './KitchenSuggestionDetail.module.css';
import SuggestionDetailLayout from '../../layouts/SuggestionDetailLayout';
import { useState } from 'react';
import Button from '../../../../components/ui/Button/Button';
import ConfirmDialog from '../../../../components/ui/ConfirmDialog/ConfirmDialog';

const KitchenSuggestionDetail = ({
  suggestion,
  handleToggleEdit,
  handleDelete,
}) => {
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <>
      <SuggestionDetailLayout suggestion={suggestion}>
        {suggestion.dishStatus === 'PENDING' && (
          <div className={styles.actions}>
            <Button
              name="Slet forslag"
              onClick={() => setShowConfirm(true)}
              variant="danger"
            />
            <Button
              name="Rediger forslag"
              onClick={handleToggleEdit}
              variant="primary"
            />
          </div>
        )}

        {showConfirm && (
          <ConfirmDialog
            message="Er du sikker på at du vil slette dette forslag?"
            onConfirm={handleDelete}
            onCancel={() => setShowConfirm(false)}
          />
        )}
      </SuggestionDetailLayout>
    </>
  );
};

export default KitchenSuggestionDetail;
