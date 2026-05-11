import styles from './LogoContainer.module.css';
import Logo from '../../../common/Logo/Logo';

const LogoContainer = ({ collapsed }) => {
  return (
    <div className={styles.logoContainer}>
      <Logo size={collapsed ? 'sm' : 'md'} />
    </div>
  );
};

export default LogoContainer;
