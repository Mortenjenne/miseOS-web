import { Outlet } from 'react-router-dom';
import { useState } from 'react';
import Sidebar from "../../components//layout/Sidebar/Sidebar";
import AdminTopBar from "../../components/layout/AdminTopBar/AdminTopBar";
import styles from './AdminLayout.module.css';

const AdminLayout = () => {
    const [inspirations, setInspirations] = useState([]);
    const [hasGenerated, setHasGenerated] = useState(false);
  return (
    <main className={styles.container}>
      <Sidebar />
      <div className={styles.mainArea}>
        <AdminTopBar />
        <div className={styles.pageContent}>
          <Outlet context={{inspirations, setInspirations, hasGenerated, setHasGenerated}} />
        </div>
      </div>
    </main>
  );
};

export default AdminLayout;