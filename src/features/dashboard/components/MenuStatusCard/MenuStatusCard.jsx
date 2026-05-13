import styles from '../shared/DashboardCards.module.css';
import Card from '../../../../components/common/Card/Card';
import Badge from '../../../../components/common/Badge/Badge';
import SeeAllLink from '../../../../components/common/SeeAllLink/SeeAllLink';

const MenuStatusCard = ( {cols} ) => {
  
  const menus = [
    { id: 1, weekNumber: 19, menuStatus: "PUBLISHED", slotCount: 15 },
    { id: 2, weekNumber: 20, menuStatus: "DRAFT", slotCount: 8 }
  ];

  return (
    <Card cols={cols}>
      <div className={styles.cardHeader}>
        <h3 className={styles.cardTitle}>Menu Status</h3>
      </div>

      <div className={styles.listContainer}>
        {menus.map(menu => (
          <div key={menu.id} className={styles.listItem}>
            <div className={styles.itemInfo}>
              <h4 className={styles.itemName}>Uge {menu.weekNumber}</h4>
              <p className={styles.itemSubtext}>
                {menu.slotCount} retter tilføjet
              </p>
            </div>
            
            <Badge 
              status={menu.menuStatus} 
              label={menu.menuStatus === 'PUBLISHED' ? 'Publiceret' : 'Kladde'} 
            />
          </div>
        ))}
      </div>

      <div className={styles.footer}>
        <SeeAllLink to="/ugemenuer" text="Gå til menuplanlægning" />
      </div>
    </Card>
  );
};

export default MenuStatusCard;