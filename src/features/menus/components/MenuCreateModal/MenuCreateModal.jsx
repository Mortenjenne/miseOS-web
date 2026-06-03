import styles from './MenuCreateModal.module.css';

const MenuCreateModal = ({ children, onClose }) => {
  return (
    <div className={styles.overlay} onMouseDown={onClose}>
      <div className={styles.modal} onMouseDown={(e) => e.stopPropagation()}>
        {children}
      </div>
    </div>
  );
};

export default MenuCreateModal;
