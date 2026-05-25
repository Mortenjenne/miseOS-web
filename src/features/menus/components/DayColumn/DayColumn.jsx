import styles from './DayColumn.module.css'
import MenuSlotCard from "../MenuSlotCard/MenuSlotCard";

const DayColumn = ({ day, menuItems, language }) => {
  return (
    <div className={styles.dayCard}>
      <div className={styles.dayHeader}>
        <h2 className={styles.dayName}>{day.dayName}</h2>
        <p className={styles.dateText}>{day.date}</p>
      </div>
      <div className={styles.slots}>
        {menuItems.map((menuItem) => (
          <MenuSlotCard key={menuItem.menuSlotId} menuItem={menuItem} language={language} />
        ))}
      </div>
    </div>
  );
};
export default DayColumn;