import type { CSSProperties } from 'react';

interface IconProps {
  path: string;
  size?: number;
  color?: string;
  className?: string;
  style?: CSSProperties;
  title?: string;
}

export function Icon({
  path,
  size = 20,
  color = 'currentColor',
  className,
  style,
  title,
}: IconProps) {
  return (
    <svg
      className={className}
      style={style}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <path d={path} fill={color} />
    </svg>
  );
}
