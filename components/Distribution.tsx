export type Belief = { withSystem: number; withoutSystem: number; spread?: number };

export const DEFAULT_SPREAD = 10;

const WIDTH = 600;
const HEIGHT = 180;
const PAD_X = 12;
const PAD_TOP = 14;
const PAD_BOTTOM = 26;
const STEPS = 120;

function density(x: number, mean: number, sd: number) {
  const z = (x - mean) / sd;
  return Math.exp(-0.5 * z * z) / (sd * Math.sqrt(2 * Math.PI));
}

function curve(beliefs: Belief[], key: "withSystem" | "withoutSystem") {
  const points: number[] = [];
  for (let i = 0; i <= STEPS; i += 1) {
    const x = (i / STEPS) * 100;
    let sum = 0;
    for (const belief of beliefs) sum += density(x, belief[key], belief.spread ?? DEFAULT_SPREAD);
    points.push(beliefs.length ? sum / beliefs.length : 0);
  }
  return points;
}

export function mean(beliefs: Belief[], key: "withSystem" | "withoutSystem") {
  if (!beliefs.length) return 0;
  return Math.round(beliefs.reduce((total, belief) => total + belief[key], 0) / beliefs.length);
}

function toX(value: number) {
  return PAD_X + (value / 100) * (WIDTH - PAD_X * 2);
}

function paths(points: number[], peak: number) {
  const base = HEIGHT - PAD_BOTTOM;
  const scale = (base - PAD_TOP) / (peak || 1);
  const line = points
    .map((value, i) => `${i === 0 ? "M" : "L"}${toX((i / STEPS) * 100).toFixed(1)},${(base - value * scale).toFixed(1)}`)
    .join(" ");
  return { line, area: `${line} L${toX(100)},${base} L${toX(0)},${base} Z` };
}

export function Distribution({ beliefs, draft }: { beliefs: Belief[]; draft?: Belief }) {
  const withPoints = curve(beliefs, "withSystem");
  const withoutPoints = curve(beliefs, "withoutSystem");
  const draftWith = draft ? curve([draft], "withSystem") : [];
  const draftWithout = draft ? curve([draft], "withoutSystem") : [];
  const peak = Math.max(...withPoints, ...withoutPoints, ...draftWith, ...draftWithout);

  const withPath = paths(withPoints, peak);
  const withoutPath = paths(withoutPoints, peak);
  const withMean = mean(beliefs, "withSystem");
  const withoutMean = mean(beliefs, "withoutSystem");
  const base = HEIGHT - PAD_BOTTOM;

  return (
    <figure className="dist">
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role="img"
        aria-label={`Forecasts centre on ${withMean}% with the system and ${withoutMean}% without it.`}
      >
        {[0, 25, 50, 75, 100].map((tick) => (
          <g key={tick}>
            <line className="dist-grid" x1={toX(tick)} x2={toX(tick)} y1={PAD_TOP} y2={base} />
            <text className="dist-tick" x={toX(tick)} y={HEIGHT - 8} textAnchor="middle">
              {tick}%
            </text>
          </g>
        ))}
        <line className="dist-axis" x1={toX(0)} x2={toX(100)} y1={base} y2={base} />
        {beliefs.length ? (
          <>
            <path className="dist-area dist-without" d={withoutPath.area} />
            <path className="dist-line dist-without" d={withoutPath.line} />
            <path className="dist-area dist-with" d={withPath.area} />
            <path className="dist-line dist-with" d={withPath.line} />
            <line className="dist-mean dist-without" x1={toX(withoutMean)} x2={toX(withoutMean)} y1={PAD_TOP} y2={base} />
            <line className="dist-mean dist-with" x1={toX(withMean)} x2={toX(withMean)} y1={PAD_TOP} y2={base} />
          </>
        ) : null}
        {draft ? (
          <>
            <path className="dist-line dist-draft" d={paths(draftWithout, peak).line} />
            <path className="dist-line dist-draft dist-draft-with" d={paths(draftWith, peak).line} />
          </>
        ) : null}
      </svg>
      <figcaption className="dist-legend">
        <span className="dist-key dist-key-with">
          With the system <strong>{withMean}%</strong>
        </span>
        <span className="dist-key dist-key-without">
          Without it <strong>{withoutMean}%</strong>
        </span>
        <span className="dist-gap">
          {Math.abs(withMean - withoutMean)} point gap · {beliefs.length} {beliefs.length === 1 ? "forecast" : "forecasts"}
        </span>
      </figcaption>
    </figure>
  );
}
