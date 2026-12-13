export function FormInput({ label, id, error, ...props }) {
  return (
    <div className="form-group">
      <label htmlFor={id} className="form-label">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`form-input ${error ? 'input-error' : ''}`}
        {...props}
      />
      {error && (
        <span id={`${id}-error`} role="alert" className="error-text">
          {error}
        </span>
      )}
    </div>
  );
}
