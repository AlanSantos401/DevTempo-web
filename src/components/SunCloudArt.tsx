import { useId } from 'react';
import { mdiFlash } from '@mdi/js';

import { isRainCode, isSnowCode, isThunderCode } from '../utils/weather';

interface SunCloudArtProps {
  size?: number;
  isDay?: boolean;
  code?: number;
  className?: string;
}

const BASE_WIDTH = 200;
const BASE_HEIGHT = 190;

const NIGHT_STARS = [
  { x: 26, y: 18, r: 1.5 },
  { x: 160, y: 34, r: 1.2 },
  { x: 138, y: 6, r: 1 },
  { x: 52, y: 58, r: 1 },
  { x: 178, y: 88, r: 1.1 },
];

export function SunCloudArt({ size = 180, isDay = true, code = 2, className }: SunCloudArtProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const showRain = isDay && isRainCode(code) && !isSnowCode(code) && !isThunderCode(code);
  const showStorm = isThunderCode(code);
  const showSnow = isSnowCode(code);

  return (
    <svg
      className={className}
      width={size}
      height={(size * BASE_HEIGHT) / BASE_WIDTH}
      viewBox={`0 0 ${BASE_WIDTH} ${BASE_HEIGHT}`}
      style={{ overflow: 'visible' }}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id={`sca-glow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={isDay ? '#FFC93C' : '#9CC8FF'} stopOpacity={isDay ? 0.32 : 0.26} />
          <stop offset="45%" stopColor={isDay ? '#FFC93C' : '#9CC8FF'} stopOpacity={isDay ? 0.14 : 0.12} />
          <stop offset="100%" stopColor={isDay ? '#FFC93C' : '#9CC8FF'} stopOpacity={0} />
        </radialGradient>
        <radialGradient id={`sca-sunGlow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFB53A" stopOpacity="0.55" />
          <stop offset="65%" stopColor="#FFB53A" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#FFB53A" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`sca-moonGlow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#C6E0FF" stopOpacity="0.42" />
          <stop offset="65%" stopColor="#C6E0FF" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#C6E0FF" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`sca-ray-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFE59A" />
          <stop offset="100%" stopColor="#FFB52E" />
        </linearGradient>
        <linearGradient id={`sca-sun-${uid}`} x1="20%" y1="10%" x2="85%" y2="95%">
          <stop offset="0%" stopColor="#FFED9B" />
          <stop offset="50%" stopColor="#FFCB46" />
          <stop offset="100%" stopColor="#FF9C1A" />
        </linearGradient>
        <linearGradient id={`sca-moon-${uid}`} x1="25%" y1="10%" x2="80%" y2="95%">
          <stop offset="0%" stopColor="#FBFDFF" />
          <stop offset="100%" stopColor="#D5E6F7" />
        </linearGradient>
        <linearGradient id={`sca-cloudA-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#D3E4F5" />
        </linearGradient>
        <linearGradient id={`sca-cloudB-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#DCEAF8" />
        </linearGradient>
        <linearGradient id={`sca-cloudC-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#D8E8F7" />
        </linearGradient>
        <linearGradient id={`sca-cloudBody-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#D3E4F5" />
        </linearGradient>
      </defs>

      <circle cx={100} cy={80} r={120} fill={`url(#sca-glow-${uid})`} />

      {isDay ? (
        <g>
          {Array.from({ length: 12 }).map((_, index) => (
            <rect
              key={index}
              x={97.5}
              y={-15}
              width={5}
              height={24}
              rx={2.5}
              fill={`url(#sca-ray-${uid})`}
              transform={`rotate(${index * 30} 100 80)`}
            />
          ))}
          <circle cx={100} cy={80} r={92} fill={`url(#sca-sunGlow-${uid})`} />
          <circle cx={100} cy={80} r={66} fill={`url(#sca-sun-${uid})`} />
          <rect
            x={58}
            y={32}
            width={44}
            height={30}
            rx={22}
            fill="rgba(255, 255, 255, 0.38)"
            transform="rotate(-24 80 47)"
          />
        </g>
      ) : (
        <g>
          {NIGHT_STARS.map((star, index) => (
            <circle key={index} cx={star.x} cy={star.y} r={star.r} fill="rgba(255, 255, 255, 0.85)" />
          ))}
          <circle cx={109} cy={67} r={88} fill={`url(#sca-moonGlow-${uid})`} />
          <circle cx={109} cy={67} r={59} fill={`url(#sca-moon-${uid})`} />
          <circle cx={132} cy={48} r={10} fill="rgba(166, 197, 227, 0.55)" />
          <circle cx={97.5} cy={77.5} r={7.5} fill="rgba(166, 197, 227, 0.45)" />
        </g>
      )}

      {/* front cloud */}
      <g transform="translate(6 86)">
        <rect x={22} y={80} width={148} height={16} rx={8} fill="rgba(2, 14, 30, 0.45)" />
        <circle cx={55} cy={61} r={37} fill={`url(#sca-cloudA-${uid})`} />
        <circle cx={107} cy={41} r={31} fill={`url(#sca-cloudB-${uid})`} />
        <circle cx={146} cy={54} r={24} fill={`url(#sca-cloudC-${uid})`} />
        <rect x={4} y={50} width={182} height={62} rx={31} fill={`url(#sca-cloudBody-${uid})`} />
        <rect
          x={40}
          y={36}
          width={30}
          height={20}
          rx={15}
          fill="rgba(255, 255, 255, 0.55)"
          transform="rotate(-18 55 46)"
        />
        <rect x={24} y={58} width={70} height={12} rx={6} fill="rgba(255, 255, 255, 0.35)" />
      </g>

      {showRain && (
        <g>
          {[0, 1, 2, 3].map((index) => {
            const x = 38 + index * 32;
            const y = 146 + (index % 2) * 6;
            return (
              <rect
                key={index}
                x={x}
                y={y}
                width={5}
                height={17}
                rx={2.5}
                fill="#59B6FF"
                transform={`rotate(14 ${x + 2.5} ${y + 8.5})`}
              />
            );
          })}
        </g>
      )}

      {showStorm && (
        <g transform="translate(78 134) scale(1.75)">
          <path d={mdiFlash} fill="#FFD75E" />
        </g>
      )}

      {showSnow && (
        <g>
          {[0, 1, 2].map((index) => (
            <circle
              key={index}
              cx={62 + index * 32 + 4.5}
              cy={148 + (index % 2) * 8 + 4.5}
              r={4.5}
              fill="#EAF5FF"
            />
          ))}
        </g>
      )}
    </svg>
  );
}
