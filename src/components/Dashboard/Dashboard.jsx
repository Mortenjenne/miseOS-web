import styles from './Dashboard.module.css'
import DashboardContent from './DashboardContent/DashboardContent';
import TopBar from './TopBar/TopBar';

const Dashboard = () => {

return(
    <div className={styles.container}>
        <TopBar />
        <DashboardContent />
    </div>
)
}

export default Dashboard;