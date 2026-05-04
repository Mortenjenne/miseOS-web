import styles from './DashboardContent.module.css';
import StatCard from '../StatCard/StatCard';
import RequestsCard from '../RequestsCard/RequestsCard'
import SuggestionsCard from '../SuggestionsCard/SuggestionsCard';
import TakeawayCard from '../TakeAwayCard/TakeAwayCard';

const DashboardContent = () => {
  return (
    <div className={styles.contentArea}>
      <StatCard title="Ventende forslag" value={3} subtext="Kræver din godkendelse" cols={4} />
      <StatCard title="Vareanmodninger" subtext="Kræver din godkendelse" value={7} cols={4} />
      <StatCard title="Takeaway i dag" subtext="14 portioner til salg" value={2} cols={4} />
      <RequestsCard />
      <TakeawayCard />
      <SuggestionsCard />
    </div>
  );
};

export default DashboardContent;
