export function Button({ children, onClick, variant = 'primary', type = 'button', ...props }) {
  return (
    <button type={type} className={`btn btn-${variant}`} onClick={onClick} {...props}>
      {children}
    </button>
  );
}