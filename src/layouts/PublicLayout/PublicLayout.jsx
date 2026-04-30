import { Outlet } from 'react-router-dom';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import classes from './PublicLayout.module.css';

const PublicLayout = () => {
  return (
    <div className={classes.layoutWrapper}>
      <Header />

      <main className={classes.mainContent}>
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};

export default PublicLayout;
