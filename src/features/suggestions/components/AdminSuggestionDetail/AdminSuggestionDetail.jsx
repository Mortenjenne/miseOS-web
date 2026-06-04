import SuggestionDetailLayout from '../../layouts/SuggestionDetailLayout';
import Textarea from '../../../../components/ui/Input/Textarea';
import Button from '../../../../components/ui/Button/Button';
import ConfirmDialog from '../../../../components/ui/ConfirmDialog/ConfirmDialog';
import styles from './AdminSuggestionDetail.module.css';
import { useState } from 'react';
import FormLayout from '../../../../components/layout/FormLayout/FormLayout';
import SuggestionEditForm from '../SuggestionEditForm/SuggestionEditForm';

const AdminSuggestionDetail = ({
  suggestion,
  allergens,
  onApprove,
  onReject,
  onUpdate,
}) => {
  const [showApproveConfirm, setShowApproveConfirm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [showRejectForm, setShowRejectForm] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [feedbackError, setFeedbackError] = useState('');

  const handleRejectSubmit = () => {
    if (feedback.trim().length < 5) {
      setFeedbackError('Feedback skal være mindst 5 tegn.');
      return;
    }

    if (feedback.trim().length > 200) {
      setFeedbackError('Feedback må max være 200 tegn');
      return;
    }
    onReject(feedback);
    setShowRejectForm(false);
  };

  const handleToggleEdit = () => {
    setIsEditing((prev) => !prev);
    setShowRejectForm(false);
  };

  const handleUpdate = async (formData) => {
    await onUpdate(formData);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <SuggestionEditForm
        suggestion={suggestion}
        allergens={allergens}
        onSubmit={handleUpdate}
        handleToggleEdit={handleToggleEdit}
      />
    );
  }

  return (
    <>
      <SuggestionDetailLayout suggestion={suggestion}>
        {suggestion.dishStatus === 'PENDING' && (
          <>
            <div className={styles.actions}>
              <Button
                name={showRejectForm ? 'Annuller' : 'Afvis forslag'}
                onClick={() => {
                  setShowRejectForm((p) => !p);
                  setFeedback('');
                  setFeedbackError('');
                }}
                variant="danger"
              />

              <div className={styles.positiveActions}>
                <Button
                  name="Rediger forslag"
                  onClick={handleToggleEdit}
                  variant="secondary"
                />
                <Button
                  name="Godkend forslag"
                  onClick={() => setShowApproveConfirm(true)}
                  variant="primary"
                />
              </div>
            </div>

            {showApproveConfirm && (
              <ConfirmDialog
                message={`Godkend "${suggestion.nameDA}"? Retten tilføjes automatisk til retternes bank.`}
                onConfirm={() => {
                  onApprove();
                  setShowApproveConfirm(false);
                }}
                onCancel={() => setShowApproveConfirm(false)}
              />
            )}
          </>
        )}
      </SuggestionDetailLayout>

      {showRejectForm && (
        <FormLayout>
          <Textarea
            label="Feedback til kokken"
            name="feedback"
            value={feedback}
            onChange={(e) => {
              setFeedback(e.target.value);
              setFeedbackError('');
            }}
            placeholder="Beskriv hvorfor forslaget afvises (sendes til kokken)..."
            hasError={!!feedbackError}
            errorMessage={feedbackError}
            maxLength={200}
            required
          />
          <div className={styles.rejectActions}>
            <Button
              name="Send afvisning"
              onClick={handleRejectSubmit}
              variant="danger"
            />
          </div>
        </FormLayout>
      )}
    </>
  );
};

export default AdminSuggestionDetail;
