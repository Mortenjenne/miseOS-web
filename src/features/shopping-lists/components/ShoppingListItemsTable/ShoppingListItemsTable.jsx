import styles from './ShoppingListItemsTable.module.css';
import Button from '../../../../components/ui/Button/Button';
import {
  FiCheck,
  FiEdit2,
  FiTrash2,
  FiZap,
  FiAlertTriangle,
} from 'react-icons/fi';
import { formatUnit } from '../../../ingredient-requests/utils/formatters';
import { formatDate } from '../../../../utils/dateHelpers';
import { useState } from 'react';
import ConfirmDialog from '../../../../components/ui/ConfirmDialog/ConfirmDialog';
import Badge from '../../../../components/ui/Badge/Badge';

const ShoppingListItemsTable = ({
  list,
  onOrderOne,
  onOrderAll,
  onEditItem,
  onRemoveItem,
}) => {
  const isDraft = list.status === 'DRAFT';
  const allOrdered = list.allOrdered;
  const [deleteItemId, setDeleteItemId] = useState(null);
  const unorderedCount = list.items.filter((i) => !i.ordered).length;

  const sortedItems = [...list.items].sort((a, b) =>
    (a.supplier ?? '').localeCompare(b.supplier ?? '', 'da'),
  );

  return (
    <>
      <div className={styles.tableHeader}>
        <div className={styles.badges}>
          <Badge status={list.status} />
          {list.normalized ? (
            <span className={styles.normalizedBadge}>
              <FiZap size={16} /> AI normaliseret
            </span>
          ) : (
            <span className={styles.fallbackBadge}>
              <FiAlertTriangle size={16} /> Originale navne
            </span>
          )}

          <span className={styles.metaText}>
            Oprettet af {list.createdBy.firstName} {list.createdBy.lastName}
            {' · '}
            {formatDate(list.createdAt)}
            {' · '}
            {list.itemCount} {list.itemCount === 1 ? 'vare' : 'varer'}
            {list.finalizedAt && ` · Afsluttet ${formatDate(list.finalizedAt)}`}
          </span>
        </div>
        {isDraft && !allOrdered && unorderedCount > 0 && (
          <Button
            type="button"
            name={`Markér alle som bestilt (${unorderedCount})`}
            variant="secondary"
            onClick={onOrderAll}
          />
        )}
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Ingrediens</th>
              <th>Mængde</th>
              <th>Leverandør</th>
              <th>Kilde</th>
              <th>Bestilt</th>
              {isDraft && <th />}
            </tr>
          </thead>
          <tbody>
            {sortedItems.map((item) => (
              <tr
                key={item.id}
                className={`${styles.row} ${item.ordered ? styles.orderedRow : ''}`}
              >
                <td className={styles.nameCell}>{item.ingredientName}</td>
                <td className={styles.quantityCell}>
                  {item.quantity} {formatUnit(item.unit)}
                </td>
                <td>{item.supplier ?? '—'}</td>
                <td className={styles.notesCell}>
                  <span className={styles.notes} title={item.notes ?? ''}>
                    {item.notes ?? '—'}
                  </span>
                </td>
                <td className={styles.orderedCell}>
                  {item.ordered ? (
                    <>
                      <span className={styles.orderedCheck}>
                        <FiCheck />
                      </span>
                      <span className={styles.printCheck}>✓</span>
                    </>
                  ) : isDraft ? (
                    <>
                      <button
                        type="button"
                        className={styles.orderToggle}
                        onClick={() => onOrderOne(item.id)}
                        title="Markér som bestilt"
                      >
                        <span className={styles.emptyCircle} />
                      </button>
                      <span className={styles.printCircle} />
                    </>
                  ) : (
                    <>
                      <span className={styles.screenDash}>—</span>
                      <span className={styles.printCircle} />
                    </>
                  )}
                </td>
                {isDraft && (
                  <td className={styles.actionsCell}>
                    {!item.ordered && (
                      <>
                        <button
                          type="button"
                          className={styles.iconBtn}
                          onClick={() => onEditItem(item)}
                          title="Rediger"
                        >
                          <FiEdit2 />
                        </button>
                        <button
                          type="button"
                          className={`${styles.iconBtn} ${styles.iconBtnDanger}`}
                          onClick={() => setDeleteItemId(item.id)}
                          title="Fjern"
                        >
                          <FiTrash2 />
                        </button>
                      </>
                    )}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>

        {deleteItemId && (
          <ConfirmDialog
            title="Fjern ingrediens fra indkøbslisten"
            message="Er du sikker på, at du vil fjerne denne vare fra listen?"
            onConfirm={() => {
              onRemoveItem(deleteItemId);
              setDeleteItemId(null);
            }}
            onCancel={() => setDeleteItemId(null)}
          />
        )}
      </div>
    </>
  );
};

export default ShoppingListItemsTable;
