import { useNavigate } from 'react-router';
import styles from '../shared/DashboardCards.module.css';
import Card from '../../../../components/ui/Card/Card';
import Badge from '../../../../components/ui/Badge/Badge';
import SeeAllLink from '../../../../components/ui/SeeAllLink/SeeAllLink';

const MenuStatusCard = ({ cols, menus = [] }) => {
  const navigate = useNavigate();

  return (
    <Card cols={cols}>
      <div className={styles.cardHeader}>
        <h3 className={styles.cardTitle}>Menuer</h3>
      </div>

      <div className={styles.listContainer}>
        {menus.length === 0 ? (
          <p className={styles.emptyText}>Ingen menuer oprettet endnu</p>
        ) : (
          menus.map((menu) => (
            <div
              key={menu.id}
              className={styles.listItem}
              onClick={() => navigate(`/admin/menus/${menu.id}`)}
              style={{ cursor: 'pointer' }}
            >
              <div className={styles.itemInfo}>
                <h4 className={styles.itemName}>
                  Uge {menu.weekNumber}, {menu.year}
                </h4>
                <p className={styles.itemSubtext}>
                  {menu.slotCount} {menu.slotCount === 1 ? 'ret' : 'retter'} tilføjet
                </p>
              </div>
              <Badge status={menu.menuStatus} />
            </div>
          ))
        )}
      </div>

      <div className={styles.footer}>
        <SeeAllLink to="/admin/menus" text="Gå til menuplanlægning" />
      </div>
    </Card>
  );
};

export default MenuStatusCard;