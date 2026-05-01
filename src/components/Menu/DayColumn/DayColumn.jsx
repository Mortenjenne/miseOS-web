import styles from './DayColumn.module.css'
import MenuItemCard from "../MenuItemCard/MenuItemCard";

const DayColumn = ({ day, menuItems, language }) => {
  return (
    <div key={day.backendDay} className={styles.dayCard}>
      <h2>{day.dayName}</h2>
      <p className={styles.dateText}>{day.date}</p>

      {menuItems.map((menuItem) => ( 
        <MenuItemCard 
        key={menuItem.menuSlotId}
        menuItem={menuItem} 
        language={language} 
        />
      ))}

    </div>
  );
};

export default DayColumn;