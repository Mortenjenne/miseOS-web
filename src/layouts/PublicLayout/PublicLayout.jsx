import { Outlet } from 'react-router-dom';
import PublicHeader from '../../components/layout/PublicHeader/PublicHeader';
import Footer from '../../components/layout/Footer/Footer';
import classes from './PublicLayout.module.css';

const PublicLayout = () => {
  return (
    <div className={classes.layoutWrapper}>
      <PublicHeader />

      <main className={classes.mainContent}>
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};

export default PublicLayout;
