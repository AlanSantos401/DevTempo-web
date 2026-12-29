import {
  mdiCalendarRange,
  mdiCompassOutline,
  mdiFire,
  mdiGauge,
  mdiSpeedometer,
  mdiThermometer,
  mdiThermometerHigh,
  mdiThermometerLow,
  mdiUmbrella,
  mdiWaterPercent,
  mdiWeatherCloudy,
  mdiWeatherRainy,
  mdiWeatherWindy,
} from '@mdi/js';

import { colors } from '../theme';
import type { CurrentWeather, DailyPoint } from '../types/weather';
import {
  formatDayMonth,
  formatWeekday,
  windDirectionLabel,
  weekSummary,
} from '../utils/weather';
import { GlassCard } from './GlassCard';
import { Icon } from './Icon';

function MiniInfo({
  icon,
  label,
  value,
  accent = colors.blueSoft,
}: {
  icon: string;
  label: string;
  value: string;
  accent?: string;
}) {
  return (
    <div className="info-cell">
      <span className="info-cell__icon">
        <Icon path={icon} size={16} color={accent} />
      </span>
      <span className="info-cell__text">
        <span className="info-cell__label">{label}</span>
        <span className="info-cell__value">{value}</span>
      </span>
    </div>
  );
}

export function CurrentConditionsCard({ current }: { current: CurrentWeather }) {
  return (
    <GlassCard className="info-card" padded={false}>
      <div className="info-card__content">
        <div className="info-card__header">
          <Icon path={mdiSpeedometer} size={16} color={colors.blueSoft} />
          <h2 className="info-card__title">Condições atuais</h2>
        </div>

        <div className="info-grid">
          <MiniInfo
            icon={mdiGauge}
            label="Pressão"
            value={`${Math.round(current.pressure)} hPa`}
          />
          <MiniInfo
            icon={mdiWeatherCloudy}
            label="Nebulosidade"
            value={`${Math.round(current.cloudCover)}%`}
          />
          <MiniInfo
            icon={mdiCompassOutline}
            label="Direção do vento"
            value={`${windDirectionLabel(current.windDirection)} · ${Math.round(current.windDirection)}°`}
          />
          <MiniInfo
            icon={mdiWeatherWindy}
            label="Vento"
            value={`${Math.round(current.windSpeed)} km/h`}
          />
          <MiniInfo
            icon={mdiWaterPercent}
            label="Umidade"
            value={`${Math.round(current.humidity)}%`}
            accent={colors.rain}
          />
          <MiniInfo
            icon={mdiWeatherRainy}
            label="Chuva agora"
            value={`${current.precipitation.toFixed(1)} mm`}
            accent={colors.rain}
          />
        </div>
      </div>
    </GlassCard>
  );
}

export function PeriodSummaryCard({ daily }: { daily: DailyPoint[] }) {
  const summary = weekSummary(daily);
  if (daily.length === 0) return null;

  const rainiest = summary.rainiest;
  const warmest = summary.warmest;

  return (
    <GlassCard className="info-card" padded={false}>
      <div className="info-card__content">
        <div className="info-card__header">
          <Icon path={mdiCalendarRange} size={16} color={colors.green} />
          <h2 className="info-card__title">Resumo dos próximos {daily.length} dias</h2>
        </div>

        <div className="summary-grid">
          <div className="summary-stat">
            <Icon path={mdiThermometerLow} size={16} color={colors.blueSoft} />
            <span className="summary-stat__value">{Math.round(summary.min)}°C</span>
            <span className="summary-stat__label">Menor mínima</span>
          </div>
          <div className="summary-stat">
            <Icon path={mdiThermometerHigh} size={16} color={colors.orange} />
            <span className="summary-stat__value">{Math.round(summary.max)}°C</span>
            <span className="summary-stat__label">Maior máxima</span>
          </div>
          <div className="summary-stat">
            <Icon path={mdiThermometer} size={16} color={colors.yellow} />
            <span className="summary-stat__value">{Math.round(summary.averageMax)}°C</span>
            <span className="summary-stat__label">Média das máximas</span>
          </div>
          <div className="summary-stat">
            <Icon path={mdiUmbrella} size={16} color={colors.rain} />
            <span className="summary-stat__value">{summary.totalRainDays}</span>
            <span className="summary-stat__label">
              {summary.totalRainDays === 1 ? 'Dia com chuva ≥50%' : 'Dias com chuva ≥50%'}
            </span>
          </div>
        </div>

        <div className="summary-highlights">
          {warmest && (
            <div className="summary-highlight">
              <span className="summary-highlight__icon">
                <Icon path={mdiFire} size={16} color={colors.orange} />
              </span>
              <span className="summary-highlight__text">
                <span className="summary-highlight__label">Dia mais quente</span>
                <span className="summary-highlight__value">
                  {formatWeekday(warmest.date)} · {formatDayMonth(warmest.date)} — {Math.round(warmest.tempMax)}°C
                </span>
              </span>
            </div>
          )}
          {rainiest && (
            <div className="summary-highlight">
              <span className="summary-highlight__icon">
                <Icon path={mdiUmbrella} size={16} color={colors.rain} />
              </span>
              <span className="summary-highlight__text">
                <span className="summary-highlight__label">Dia mais chuvoso</span>
                <span className="summary-highlight__value">
                  {formatWeekday(rainiest.date)} · {formatDayMonth(rainiest.date)} —{' '}
                  {Math.round(rainiest.precipitationProbability)}% de chuva
                </span>
              </span>
            </div>
          )}
        </div>
      </div>
    </GlassCard>
  );
}
