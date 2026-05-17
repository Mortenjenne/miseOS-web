import styles from './KitchenSuggestionDetail.module.css';
import SuggestionDetailLayout from '../../layouts/SuggestionDetailLayout';
import { useState } from 'react';
import Badge from '../../../../components/ui/Badge/Badge';
import Button from '../../../../components/ui/Button/Button';
import AllergenPill from '../../../../components/ui/AllergenPill/AllergenPill';
import { getWeekDateString, formatDate } from '../../../../utils/dateHelpers';
import { useNavigate } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';
import ConfirmDialog from '../../../../components/ui/ConfirmDialog/ConfirmDialog';

const KitchenSuggestionDetail = ({
  suggestion,
  handleToggleEdit,
  handleDelete,
}) => {
  const navigate = useNavigate();
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <>
      <SuggestionDetailLayout suggestion={suggestion}>
        {suggestion.dishStatus === 'REJECTED' && suggestion.feedback && (
          <div className={styles.group}>
            <h3 className={styles.groupLabel}>Feedback</h3>
            <p className={styles.feedbackText}>{suggestion.feedback}</p>
          </div>
        )}

        {suggestion.dishStatus === 'PENDING' && (
          <div className={styles.actions}>
            <Button
              name="Slet forslag"
              onClick={handleDelete}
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
