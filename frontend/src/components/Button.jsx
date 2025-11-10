
export default function Button({ 
  children, 
  variant = 'primary', 
  size = 'md',
  leftIcon, 
  rightIcon,
  onClick,
  type = 'button',
  disabled = false,
  className = '',
  ...props 
}) {
  const classNames = [
    'btn',
    `btn-${variant}`,
    `btn-${size}`,
    disabled ? 'btn-disabled':'',
    className
  ].join(' ');

  return (
    <button 
      type={type}
      className={classNames}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {leftIcon && <span className="btn-icon-left">{leftIcon}</span>}
      {children}
      {rightIcon && <span className="btn-icon-right">{rightIcon}</span>}
    </button>
  );
}
