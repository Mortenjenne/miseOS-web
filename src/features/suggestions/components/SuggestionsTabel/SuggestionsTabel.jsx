import styles from './SuggestionsTabel.module.css';
import Badge from '../../../../components/common/Badge/Badge';
import { FiEye } from "react-icons/fi";

const SuggestionsTabel = ( {suggestions} ) => {

    return(
        <div>
            <table>
                <thead>
                    <th>Rettens navn</th>
                    <th>Station</th>
                    <th>Oprettet af</th>
                    <th>Uge</th>
                    <th>Status</th>
                    <th>Se mere</th>
                </thead>
                <tbody>
                    {suggestions.map(suggestion => (
                        <SuggestionRow key={suggestion.id} suggestion={suggestion} />
                    ))}

                </tbody>
            </table>
        </div>
    )
};

const SuggestionRow = ( {suggestion} ) => {

    return(
        <>
        <tr>
            <td>{suggestion.nameDA}</td>
            <td>{suggestion.station}</td>
            <td>{suggestion.createdBy.firstName}</td>
            <td>{suggestion.targetWeek}</td>
            <td><Badge status={suggestion.dishStatus} /></td>
            <td><FiEye /></td>
        </tr>
        </>
    )

}

export default SuggestionsTabel;