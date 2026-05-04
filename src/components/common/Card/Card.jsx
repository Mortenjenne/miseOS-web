import styles from './Card.module.css';

const Card = ({ cols = 12, children }) => {
    return (
        <div 
            className={styles.card}
            style={{ gridColumn: `span ${cols}` }}
        >
            {children}
        </div>
    )
}

export default Card;