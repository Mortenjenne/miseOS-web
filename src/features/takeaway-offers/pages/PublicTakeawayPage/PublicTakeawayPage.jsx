import styles from './PublicTakeawayPage.module.css';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '../../../../context/AuthContext';
import { useNotification } from '../../../../context/NotificationContext';
import takeawayOfferService from '../..//services/takeawayOfferService';
import takeawayOrderService from '../../../takeaway-orders/services/takeawayOrderService';
import TakeawayOfferList from '../../components/TakeawayOfferList/TakeawayOfferList';
import TakeawayCart from '../../components/TakeawayCart/TakeawayCart';
import Card from '../../../../components/ui/Card/Card';
import LoadingSpinner from '../../../../components/ui/LoadingSpinner/LoadingSpinner';
import { getTodayDate } from '../../../../utils/dateHelpers';

const PublicTakeawayPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { notify } = useNotification();
  const [offers, setOffers] = useState([]);
  const [cart, setCart] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const fetchOffers = async () => {
      try {
        const data = await takeawayOfferService.getAll({
          //date: getTodayDate(),
        });
        setOffers(data);
      } catch (error) {
        notify('error', error.message || 'Kunne ikke hente tilbud.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchOffers();
  }, []);

  const handleAdd = (offer) => {
    if (!user) {
      navigate('/login', { state: { returnTo: '/takeaway' } });
      return;
    }
    setCart((prev) => {
      const existing = prev.find((i) => i.offerId === offer.id);
      if (existing) {
        return prev.map((i) =>
          i.offerId === offer.id ? { ...i, quantity: i.quantity + 1 } : i,
        );
      }
      return [
        ...prev,
        {
          offerId: offer.id,
          dishName: offer.dish.dishNameDA,
          price: offer.price,
          quantity: 1,
        },
      ];
    });
  };

  const handleRemove = (offerId) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.offerId === offerId);

      if (existing?.quantity === 1) {
        return prev.filter((i) => i.offerId !== offerId);
      }

      return prev.map((i) =>
        i.offerId === offerId ? { ...i, quantity: i.quantity - 1 } : i,
      );
    });
  };

  const handleOrder = async () => {
    setIsSubmitting(true);
    try {
      await takeawayOrderService.create(
        cart.map((i) => ({ offerId: i.offerId, quantity: i.quantity })),
      );
      notify('success', 'Din bestilling er modtaget!');
      setCart([]);
      navigate('/takeaway/orders');
    } catch (error) {
      notify('error', error.message || 'Kunne ikke gennemføre bestilling.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.pageContainer}>
      <div className={styles.header}>
        <h1 className={styles.title}>Takeaway</h1>
        <p className={styles.subtitle}>Dagens tilbud efter frokostservice</p>
      </div>

      <div className={styles.contentWrapper}>
        <Card variant="flat">
          <div className={styles.cardHeader}>
            <span className={styles.cardTitle}>Dagens tilbud</span>
            <span className={styles.cardCount}>{offers.length} tilbud</span>
          </div>

          {isLoading ? (
            <LoadingSpinner text="Henter tilbud..." inline />
          ) : offers.length === 0 ? (
            <p className={styles.empty}>Ingen tilbud i dag endnu.</p>
          ) : (
            <TakeawayOfferList
              offers={offers}
              cart={cart}
              onAdd={handleAdd}
              onRemove={handleRemove}
            />
          )}
        </Card>
      </div>

      <TakeawayCart
        cart={cart}
        onOrder={handleOrder}
        isSubmitting={isSubmitting}
      />
    </div>
  );
};

export default PublicTakeawayPage;
