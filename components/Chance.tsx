function chanceSize(value: number, min: number, max: number) {
  const clamped = Math.max(0, Math.min(100, value));
  return Math.round(min + (clamped / 100) * (max - min));
}

function ChanceCol({
  label,
  value,
  compact,
}: {
  label: string;
  value: number;
  compact?: boolean;
}) {
  const fontSize = chanceSize(value, compact ? 12 : 24, compact ? 34 : 92);
  return (
    <div className="chance-col" title={compact ? `${value}% ${label.toLowerCase()}` : undefined}>
      <p className="chance-value" style={{ fontSize: `${fontSize}px` }}>
        <span className="chance-number">{value}</span>
        <span className="chance-unit">%</span>
      </p>
      <div className="chance-track" aria-hidden="true">
        <span className="chance-bar" style={{ ["--chance" as string]: `${value}%` }} />
      </div>
      <p className={compact ? "chance-label chance-label-compact" : "chance-label"}>{label}</p>
    </div>
  );
}

export function Chance({
  withSystem,
  withoutSystem,
  compact = false,
}: {
  withSystem: number;
  withoutSystem: number;
  compact?: boolean;
}) {
  return (
    <div className={compact ? "chance chance-compact" : "chance"} role="img" aria-label={`${withSystem}% with the system in place, ${withoutSystem}% if it had not been there.`}>
      <ChanceCol label={compact ? "With system" : "With the system in place"} value={withSystem} compact={compact} />
      <ChanceCol label={compact ? "Without" : "If it had not been there"} value={withoutSystem} compact={compact} />
    </div>
  );
}
