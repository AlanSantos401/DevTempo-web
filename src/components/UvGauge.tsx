const RADIUS = 88;
const TOTAL = Math.PI * RADIUS;
const SEGMENT_COLORS = ['#5BD75B', '#E9D156', '#F5A02D', '#EE5A45', '#B36BFF'];
const SEGMENT_LENGTH = TOTAL / SEGMENT_COLORS.length;
const ARC = 'M 12 100 A 88 88 0 0 1 188 100';

export function UvGauge({ value, height = 80 }: { value: number; height?: number }) {
  const ratio = Math.max(0, Math.min(1, value / 11));
  const angle = Math.PI * (1 - ratio);
  const needleX = 100 + 58 * Math.cos(angle);
  const needleY = 100 - 58 * Math.sin(angle);

  return (
    <svg width="100%" height={height} viewBox="0 0 200 108" aria-hidden="true" focusable="false">
      <path
        d={ARC}
        stroke="rgba(255, 255, 255, 0.10)"
        strokeWidth={14}
        strokeLinecap="round"
        fill="none"
      />
      {SEGMENT_COLORS.map((color, index) => (
        <path
          key={color}
          d={ARC}
          stroke={color}
          strokeWidth={14}
          fill="none"
          strokeDasharray={`${SEGMENT_LENGTH - 3} ${TOTAL}`}
          strokeDashoffset={-index * SEGMENT_LENGTH}
        />
      ))}
      <line
        x1={100}
        y1={100}
        x2={needleX}
        y2={needleY}
        stroke="#FFFFFF"
        strokeWidth={4}
        strokeLinecap="round"
      />
      <circle cx={100} cy={100} r={7.5} fill="#FFFFFF" />
      <circle cx={100} cy={100} r={3.2} fill="#0A2A55" />
    </svg>
  );
}
