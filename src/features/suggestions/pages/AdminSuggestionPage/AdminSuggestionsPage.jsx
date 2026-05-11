import styles from './AdminSuggestionPage.module.css';

const AdminSuggestionPage = () => {
  return (
    <div className={styles.pageContainer}>
      <header className={styles.header}>
        <h1 className={styles.title}>Menu forslag</h1>
        <p className={styles.subtitle}>
          Godkend eller afvis, forslag til den kommende uges menu
        </p>
        <p className={styles.subtitle}>Den kommende uge er: 12</p>
      </header>

    </div>
  );
};

export default AdminSuggestionPage;
