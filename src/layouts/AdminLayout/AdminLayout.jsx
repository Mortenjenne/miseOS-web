import Sidebar from "../../components/Sidebar/Sidebar"
import Dashboard from "../../components/Dashboard/Dashboard"
import styles from './AdminLayout.module.css';

const AdminLayout = () => {

    return( 
      <>

      <main className={styles.container}>
        <Sidebar />
        <Dashboard />
      </main>

      </>
    )

}

export default AdminLayout;