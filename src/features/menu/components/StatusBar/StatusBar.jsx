import styles from './StatusBar.module.css';

const StatusBar = ( {status, isWorking} ) => {

    return(
        <div>
            <h2>{status}</h2>

        </div>
    )
};

export default StatusBar;