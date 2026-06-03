import styles from './TakeawayCart.module.css';
import { FiShoppingCart } from 'react-icons/fi';
import Button from '../../../../components/ui/Button/Button';

const TakeawayCart = ({ cart, onOrder, isSubmitting }) => {
  if (cart.length === 0) {
    return null;
  }

  const totalQuantity = cart.reduce((sum, i) => sum + i.quantity, 0);
  const totalPrice = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <div className={styles.cart}>
      <div className={styles.summary}>
        <FiShoppingCart className={styles.icon} />
        <span className={styles.count}>
          {totalQuantity} {totalQuantity === 1 ? 'portion' : 'portioner'}
        </span>
        <span className={styles.total}>{totalPrice} kr.</span>
      </div>
      <Button
        className={styles.orderBtn}
        onClick={onOrder}
        disabled={isSubmitting}
        name={isSubmitting ? 'Bestiller...' : 'Bestil'}
      />
    </div>
  );
};

export default TakeawayCart;
