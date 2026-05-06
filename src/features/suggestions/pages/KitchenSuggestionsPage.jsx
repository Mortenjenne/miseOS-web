import styles from './KitchenSuggestionsPage.module.css';
import SuggestionForm from '../components/SuggestionForm/SuggestionForm';
import SuggestionList from '../components/SuggestionList/SuggestionList';
import Card from '../../../components/common/Card/Card';

const KitchenSuggestionsPage = () => {

  const handleCreateSuggestion = async (suggestion) => {
    console.log(suggestion);
  };

  const mySuggestions = [
    { id: 1, nameDA: 'Røget Laks', targetWeek: 20, status: 'PENDING' },
    { id: 2, nameDA: 'Kylling Danois', targetWeek: 19, status: 'APPROVED' },
    {
      id: 3,
      nameDA: 'Brændende Kærlighed',
      targetWeek: 19,
      status: 'REJECTED',
    },
  ];

  return (
    <div className={styles.pageContainer}>
      <header className={styles.header}>
        <h1 className={styles.title}>Menuforslag</h1>
        <p className={styles.subtitle}>
          Opret og følg status på dine indsendte retter
        </p>
      </header>

      <div className={styles.contentWrapper}>
        
        <Card>
          <div className={styles.cardHeader}>
            <h2>Nyt forslag</h2>
          </div>
          <SuggestionForm 
          allergens={[]}
          onSubmit={handleCreateSuggestion} 
          />
        </Card>

        <Card>
          <div className={styles.cardHeader}>
            <h2>Dine seneste forslag</h2>
          </div>
          <SuggestionList dishSuggestions={mySuggestions} />
        </Card>
      </div>
    </div>
  );
};

export default KitchenSuggestionsPage;
