import DishDetailLayout from '../../layouts/DishDetailLayout';
import Button from '../../../../components/ui/Button/Button';

const DishDetail = ({ dish, onUpdate, onDeactivate, onActivate, onDelete }) => {
  return (
    <DishDetailLayout
      dish={dish}
      actions={{
        left: <Button variant="danger" name="Slet ret" onClick={onDelete} />,

        right: (
          <>
            {dish.active ? (
              <Button
                variant="secondary"
                name="Deaktiver"
                onClick={onDeactivate}
              />
            ) : (
              <Button variant="secondary" name="Aktiver" onClick={onActivate} />
            )}

            <Button variant="primary" name="Rediger ret" onClick={onUpdate} />
          </>
        ),
      }}
    />
  );
};

export default DishDetail;
