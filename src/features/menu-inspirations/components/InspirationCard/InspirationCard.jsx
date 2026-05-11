import styles from './InspirationCard.module.css';

const InspirationCard = ( {dish} ) => {

    return(
        <div className={styles.content}>
            <h3>{dish.nameDA}</h3>
            <p>{dish.descriptionDA}</p>

        </div>
    )
};

export default InspirationCard;