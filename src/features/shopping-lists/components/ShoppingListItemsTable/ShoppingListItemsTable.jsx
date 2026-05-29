import styles from './ShoppingListItemsTable.module.css';
import Badge from '../../../../components/ui/Badge/Badge';
import Button from '../../../../components/ui/Button/Button';
import { FiCheck, FiEdit2, FiTrash2 } from 'react-icons/fi';
import { formatUnit } from '../../../ingredient-requests/utils/formatters';
import { useState } from 'react';
import ConfirmDialog from '../../../../components/ui/ConfirmDialog/ConfirmDialog';

const ShoppingListItemsTable = ({
  items,
  isDraft,
  allOrdered,
  onOrderOne,
  onOrderAll,
  onEditItem,
  onRemoveItem,
}) => {
  const [deleteItemId, setDeleteItemId] = useState(null);
  const unorderedCount = items.filter((i) => !i.ordered).length;

  return (
    <div className={styles.wrapper}>
      <div className={styles.tableHeader}>
        <span className={styles.count}>{items.length} varer</span>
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
            {items.map((item) => (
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
                    <span className={styles.orderedCheck}>
                      <FiCheck />
                    </span>
                  ) : isDraft ? (
                    <button
                      type="button"
                      className={styles.orderToggle}
                      onClick={() => onOrderOne(item.id)}
                      title="Markér som bestilt"
                    >
                      <span className={styles.emptyCircle} />
                    </button>
                  ) : (
                    '—'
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
              onRemoveItem(deletingItemId);
              setDeletingItemId(null);
            }}
            onCancel={() => setDeletingItemId(null)}
          />
        )}
      </div>
    </div>
  );
};

export default ShoppingListItemsTable;
