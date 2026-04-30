import classes from "./Button.module.css";

const Button = ({ name, onClick, type = "button", variant = "primary" }) => {
  const buttonClass = `${classes.btn} ${classes[variant]}`;

  return (
    <button type={type} className={buttonClass} onClick={onClick}>
      {name}
    </button>
  );
};

export default Button;
