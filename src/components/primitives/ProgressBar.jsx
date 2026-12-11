export default function ProgressBar({ value = 0, label }) {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <div className="field">
      <div className="field-label">
        <span>{label || 'Processing...'}</span>
        <span>{clamped}%</span>
      </div>
      <div
        className="progress-track"
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div className="progress-fill" style={{ width: `${clamped}%` }} />
      </div>
    </div>
  );
}
