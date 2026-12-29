import type { HTMLAttributes, ReactNode } from 'react';

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  padded?: boolean;
}

export function GlassCard({
  children,
  className = '',
  padded = true,
  ...rest
}: GlassCardProps) {
  return (
    <div
      className={`glass-card${padded ? '' : ' glass-card--flush'}${className ? ` ${className}` : ''}`}
      {...rest}
    >
      {children}
    </div>
  );
}
