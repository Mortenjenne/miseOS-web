import styles from './DashboardContent.module.css';
import StatCard from '../StatCard/StatCard';
import RequestsCard from '../RequestsCard/RequestsCard'

const DashboardContent = () => {
  return (
    <div className={styles.contentArea}>
      <StatCard title="Ventende forslag" value={3} cols={4} />
      <StatCard title="Vareanmodninger" value={7} cols={4} />
      <StatCard title="Takeaway i dag" value={2} cols={4} />
      <RequestsCard />
    </div>
  );
};

export default DashboardContent;
