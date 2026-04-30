import styles from './Notification.module.css'

const Notification = ({ message, type = 'succes' }) => {
  if (message === null) {
    return null
  }

  return (
    <div className={`${styles.notification} ${styles[type]}`}>
      {message}
    </div>
  )
}

export default Notification