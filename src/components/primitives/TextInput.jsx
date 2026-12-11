export default function TextInput({
  id,
  label,
  hint,
  value,
  onChange,
  placeholder,
  multiline = false,
  rows = 6,
  type = 'text',
  maxLength,
}) {
  return (
    <div className="field">
      {(label || hint) && (
        <label htmlFor={id} className="field-label">
          <span>{label}</span>
          {hint && <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>{hint}</span>}
        </label>
      )}
      {multiline ? (
        <textarea
          id={id}
          className="textarea"
          rows={rows}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          maxLength={maxLength}
        />
      ) : (
        <input
          id={id}
          type={type}
          className="input"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          maxLength={maxLength}
        />
      )}
    </div>
  );
}
