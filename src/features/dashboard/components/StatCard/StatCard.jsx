import styles from './StatCard.module.css';
import Card from '../../../../components/common/Card/Card';

const StatCard = ({ title, value, subtext, cols }) => {
    return (
        <Card cols={cols}>
            <div className={styles.statCard}>
                <span className={styles.title}>{title}</span>
                <span className={styles.value}>{value}</span>
                {subtext && <span className={styles.subtext}>{subtext}</span>}
            </div>
        </Card>
    )
}

export default StatCard;