import styles from './Input.module.css';

const Input = ({
  label,
  type = 'text',
  value,
  name,
  onChange,
  placeholder = 'none',
  required,
  hasError,
  errorMessage
}) => {
  return (
    <div className={styles.inputGroup}>
      <label className={styles.labelWrapper}>
        {label && <span className={styles.labelText}>{label}</span>}

        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          placeholder={placeholder}
          className={`${styles.inputField} ${
            hasError ? styles.errorField : ''
          }`}
        />
      </label>

      {hasError && errorMessage && (
        <span className={styles.errorText}>
          {errorMessage}
        </span>
      )}
    </div>
  );
};

export default Input;
