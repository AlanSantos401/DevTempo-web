import {
  mdiCompassOutline,
  mdiGauge,
  mdiLightbulbOnOutline,
  mdiWeatherCloudy,
  mdiWeatherSunsetDown,
  mdiWeatherSunsetUp,
  mdiWeatherWindy,
} from '@mdi/js';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import { AirQualityCard } from '../components/AirQualityCard';
import { DailyRows } from '../components/DailyForecast';
import { GlassCard } from '../components/GlassCard';
import { HourlyForecast } from '../components/HourlyForecast';
import { Icon } from '../components/Icon';
import { CurrentConditionsCard, PeriodSummaryCard } from '../components/InfoCards';
import { ErrorState, LoadingState } from '../components/MethodStates';
import { PageHeader } from '../components/PageHeader';
import { PageScrollbar } from '../components/PageScrollbar';
import { ScreenBackground } from '../components/ScreenBackground';
import { SectionTitle } from '../components/SectionTitle';
import { SiteFooter } from '../components/SiteFooter';
import { UvGauge } from '../components/UvGauge';
import { WeatherGlyph } from '../components/WeatherGlyph';
import { useWeather } from '../hooks/useWeather';
import { colors } from '../theme';
import {
  aqiInfo,
  buildTip,
  cityLabel,
  describeWeather,
  formatClock,
  formatLongDate,
  uvInfo,
  windDirectionLabel,
} from '../utils/weather';

function InfoCell({
  icon,
  label,
  value,
  accent,
}: {
  icon: string;
  label: string;
  value: string;
  accent?: string;
}) {
  return (
    <div className="details-info-cell">
      <span className="details-info-cell__icon">
        <Icon path={icon} size={16} color={accent ?? colors.blueSoft} />
      </span>
      <span className="details-info-cell__text">
        <span className="details-info-cell__label">{label}</span>
        <span className="details-info-cell__value">{value}</span>
      </span>
    </div>
  );
}

export default function Details() {
  const navigate = useNavigate();
  const { city, data, error, refresh } = useWeather();

  useEffect(() => {
    document.title = 'Previsão completa · DevTempo Pro';
  }, []);

  const today = data?.daily[0];
  const uvValue = data?.current.uvIndex ?? 0;
  const uv = uvInfo(uvValue);
  const airInfo = aqiInfo(data?.air?.europeanAqi ?? null);

  const uvAdvice =
    uvValue >= 8
      ? 'Evite o sol entre 10h e 16h, use protetor solar FPS 30+ e mantenha-se hidratado.'
      : uvValue >= 6
        ? 'Use protetor solar e procure sombra nos horários de maior incidência.'
        : uvValue >= 3
          ? 'Protetor solar é recomendado para exposições prolongadas.'
          : 'Risco baixo — aproveite o dia com segurança.';

  return (
    <div className="screen">
      <ScreenBackground
        code={data?.current.weatherCode ?? 2}
        isDay={data?.current.isDay ?? true}
      />

      <div className="screen__content">
        <div className="page-header-wrap">
          <PageHeader
            title="Previsão completa"
            subtitle={today ? formatLongDate(today.date) : cityLabel(city)}
            onBack={() => navigate(-1)}
          />
        </div>

        <main className="details">
          {!data ? (
            <div className="state-wrap">
              {error ? (
                <ErrorState message={error} onRetry={refresh} />
              ) : (
                <LoadingState cityLabel={cityLabel(city)} />
              )}
            </div>
          ) : today ? (
            <div className="fade-in">
              <div className="details__layout">
                <div className="details__main">
                  <GlassCard className="current-card" padded={false}>
                    <div className="current-card__content">
                      <div className="current-card__top">
                        <WeatherGlyph
                          code={data.current.weatherCode}
                          isDay={data.current.isDay}
                          size={54}
                        />
                        <div className="current-card__info">
                          <span className="current-card__temp">
                            {Math.round(data.current.temperature)}°C
                          </span>
                          <span className="current-card__condition">
                            {describeWeather(data.current.weatherCode, data.current.isDay).label}
                          </span>
                          <span className="current-card__feels">
                            Sensação de {Math.round(data.current.apparentTemperature)}°C ·
                            Umidade {Math.round(data.current.humidity)}%
                          </span>
                        </div>
                      </div>

                      <div className="current-card__divider" />

                      <div className="current-card__grid">
                        <div className="current-card__grid-item">
                          <span className="current-card__grid-label">Mínima</span>
                          <span
                            className="current-card__grid-value"
                            style={{ color: colors.blueSoft }}
                          >
                            {Math.round(today.tempMin)}°C
                          </span>
                        </div>
                        <div className="current-card__grid-item">
                          <span className="current-card__grid-label">Máxima</span>
                          <span
                            className="current-card__grid-value"
                            style={{ color: colors.orange }}
                          >
                            {Math.round(today.tempMax)}°C
                          </span>
                        </div>
                        <div className="current-card__grid-item">
                          <span className="current-card__grid-label">Chuva</span>
                          <span className="current-card__grid-value">
                            {Math.round(today.precipitationProbability)}%
                          </span>
                        </div>
                      </div>
                    </div>
                  </GlassCard>

                  <SectionTitle>Próximas 24 horas</SectionTitle>
                  <HourlyForecast hours={data.hourly} limit={24} />

                  <SectionTitle>{`Próximos ${data.daily.length} dias`}</SectionTitle>
                  <GlassCard className="daily-card" padded={false}>
                    <div className="daily-card__inner">
                      <DailyRows days={data.daily} showExtras />
                    </div>
                  </GlassCard>

                  <SectionTitle>Sol e vento</SectionTitle>
                  <GlassCard className="details-grid-card" padded={false}>
                    <div className="details-grid-card__content">
                      <div className="details-grid-row">
                        <InfoCell
                          icon={mdiWeatherSunsetUp}
                          label="Nascer do sol"
                          value={formatClock(today.sunrise)}
                          accent={colors.yellow}
                        />
                        <InfoCell
                          icon={mdiWeatherSunsetDown}
                          label="Pôr do sol"
                          value={formatClock(today.sunset)}
                          accent={colors.orange}
                        />
                      </div>
                      <div className="details-grid-row">
                        <InfoCell
                          icon={mdiWeatherWindy}
                          label="Vento agora"
                          value={`${Math.round(data.current.windSpeed)} km/h`}
                        />
                        <InfoCell
                          icon={mdiCompassOutline}
                          label="Direção"
                          value={windDirectionLabel(data.current.windDirection)}
                        />
                      </div>
                      <div className="details-grid-row">
                        <InfoCell
                          icon={mdiGauge}
                          label="Pressão"
                          value={`${Math.round(data.current.pressure)} hPa`}
                        />
                        <InfoCell
                          icon={mdiWeatherCloudy}
                          label="Nebulosidade"
                          value={`${Math.round(data.current.cloudCover)}%`}
                        />
                      </div>
                    </div>
                  </GlassCard>

                  <SectionTitle>Qualidade do ar</SectionTitle>
                  <div className="air-row">
                    <AirQualityCard air={data.air} />
                    <GlassCard className="air-details" padded={false}>
                      <div className="air-details__content">
                        <div className="air-details__line">
                          <span className="air-details__label">AQI europeu</span>
                          <span className="air-details__value">
                            {data.air?.europeanAqi !== null && data.air?.europeanAqi !== undefined
                              ? Math.round(data.air.europeanAqi)
                              : '—'}
                          </span>
                        </div>
                        <div className="air-details__line">
                          <span className="air-details__label">AQI EUA</span>
                          <span className="air-details__value">
                            {data.air?.usAqi !== null && data.air?.usAqi !== undefined
                              ? Math.round(data.air.usAqi)
                              : '—'}
                          </span>
                        </div>
                        <div className="air-details__line">
                          <span className="air-details__label">PM2.5</span>
                          <span className="air-details__value">
                            {data.air?.pm25 !== null && data.air?.pm25 !== undefined
                              ? `${Math.round(data.air.pm25)} µg/m³`
                              : '—'}
                          </span>
                        </div>
                        <div className="air-details__line">
                          <span className="air-details__label">PM10</span>
                          <span className="air-details__value">
                            {data.air?.pm10 !== null && data.air?.pm10 !== undefined
                              ? `${Math.round(data.air.pm10)} µg/m³`
                              : '—'}
                          </span>
                        </div>
                        <span className="air-details__caption" style={{ color: airInfo.color }}>
                          {airInfo.label}
                        </span>
                      </div>
                    </GlassCard>
                  </div>

                  <SectionTitle>Índice UV</SectionTitle>
                  <GlassCard className="details-uv-card" padded={false}>
                    <div className="details-uv-card__content">
                      <UvGauge value={uvValue} height={104} />
                      <div className="details-uv-card__row">
                        <span className="details-uv-card__value">{Math.round(uvValue)}</span>
                        <div className="details-uv-card__info">
                          <span
                            className="details-uv-card__level"
                            style={{ color: uv.color }}
                          >
                            {uv.label}
                          </span>
                          <p className="details-uv-card__advice">{uvAdvice}</p>
                        </div>
                      </div>
                    </div>
                  </GlassCard>

                  <SectionTitle>Dica do dia</SectionTitle>
                  <GlassCard className="details-tip-card" padded={false}>
                    <div className="details-tip-card__content">
                      <Icon path={mdiLightbulbOnOutline} size={22} color={colors.green} />
                      <p className="details-tip-card__text">
                        {buildTip({
                          uv: uvValue,
                          temperature: data.current.temperature,
                          rainProbability: today.precipitationProbability,
                          code: data.current.weatherCode,
                        })}
                      </p>
                    </div>
                  </GlassCard>
                </div>

                <aside className="details__aside" aria-label="Informações extras">
                  <PeriodSummaryCard daily={data.daily} />
                  <CurrentConditionsCard current={data.current} />
                </aside>
              </div>
            </div>
          ) : null}
        </main>

        <PageScrollbar />
      </div>

      <SiteFooter />
    </div>
  );
}
