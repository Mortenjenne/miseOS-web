import TakeawayOfferDetailLayout from '../../layout/TakeawayOfferDetailLayout';
import Button from '../../../../components/ui/Button/Button';

const AdminTakeawayOfferDetail = ({
  offer,
  onEdit,
  onEnable,
  onDisable,
  onDelete,
}) => {
  return (
    <TakeawayOfferDetailLayout
      offer={offer}
      actions={{
        left: <Button variant="danger" name="Slet tilbud" onClick={onDelete} />,
        right: (
          <>
            {offer.enabled && !offer.soldOut ? (
              <Button
                variant="secondary"
                name="Deaktiver"
                onClick={onDisable}
              />
            ) : (
              !offer.soldOut && (
                <Button variant="secondary" name="Aktiver" onClick={onEnable} />
              )
            )}
            <Button variant="primary" name="Rediger tilbud" onClick={onEdit} />
          </>
        ),
      }}
    />
  );
};

export default AdminTakeawayOfferDetail;
