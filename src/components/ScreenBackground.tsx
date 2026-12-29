import { gradientFor } from '../utils/weather';

interface ScreenBackgroundProps {
  code?: number;
  isDay?: boolean;
}

const STARS = [
  { top: '8%', left: '12%' },
  { top: '14%', left: '78%' },
  { top: '22%', left: '54%' },
  { top: '9%', left: '38%' },
  { top: '30%', left: '88%' },
  { top: '17%', left: '24%' },
  { top: '36%', left: '8%' },
  { top: '5%', left: '64%' },
];

export function ScreenBackground({ code = 2, isDay = true }: ScreenBackgroundProps) {
  const gradient = gradientFor(code, isDay);

  return (
    <div className="screen-bg" aria-hidden="true">
      <div
        className="screen-bg__gradient"
        style={{
          background: `linear-gradient(180deg, ${gradient[0]} 0%, ${gradient[1]} 38%, ${gradient[2]} 72%, ${gradient[3]} 100%)`,
        }}
      />
      <div className="screen-bg__glow screen-bg__glow--top" />
      <div className="screen-bg__glow screen-bg__glow--left" />

      {!isDay &&
        STARS.map((star, index) => (
          <span
            key={index}
            className={`screen-bg__star${index % 3 === 0 ? ' screen-bg__star--bright' : ''}`}
            style={{ top: star.top, left: star.left }}
          />
        ))}
    </div>
  );
}
