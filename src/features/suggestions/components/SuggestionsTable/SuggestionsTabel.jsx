import styles from './SuggestionsTable.module.css';
import Badge from '../../../../components/common/Badge/Badge';
import { FiEye } from 'react-icons/fi';

const SuggestionsTable = ({ suggestions, onView }) => {
  return (
    <div>
      <table>
        <thead>
          <tr>
            <th>Rettens navn</th>
            <th>Station</th>
            <th>Oprettet af</th>
            <th>Uge</th>
            <th>Status</th>
            <th>Se mere</th>
          </tr>
        </thead>
        <tbody>
          {suggestions.map((suggestion) => (
            <SuggestionRow 
            key={suggestion.id} 
            suggestion={suggestion}
            onView={onView} 
            />
          ))}
        </tbody>
      </table>
    </div>
  );
};

const SuggestionRow = ({ suggestion, onView }) => {
  return (
    <tr>
      <td>{suggestion.nameDA}</td>
      <td>{suggestion.station.name}</td>
      <td>{suggestion.createdBy.firstName}</td>
      <td>{suggestion.targetWeek}</td>
      <td>
        <Badge status={suggestion.dishStatus} />
      </td>
      <td>
        <button onClick={() => onView(suggestion.id)}>
        <FiEye />
        </button>
      </td>
    </tr>
  );
};

export default SuggestionsTable;