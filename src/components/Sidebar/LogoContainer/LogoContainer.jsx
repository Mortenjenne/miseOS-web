import styles from './LogoContainer.module.css'
import Logo from '../../common/Logo/Logo'

const LogoContainer = () => {
    return (
        <div className={styles.logoContainer}>
            <Logo size="md" />
        </div>
    )
}

export default LogoContainer