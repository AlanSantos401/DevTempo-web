import { useId } from 'react';

import { isFogCode, isRainCode, isSnowCode, isThunderCode } from '../utils/weather';

type GlyphKind =
  | 'sun'
  | 'moon'
  | 'partly'
  | 'moonCloud'
  | 'cloudy'
  | 'rain'
  | 'storm'
  | 'snow'
  | 'fog';

function glyphKindFor(code: number, isDay: boolean): GlyphKind {
  if (isSnowCode(code)) return 'snow';
  if (isThunderCode(code)) return 'storm';
  if (isRainCode(code)) return 'rain';
  if (isFogCode(code)) return 'fog';
  if (code === 3) return 'cloudy';

  if (!isDay) {
    if (code === 2) return 'moonCloud';
    return 'moon';
  }

  if (code === 2) return 'partly';
  if (code === 0 || code === 1) return 'sun';
  return 'cloudy';
}

function Sun({
  x,
  y,
  size,
  fill,
}: {
  x: number;
  y: number;
  size: number;
  fill: string;
}) {
  const cx = x + size / 2;
  const cy = y + size / 2;
  return (
    <g>
      <circle cx={cx} cy={cy} r={size * 0.72} fill="rgba(255, 206, 84, 0.18)" />
      <circle cx={cx} cy={cy} r={size / 2} fill={fill} />
      <ellipse
        cx={x + size * 0.35}
        cy={y + size * 0.29}
        rx={size * 0.17}
        ry={size * 0.1}
        fill="rgba(255, 255, 255, 0.45)"
      />
    </g>
  );
}

function Moon({
  x,
  y,
  size,
  fill,
}: {
  x: number;
  y: number;
  size: number;
  fill: string;
}) {
  const cx = x + size / 2;
  const cy = y + size / 2;
  return (
    <g>
      <circle cx={cx} cy={cy} r={size * 0.74} fill="rgba(198, 224, 255, 0.14)" />
      <circle cx={cx} cy={cy} r={size / 2} fill={fill} />
      <circle
        cx={x + size * 0.71}
        cy={y + size * 0.29}
        r={size * 0.09}
        fill="rgba(164, 194, 224, 0.55)"
      />
      <circle
        cx={x + size * 0.35}
        cy={y + size * 0.57}
        r={size * 0.07}
        fill="rgba(164, 194, 224, 0.45)"
      />
    </g>
  );
}

function Cloud({
  x,
  y,
  scale = 1,
  opacity = 1,
  dark = false,
  fill,
}: {
  x: number;
  y: number;
  scale?: number;
  opacity?: number;
  dark?: boolean;
  fill: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
      <rect
        x={3}
        y={19}
        width={26}
        height={2.6}
        rx={1.3}
        fill={dark ? 'rgba(6, 24, 44, 0.5)' : 'rgba(108, 150, 194, 0.35)'}
      />
      <rect x={0} y={9} width={32} height={11} rx={5.5} fill={fill} />
      <circle cx={10} cy={11} r={7} fill={fill} />
      <circle cx={20} cy={8} r={8} fill={fill} />
      <rect x={7} y={12} width={10} height={5} rx={2.5} fill="rgba(255, 255, 255, 0.65)" />
    </g>
  );
}

function Drops() {
  return (
    <g>
      {[0, 1, 2].map((index) => {
        const x = 11 + index * 5;
        const y = 22 + (index % 2) * 1.5;
        return (
          <line
            key={index}
            x1={x}
            y1={y}
            x2={x}
            y2={y + 5.6}
            stroke="#59B6FF"
            strokeWidth={2.4}
            strokeLinecap="round"
            transform={`rotate(12 ${x} ${y})`}
          />
        );
      })}
    </g>
  );
}

export function WeatherGlyph({
  code,
  isDay = true,
  size = 32,
  className,
}: {
  code: number;
  isDay?: boolean;
  size?: number;
  className?: string;
}) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const kind = glyphKindFor(code, isDay);

  const sunFill = `url(#wg-sun-${uid})`;
  const moonFill = `url(#wg-moon-${uid})`;
  const cloudFill = `url(#wg-cloud-${uid})`;
  const cloudDarkFill = `url(#wg-cloudDark-${uid})`;

  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 32 32"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`wg-sun-${uid}`} x1="20%" y1="10%" x2="85%" y2="95%">
          <stop offset="0%" stopColor="#FFE98A" />
          <stop offset="55%" stopColor="#FFC53D" />
          <stop offset="100%" stopColor="#FF9E1B" />
        </linearGradient>
        <linearGradient id={`wg-moon-${uid}`} x1="25%" y1="10%" x2="80%" y2="95%">
          <stop offset="0%" stopColor="#F9FDFF" />
          <stop offset="100%" stopColor="#CFE2F5" />
        </linearGradient>
        <linearGradient id={`wg-cloud-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#D8E7F7" />
        </linearGradient>
        <linearGradient id={`wg-cloudDark-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E8F1FB" />
          <stop offset="100%" stopColor="#AFC7DE" />
        </linearGradient>
      </defs>

      {kind === 'sun' && (
        <g>
          {Array.from({ length: 8 }).map((_, index) => (
            <rect
              key={index}
              x={14.9}
              y={0.5}
              width={2.2}
              height={4}
              rx={1.1}
              fill="#FFD75E"
              transform={`rotate(${index * 45} 16 16)`}
            />
          ))}
          <Sun x={8} y={8} size={16} fill={sunFill} />
        </g>
      )}

      {kind === 'moon' && (
        <g>
          <Moon x={8} y={7} size={17} fill={moonFill} />
          <circle cx={4} cy={7} r={1} fill="rgba(255, 255, 255, 0.75)" />
          <circle cx={25.8} cy={4.8} r={0.8} fill="rgba(255, 255, 255, 0.6)" />
          <circle cx={3.7} cy={22.7} r={0.7} fill="rgba(255, 255, 255, 0.5)" />
        </g>
      )}

      {kind === 'partly' && (
        <g>
          <Sun x={14.5} y={3} size={13} fill={sunFill} />
          <Cloud x={0} y={11} scale={0.86} fill={cloudFill} />
        </g>
      )}

      {kind === 'moonCloud' && (
        <g>
          <Moon x={14.5} y={3.5} size={13} fill={moonFill} />
          <Cloud x={0} y={13} scale={0.8} dark fill={cloudDarkFill} />
        </g>
      )}

      {kind === 'cloudy' && (
        <g>
          <Cloud
            x={13}
            y={3}
            scale={0.6}
            opacity={0.55}
            dark={!isDay}
            fill={isDay ? cloudFill : cloudDarkFill}
          />
          <Cloud x={0} y={9} scale={0.92} dark={!isDay} fill={isDay ? cloudFill : cloudDarkFill} />
        </g>
      )}

      {kind === 'rain' && (
        <g>
          <Cloud x={0} y={5} scale={0.94} dark={!isDay} fill={isDay ? cloudFill : cloudDarkFill} />
          <Drops />
        </g>
      )}

      {kind === 'storm' && (
        <g>
          <Cloud x={0} y={4} scale={0.94} dark={!isDay} fill={isDay ? cloudFill : cloudDarkFill} />
          <path d="M18 18 L12.2 25.2 L15.7 25.2 L13.6 30.5 L20.4 23.2 L16.8 23.2 Z" fill="#FFD75E" />
        </g>
      )}

      {kind === 'snow' && (
        <g>
          <Cloud x={0} y={4} scale={0.94} dark={!isDay} fill={isDay ? cloudFill : cloudDarkFill} />
          {[0, 1, 2].map((index) => (
            <circle
              key={index}
              cx={11.5 + index * 5.5}
              cy={24.5 + (index % 2) * 1.5}
              r={1.5}
              fill="#EAF5FF"
            />
          ))}
        </g>
      )}

      {kind === 'fog' && (
        <g>
          <Cloud
            x={1}
            y={2}
            scale={0.86}
            opacity={0.75}
            dark={!isDay}
            fill={isDay ? cloudFill : cloudDarkFill}
          />
          {[0, 1, 2].map((index) => (
            <rect
              key={index}
              x={5 + index * 2.5}
              y={18 + index * 4}
              width={24 - index * 4}
              height={2.4}
              rx={1.2}
              fill="rgba(215, 232, 248, 0.85)"
            />
          ))}
        </g>
      )}
    </svg>
  );
}
