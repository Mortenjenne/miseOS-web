import styles from './LogoContainer.module.css';
import Logo from '../../../ui/Logo/Logo';

const LogoContainer = ({ collapsed }) => {
  return (
    <div className={styles.logoContainer}>
      <Logo size={collapsed ? 'sm' : 'md'} />
    </div>
  );
};

export default LogoContainer;
