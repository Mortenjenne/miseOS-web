import styles from './SuggestionsTabel.module.css';

const SuggestionsTabel = ( {suggestions} ) => {

    return(
        <div>
            <table>
                <thead>
                    <th>Rettens navn</th>
                    <th>Station</th>
                    <th>Oprettet af</th>
                    <th>Uge</th>
                    
                </thead>
            </table>
        </div>
    )
}