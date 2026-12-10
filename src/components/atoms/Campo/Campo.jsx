// Campo de formulario con etiqueta asociada, ayuda y mensaje de error (Bootstrap)
export function Campo({ id, label, registro, error, ayuda, as = 'input', className = 'forma-grupo', children, ...props }) {
  const Control = as;
  const base = as === 'select' ? 'form-select' : 'form-control';
  return (
    <div className={`${className} mb-3`}>
      <label htmlFor={id} className="form-label">{label}</label>
      <Control id={id} className={`${base}${error ? ' is-invalid' : ''}`}
        aria-invalid={!!error} aria-describedby={`${id}-msg`} {...registro} {...props}>
        {children}
      </Control>
      <div id={`${id}-msg`} className={error ? 'invalid-feedback d-block' : 'form-text'}>
        {error ? error.message : ayuda}
      </div>
    </div>
  );
}
