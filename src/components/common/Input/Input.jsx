import classes from './Input.module.css';

const Input = ({
  label,
  type = 'text',
  value,
  name,
  onChange,
  placeholder = 'none',
  required,
  hasError,
}) => {
  return (
    <div className={classes.inputGroup}>
      <label className={classes.labelWrapper}>
        {label && <span className={classes.labelText}>{label}</span>}

        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          placeholder={placeholder}
          className={`${classes.inputField} ${
            hasError ? classes.errorField : ''
          }`}
        />
      </label>
    </div>
  );
};

export default Input;
