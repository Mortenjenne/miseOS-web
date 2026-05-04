import styles from './StatCard.module.css';
import Card from '../../common/Card/Card';

const StatCard = ({ title, value, cols }) => {
    return (
        <Card cols={cols}>
            <div className={styles.statCard}>
                <span className={styles.title}>{title}</span>
                <span className={styles.value}>{value}</span>
            </div>
        </Card>
    )
}


export default StatCard;