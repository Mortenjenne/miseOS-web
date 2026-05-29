import styles from './ShoppingListDetailHeader.module.css';
import { useState } from 'react';
import Badge from '../../../../components/ui/Badge/Badge';
import Button from '../../../../components/ui/Button/Button';
import ConfirmDialog from '../../../../components/ui/ConfirmDialog/ConfirmDialog';
import BackButton from '../../../../components/ui/BackButton/BackButton';
import {
  FiPrinter,
  FiTrash2,
  FiCheckCircle,
  FiPlusCircle,
  FiZap,
  FiAlertTriangle,
} from 'react-icons/fi';
import { formatDate } from '../../../../utils/dateHelpers';

const ShoppingListDetailHeader = ({
  list,
  isDraft,
  onFinalize,
  onDelete,
  onCreate,
  onPrint,
}) => {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  return (
    <>
      <BackButton to="/admin/shopping-lists" label="Indkøbslister" />

      <div className={styles.header}>
        <div className={styles.meta}>
          <div className={styles.badges}>
            <Badge status={list.status} />
            {list.normalized ? (
              <span className={styles.normalizedBadge}>
                <FiZap size={11} /> AI normaliseret
              </span>
            ) : (
              <span className={styles.fallbackBadge}>
                <FiAlertTriangle size={11} /> Original navne
              </span>
            )}
          </div>

          <p className={styles.metaText}>
            Oprettet af {list.createdBy.firstName} {list.createdBy.lastName}
            {' · '}
            {formatDate(list.createdAt)}
            {' · '}
            {list.itemCount} {list.itemCount === 1 ? 'vare' : 'varer'}
            {list.finalizedAt && ` · Afsluttet ${formatDate(list.finalizedAt)}`}
          </p>
        </div>

        <div className={styles.actions}>
          <Button
            type="button"
            name="Print"
            variant="secondary"
            icon={<FiPrinter />}
            onClick={onPrint}
          />
          {isDraft && (
            <>
              <Button
                type="button"
                name="Opret vare"
                variant="secondary"
                icon={<FiPlusCircle />}
                onClick={onCreate}
              />
              <Button
                type="button"
                name="Slet"
                variant="danger"
                icon={<FiTrash2 />}
                onClick={() => setShowDeleteConfirm(true)}
              />
              <Button
                type="button"
                name="Afslut liste"
                variant="primary"
                icon={<FiCheckCircle />}
                onClick={onFinalize}
                disabled={!list.allOrdered}
                title={
                  !list.allOrdered
                    ? 'Alle varer skal markeres som bestilt først'
                    : undefined
                }
              />
            </>
          )}
        </div>
      </div>

      {showDeleteConfirm && (
        <ConfirmDialog
          message="Er du sikker på, at du vil slette denne indkøbsliste? Dette kan ikke fortrydes."
          onConfirm={onDelete}
          onCancel={() => setShowDeleteConfirm(false)}
        />
      )}
    </>
  );
};

export default ShoppingListDetailHeader;
