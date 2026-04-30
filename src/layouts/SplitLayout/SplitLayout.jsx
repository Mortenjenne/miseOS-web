import styles from './SplitLayout.module.css'

const SplitLayout = ( { children, imageSideClass } ) => {
  return (
    <div className={styles.splitContainer}>
      
      <div className={styles.formSide}>
        <div className={styles.formWrapper}>
          
          {children}

        </div>
      </div>
      
      <div className={`${styles.imageSide} ${imageSideClass ? styles[imageSideClass] : ''}`}></div>
      
    </div>
  )
}

export default SplitLayout