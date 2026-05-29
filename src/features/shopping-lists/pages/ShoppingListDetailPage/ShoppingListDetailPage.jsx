import styles from './ShoppingListDetailPage.module.css';
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import { useNotification } from '../../../../context/NotificationContext';
import shoppingListService from '../../services/shoppingListService';
import ShoppingListDetailHeader from '../../components/ShoppingListDetailHeader/ShoppingListDetailHeader';
import PageHeader from '../../../../components/layout/PageHeader/PageHeader';
import Card from '../../../../components/ui/Card/Card';
import LoadingSpinner from '../../../../components/ui/LoadingSpinner/LoadingSpinner';
import ShoppingListItemsTable from '../../components/ShoppingListItemsTable/ShoppingListItemsTable';
import ConfirmDialog from '../../../../components/ui/ConfirmDialog/ConfirmDialog';

const ShoppingListDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { notify } = useNotification();

  const [list, setList] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(null);

  useEffect(() => {
    const fetchList = async () => {
      try {
        const data = await shoppingListService.getById(id);
        setList(data);
      } catch (error) {
        notify('error', error.message || 'Kunne ikke hente indkøbsliste');
        navigate('/admin/shopping-lists');
      } finally {
        setIsLoading(false);
      }
    };
    fetchList();
  }, [id]);

  const handleFinalize = async () => {
    try {
      const updated = await shoppingListService.finalize(id);
      setList(updated);
      notify('success', 'Indkøbsliste afsluttet');
    } catch (error) {
      notify('error', error.message || 'Kunne ikke afslutte indkøbsliste');
    }
  };

  const handleDelete = async () => {
    try {
      await shoppingListService.remove(id);
      notify('success', 'Indkøbsliste slettet');
      navigate('/admin/shopping-lists');
    } catch (error) {
      notify('error', error.message || 'Kunne ikke slette indkøbsliste');
    }
  };

  const handleOrderOne = async (itemId) => {
    try {
      const updated = await shoppingListService.orderOne(id, itemId);
      setList(updated);
    } catch (error) {
      notify('error', error.message || 'Kunne ikke markere vare som bestilt');
    }
  };

  const handleOrderAll = async () => {
    try {
      const updated = await shoppingListService.orderAll(id);
      setList(updated);
      notify('success', 'Alle varer markeret som bestilt');
    } catch (error) {
      notify('error', error.message || 'Kunne ikke markere alle varer');
    }
  };

  const handleRemoveItem = async (itemId) => {
    try {
      const updated = await shoppingListService.removeItem(id, itemId);
      setList(updated);
      notify('success', 'Vare fjernet');
    } catch (error) {
      notify('error', error.message || 'Kunne ikke fjerne vare');
    }
  };

  return (
    <div className={styles.pageContainer}>
      <PageHeader
        title="Indkøbsliste"
        subtitle="Administrer og afslutte indkøbsliste"
      />

      <div className={styles.contentWrapper}>
        <Card variant="flat">
          {isLoading || !list ? (
            <LoadingSpinner text="Henter indkøbsliste..." inline />
          ) : (
            <>
              <ShoppingListDetailHeader
                list={list}
                isDraft={list.status === 'DRAFT'}
                onFinalize={handleFinalize}
                onDelete={handleDelete}
                onPrint={() => window.print()}
              />

              <ShoppingListItemsTable
                items={list.items}
                isDraft={list.status === 'DRAFT'}
                allOrdered={list.allOrdered}
                onOrderOne={handleOrderOne}
                onOrderAll={handleOrderAll}
                onEditItem={(item) => setEditingItem(item)}
                onRemoveItem={handleRemoveItem}
              />
            </>
          )}
        </Card>
      </div>
    </div>
  );
};

export default ShoppingListDetailPage;
