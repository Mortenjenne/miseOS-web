import classes from './Button.module.css';

const Button = ({
  name,
  icon,
  onClick,
  type = 'button',
  variant = 'primary',
}) => {
  const buttonClass = `${classes.btn} ${classes[variant]}`;

  return (
    <button type={type} className={buttonClass} onClick={onClick}>
      {icon && <span className={classes.icon}>{icon}</span>}
      {name}
    </button>
  );
};

export default Button;
