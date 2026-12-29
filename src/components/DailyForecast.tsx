import {
  mdiCalendarMonthOutline,
  mdiChevronRight,
  mdiWater,
  mdiWeatherWindy,
} from '@mdi/js';

import { colors } from '../theme';
import type { DailyPoint } from '../types/weather';
import {
  describeWeather,
  formatDayMonth,
  formatWeekday,
} from '../utils/weather';
import { GlassCard } from './GlassCard';
import { Icon } from './Icon';
import { WeatherGlyph } from './WeatherGlyph';

export function DailyRows({
  days,
  limit,
  showExtras = false,
}: {
  days: DailyPoint[];
  limit?: number;
  showExtras?: boolean;
}) {
  const visible = days.slice(0, limit ?? days.length);

  return (
    <div className="daily-rows">
      {visible.map((day, index) => (
        <div className={`daily-row${index > 0 ? ' daily-row--border' : ''}`} key={day.date}>
          <div className="daily-row__day">
            <span className="daily-row__name">{index === 0 ? 'Hoje' : formatWeekday(day.date)}</span>
            <span className="daily-row__date">({formatDayMonth(day.date)})</span>
            {showExtras && (
              <span className="daily-row__condition">{describeWeather(day.weatherCode).label}</span>
            )}
          </div>

          <div className="daily-row__icon">
            <WeatherGlyph code={day.weatherCode} size={29} />
          </div>

          <span className="daily-row__temp daily-row__temp--min">{Math.round(day.tempMin)}°C</span>
          <span className="daily-row__pipe">|</span>
          <span className="daily-row__temp daily-row__temp--max">{Math.round(day.tempMax)}°C</span>

          <div className="daily-row__rain">
            <Icon path={mdiWater} size={13} color={colors.blueSoft} />
            <span>{Math.round(day.precipitationProbability)}%</span>
          </div>

          {showExtras && (
            <>
              <div className="daily-row__extra daily-row__wind">
                <Icon path={mdiWeatherWindy} size={14} color={colors.textDim} />
                <span>{Math.round(day.windSpeedMax)} km/h</span>
              </div>
              <div className="daily-row__extra daily-row__uv">UV {Math.round(day.uvIndexMax)}</div>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export function DailyForecastCard({
  days,
  onSeeMore,
  showExtras = false,
}: {
  days: DailyPoint[];
  onSeeMore?: () => void;
  showExtras?: boolean;
}) {
  return (
    <GlassCard className="daily-card" padded={false}>
      <div className="daily-card__inner">
        <div className="daily-card__header">
          <Icon path={mdiCalendarMonthOutline} size={16} color={colors.text} />
          <h2 className="daily-card__title">Previsão para os próximos dias</h2>
          {onSeeMore && (
            <button type="button" className="daily-card__more" onClick={onSeeMore}>
              <span>Ver mais</span>
              <Icon path={mdiChevronRight} size={16} color={colors.green} />
            </button>
          )}
        </div>

        <DailyRows days={days} limit={5} showExtras={showExtras} />
      </div>
    </GlassCard>
  );
}
