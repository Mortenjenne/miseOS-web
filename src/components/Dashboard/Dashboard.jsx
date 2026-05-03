import styles from './Dashboard.module.css'
import TopBar from './TopBar/TopBar';

const Dashboard = () => {

return(
    <div className={styles.container}>
        <TopBar />
    </div>
)
}

export default Dashboard;