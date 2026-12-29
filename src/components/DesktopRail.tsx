import {
  mdiCrosshairsGps,
  mdiInformationOutline,
  mdiLeaf,
  mdiMagnify,
  mdiRefresh,
  mdiTshirtCrew,
  mdiWhiteBalanceSunny,
} from '@mdi/js';

import { colors } from '../theme';
import type { AirQuality } from '../types/weather';
import { aqiInfo, uvInfo } from '../utils/weather';
import { GlassCard } from './GlassCard';
import { Icon } from './Icon';
import { UvGauge } from './UvGauge';

interface DesktopRailProps {
  locating?: boolean;
  uvIndex: number;
  air: AirQuality | null;
  onSearch: () => void;
  onLocate: () => void;
  onRefresh: () => void;
  onAbout: () => void;
}

function RailButton({
  icon,
  label,
  subtitle,
  onClick,
  loading,
}: {
  icon: string;
  label: string;
  subtitle: string;
  onClick: () => void;
  loading?: boolean;
}) {
  return (
    <button type="button" className="rail-button" onClick={onClick} disabled={loading}>
      <span className="rail-button__icon">
        {loading ? (
          <span className="spinner" aria-label="Carregando" />
        ) : (
          <Icon path={icon} size={18} color={colors.text} />
        )}
      </span>
      <span className="rail-button__text">
        <span className="rail-button__label">{label}</span>
        <span className="rail-button__sub">{subtitle}</span>
      </span>
    </button>
  );
}

function RailUvCard({ value }: { value: number }) {
  const info = uvInfo(value);
  const ratio = Math.max(0, Math.min(1, value / 11));

  return (
    <GlassCard className="rail-metric rail-metric--uv" padded={false}>
      <div className="rail-metric__content">
        <div className="rail-metric__header">
          <Icon path={mdiWhiteBalanceSunny} size={15} color={colors.yellow} />
          <span className="rail-metric__title">Índice UV</span>
        </div>

        <UvGauge value={value} height={66} />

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

function RailAirCard({ air }: { air: AirQuality | null }) {
  const aqi = air?.europeanAqi ?? null;
  const info = aqiInfo(aqi);
  const ratio = aqi === null ? 0 : Math.max(0.04, Math.min(1, aqi / 100));

  return (
    <GlassCard className="rail-metric rail-metric--air" padded={false}>
      <div className="rail-metric__content">
        <div className="rail-metric__header">
          <Icon path={mdiTshirtCrew} size={17} color={colors.blueSoft} />
          <span className="rail-metric__title">Qualidade do Ar</span>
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
            <span
              className="meter-track__marker meter-track__marker--strong"
              style={{ left: `${ratio * 100}%` }}
            />
          )}
        </div>

        <span className="air-card__caption">
          {aqi !== null ? `AQI ${Math.round(aqi)} · ${info.caption}` : info.caption}
        </span>
      </div>
    </GlassCard>
  );
}

export function DesktopRail({
  locating,
  uvIndex,
  air,
  onSearch,
  onLocate,
  onRefresh,
  onAbout,
}: DesktopRailProps) {
  return (
    <div className="home__rail">
      <nav className="rail-nav" aria-label="Opções">
        <GlassCard className="rail-card" padded={false}>
          <div className="rail-card__content">
            <span className="rail-card__title">Opções</span>

            <RailButton
              icon={mdiMagnify}
              label="Buscar cidade"
              subtitle="Qualquer lugar"
              onClick={onSearch}
            />
            <RailButton
              icon={mdiCrosshairsGps}
              label="Minha localização"
              subtitle="Sua região agora"
              onClick={onLocate}
              loading={locating}
            />
            <RailButton
              icon={mdiRefresh}
              label="Atualizar agora"
              subtitle="Dados atuais"
              onClick={onRefresh}
            />
            <RailButton
              icon={mdiInformationOutline}
              label="Sobre o site"
              subtitle="Previsão do Tempo"
              onClick={onAbout}
            />
          </div>
        </GlassCard>
      </nav>

      <RailUvCard value={uvIndex} />
      <RailAirCard air={air} />
    </div>
  );
}
