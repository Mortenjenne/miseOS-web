import { Outlet } from 'react-router-dom';
import Sidebar from "../../components//layout/Sidebar/Sidebar";
import TopBar from "../../components/Dashboard/TopBar/TopBar";
import styles from './AdminLayout.module.css';

const AdminLayout = () => {
  return (
    <main className={styles.container}>
      <Sidebar />
      <div className={styles.mainArea}>
        <TopBar />
        <div className={styles.pageContent}>
          <Outlet />
        </div>
      </div>
    </main>
  );
};

export default AdminLayout;