import { mdiWhiteBalanceSunny } from '@mdi/js';

import { colors } from '../theme';
import { uvInfo } from '../utils/weather';
import { GlassCard } from './GlassCard';
import { Icon } from './Icon';
import { UvGauge } from './UvGauge';

export function UvIndexCard({ value }: { value: number }) {
  const info = uvInfo(value);
  const ratio = Math.max(0, Math.min(1, value / 11));

  return (
    <GlassCard className="metric-card uv-card" padded={false}>
      <div className="metric-card__content">
        <div className="metric-card__header">
          <Icon path={mdiWhiteBalanceSunny} size={15} color={colors.yellow} />
          <span className="metric-card__title">Índice UV</span>
        </div>

        <UvGauge value={value} height={72} />

        <div className="uv-card__value-row">
          <span className="uv-card__value">{Math.round(value)}</span>
          <span className="uv-card__level" style={{ color: info.color }}>
            {info.label}
          </span>
        </div>

        <div className="meter-track">
          <div className="meter-track__fill meter-track__fill--uv" />
          <span className="meter-track__marker" style={{ left: `${ratio * 100}%` }} />
        </div>
      </div>
    </GlassCard>
  );
}
