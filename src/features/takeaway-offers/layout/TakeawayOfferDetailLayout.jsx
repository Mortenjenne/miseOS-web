import styles from './TakeawayOfferDetailLayout.module.css';
import BackButton from '../../../components/ui/BackButton/BackButton';
import Badge from '../../../components/ui/Badge/Badge';
import { formatDate } from '../../../utils/dateHelpers';

const TakeawayOfferDetailLayout = ({ offer, actions }) => {
  const status = offer.soldOut
    ? 'SOLD_OUT'
    : offer.enabled
      ? 'ENABLED'
      : 'DISABLED';

  return (
    <div className={styles.container}>
      <BackButton />

      <div className={styles.header}>
        <div className={styles.titleRow}>
          <h1 className={styles.title}>{offer.dish.dishNameDA}</h1>
          <Badge status={status} />
        </div>
      </div>

      <div className={styles.group}>
        <h3 className={styles.groupLabel}>Portioner</h3>
        <div className={styles.metaGrid}>
          <div className={styles.field}>
            <span className={styles.label}>Tilbudt</span>
            <span className={styles.value}>{offer.offeredPortions}</span>
          </div>
          <div className={styles.field}>
            <span className={styles.label}>Tilbage</span>
            <span className={styles.value}>{offer.availablePortions}</span>
          </div>
          <div className={styles.field}>
            <span className={styles.label}>Solgt</span>
            <span className={styles.value}>
              {offer.offeredPortions - offer.availablePortions}
            </span>
          </div>
          <div className={styles.field}>
            <span className={styles.label}>Pris</span>
            <span className={styles.value}>{offer.price} kr.</span>
          </div>
        </div>

        <div className={styles.progressSection}>
          <div className={styles.progressHeader}>
            <span className={styles.progressLabel}>
              {offer.offeredPortions - offer.availablePortions} af{' '}
              {offer.offeredPortions} solgt
            </span>
            <span className={styles.progressPercent}>
              {Math.round(
                ((offer.offeredPortions - offer.availablePortions) /
                  offer.offeredPortions) *
                  100,
              )}
              %
            </span>
          </div>
          <div className={styles.progressBar}>
            <div
              className={`${styles.progressFill} ${offer.soldOut ? styles.progressSoldOut : ''}`}
              style={{
                width: `${((offer.offeredPortions - offer.availablePortions) / offer.offeredPortions) * 100}%`,
              }}
            />
          </div>
        </div>
      </div>

      <div className={styles.group}>
        <h3 className={styles.groupLabel}>Detaljer</h3>
        <div className={styles.metaGrid}>
          <div className={styles.field}>
            <span className={styles.label}>Oprettet af</span>
            <span className={styles.value}>
              {offer.createdBy.firstName} {offer.createdBy.lastName}
            </span>
          </div>
          <div className={styles.field}>
            <span className={styles.label}>Oprettet</span>
            <span className={styles.value}>{formatDate(offer.createdAt)}</span>
          </div>
        </div>
      </div>

      {actions && (
        <div className={styles.actionsGroup}>
          <div className={styles.actionsLeft}>{actions.left}</div>
          <div className={styles.actionsRight}>{actions.right}</div>
        </div>
      )}
    </div>
  );
};

export default TakeawayOfferDetailLayout;
