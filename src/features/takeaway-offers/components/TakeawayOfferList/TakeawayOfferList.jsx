import styles from './TakeawayOfferList.module.css';
import { FiPlus, FiMinus } from 'react-icons/fi';
import Button from '../../../../components/ui/Button/Button';

const TakeawayOfferList = ({ offers, cart, onAdd, onRemove }) => {
  return (
    <div className={styles.list}>
      {offers.map((offer) => {
        const cartItem = cart.find((i) => i.offerId === offer.id);
        const quantity = cartItem?.quantity ?? 0;
        const soldOut = offer.soldOut || offer.availablePortions === 0;

        return (
          <div
            key={offer.id}
            className={`${styles.item} ${soldOut ? styles.soldOut : ''}`}
          >
            <div className={styles.info}>
              <span className={styles.name}>{offer.dish.dishNameDA}</span>
              <span className={styles.meta}>
                {offer.availablePortions} portioner tilbage · {offer.price} kr.
              </span>
            </div>

            <div className={styles.actions}>
              {soldOut ? (
                <span className={styles.soldOutLabel}>Udsolgt</span>
              ) : quantity === 0 ? (
                <Button
                  name="Tilføj"
                  icon={<FiPlus />}
                  variant="primary"
                  onClick={() => onAdd(offer)}
                />
              ) : (
                <div className={styles.counter}>
                  <Button
                    name=""
                    icon={<FiMinus />}
                    variant="secondary"
                    onClick={() => onRemove(offer.id)}
                    disabled={quantity <= 0}
                  />

                  <span className={styles.quantity}>{quantity}</span>

                  <Button
                    name=""
                    icon={<FiPlus />}
                    variant="secondary"
                    onClick={() => onAdd(offer)}
                    disabled={quantity >= offer.availablePortions}
                  />
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default TakeawayOfferList;
