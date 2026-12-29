import { mdiLeaf, mdiTshirtCrew } from '@mdi/js';

import { colors } from '../theme';
import type { AirQuality } from '../types/weather';
import { aqiInfo } from '../utils/weather';
import { GlassCard } from './GlassCard';
import { Icon } from './Icon';

export function AirQualityCard({ air }: { air: AirQuality | null }) {
  const aqi = air?.europeanAqi ?? null;
  const info = aqiInfo(aqi);
  const ratio = aqi === null ? 0 : Math.max(0.04, Math.min(1, aqi / 100));

  return (
    <GlassCard className="metric-card air-card" padded={false}>
      <div className="metric-card__content">
        <div className="metric-card__header">
          <Icon path={mdiTshirtCrew} size={17} color={colors.blueSoft} />
          <span className="metric-card__title">Qualidade do Ar</span>
        </div>

        <div className="air-card__value-row">
          <span className="air-card__value">{info.label}</span>
          {aqi !== null && aqi <= 20 && (
            <Icon path={mdiLeaf} size={15} color={colors.green} />
          )}
        </div>

        <div className="meter-track">
          <div className="meter-track__fill meter-track__fill--air" />
          {aqi !== null && (
            <span className="meter-track__marker meter-track__marker--strong" style={{ left: `${ratio * 100}%` }} />
          )}
        </div>

        <span className="air-card__caption">
          {aqi !== null ? `AQI ${Math.round(aqi)} · ${info.caption}` : info.caption}
        </span>
      </div>
    </GlassCard>
  );
}
