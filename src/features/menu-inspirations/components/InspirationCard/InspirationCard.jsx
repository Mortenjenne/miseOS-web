import styles from './InspirationCard.module.css';

const InspirationCard = ( {dish} ) => {
    return(
        <div className={styles.card}>
            <h3 className={styles.title}>{dish.nameDA}</h3>
            <p className={styles.description}>{dish.descriptionDA}</p>
        </div>
    )
};

export default InspirationCard;