import styles from './DashboardPage.module.css';
import StatCard from '../../components/Dashboard/StatCard/StatCard';
import RequestsCard from '../../components/Dashboard/RequestsCard/RequestsCard'
import SuggestionsCard from '../../components/Dashboard/SuggestionsCard/SuggestionsCard';
import TakeawayCard from '../../components/Dashboard/TakeAwayCard/TakeAwayCard';
import MenuStatusCard from '../../components/Dashboard/MenuStatusCard/MenuStatusCard';

const DashboardPage = () => {
  return (
    <div className={styles.contentArea}>
      <StatCard title="Ventende forslag" value={3} subtext="Kræver din godkendelse" cols={4} />
      <StatCard title="Vareanmodninger" subtext="Kræver din godkendelse" value={7} cols={4} />
      <StatCard title="Takeaway i dag" subtext="14 portioner til salg" value={2} cols={4} />
      <RequestsCard cols={8} />
      <TakeawayCard cols={4} />
      <SuggestionsCard cols={6}/>
      <MenuStatusCard cols={6} />
    </div>
  );
};

export default DashboardPage;
