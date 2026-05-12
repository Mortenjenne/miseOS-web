import styles from './AdminSuggestionPage.module.css';
import SuggestionsTabel from '../../components/SuggestionsTabel/SuggestionsTabel';

const AdminSuggestionPage = ( {suggestions} ) => {
  return (
    <div className={styles.pageContainer}>
      <header className={styles.header}>
        <h1 className={styles.title}>Menu forslag</h1>
        <p className={styles.subtitle}>
          Godkend eller afvis, forslag til den kommende uges menu
        </p>
        <p className={styles.subtitle}>Den kommende uge er: 12</p>
      </header>

      <SuggestionsTabel suggestions={suggestions} />

    </div>
  );
};

export default AdminSuggestionPage;
