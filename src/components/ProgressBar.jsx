export default function ProgressBar({ value, label }) {
  return (
    <div>
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm text-text-secondary">{label}</span>
        <span className="text-sm font-semibold text-accent-light">
          {Math.round(value)}%
        </span>
      </div>
      <div className="w-full h-2 bg-dark-700 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-accent to-accent-light rounded-full card-transition"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}
