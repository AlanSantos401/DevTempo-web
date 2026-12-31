import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { AirQualityCard } from '../components/AirQualityCard';
import { DailyForecastCard } from '../components/DailyForecast';
import { DesktopRail } from '../components/DesktopRail';
import { HeaderBar } from '../components/HeaderBar';
import { HeroWeather } from '../components/HeroWeather';
import { HourlyForecast } from '../components/HourlyForecast';
import { CurrentConditionsCard, PeriodSummaryCard } from '../components/InfoCards';
import { LocationPill } from '../components/LocationPill';
import { AboutDialog, MenuSheet } from '../components/MenuSheet';
import { ErrorState, LoadingState } from '../components/MethodStates';
import { ScreenBackground } from '../components/ScreenBackground';
import { SiteFooter } from '../components/SiteFooter';
import { StatsBar } from '../components/StatsBar';
import { TipCard } from '../components/TipCard';
import { UvIndexCard } from '../components/UvIndexCard';
import { useWeather } from '../hooks/useWeather';
import { useMediaQuery } from '../hooks/useMediaQuery';
import {
  buildTip,
  cityLabel,
  describeWeather,
  formatClock,
} from '../utils/weather';

export default function Home() {
  const navigate = useNavigate();
  const {
    city,
    data,
    loading,
    refreshing,
    error,
    refresh,
    locateMe,
  } = useWeather();

  const isDesktop = useMediaQuery('(min-width: 1024px)');

  const [menuVisible, setMenuVisible] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [locating, setLocating] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const hasData = Boolean(data);
  const today = data?.daily[0];
  const label = cityLabel(city);

  useEffect(() => {
    document.title = 'DevTempo Pro · Previsão do Tempo';
  }, []);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 4500);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const openSearch = () => {
    setMenuVisible(false);
    navigate('/search');
  };

  const handleLocate = async () => {
    setLocating(true);
    try {
      await locateMe();
      setMenuVisible(false);
    } catch (locateError) {
      setMenuVisible(false);
      setNotice(
        locateError instanceof Error
          ? locateError.message
          : 'Não foi possível obter sua localização.',
      );
    } finally {
      setLocating(false);
    }
  };

  const handleAbout = () => {
    setMenuVisible(false);
    setAboutOpen(true);
  };

  const condition = data
    ? describeWeather(data.current.weatherCode, data.current.isDay).label
    : '';

  const tip =
    data && today
      ? buildTip({
          uv: data.current.uvIndex,
          temperature: data.current.temperature,
          rainProbability: today.precipitationProbability,
          code: data.current.weatherCode,
        })
      : '';

  return (
    <div className="screen">
      <ScreenBackground
        code={data?.current.weatherCode ?? 2}
        isDay={data?.current.isDay ?? true}
      />

      <div className="screen__content">
        <HeaderBar
          onMenu={() => setMenuVisible(true)}
          onRefresh={refresh}
          refreshing={refreshing}
        />

        <main className="home">
          {loading && !data ? (
            <div className="state-wrap">
              <LoadingState cityLabel={label} />
            </div>
          ) : error && !data ? (
            <div className="state-wrap">
              <ErrorState message={error} onRetry={refresh} />
            </div>
          ) : data && today ? (
            <div className="home__layout fade-in">
              <DesktopRail
                locating={locating}
                uvIndex={data.current.uvIndex}
                air={data.air}
                onSearch={openSearch}
                onLocate={handleLocate}
                onRefresh={refresh}
                onAbout={() => setAboutOpen(true)}
              />

              <div className="home__main">
                <LocationPill label={label} onClick={openSearch} />

                <HeroWeather current={data.current} condition={condition} />

                <StatsBar
                  humidity={data.current.humidity}
                  windSpeed={data.current.windSpeed}
                  sunrise={formatClock(today.sunrise)}
                  sunset={formatClock(today.sunset)}
                />

                <HourlyForecast
                  hours={data.hourly}
                  limit={isDesktop ? 24 : 12}
                />

                <DailyForecastCard
                  days={data.daily}
                  showExtras={isDesktop}
                  onSeeMore={() => navigate('/details')}
                />

                {!isDesktop && (
                  <div className="home__extras">
                    <CurrentConditionsCard current={data.current} />
                    <PeriodSummaryCard daily={data.daily} />
                  </div>
                )}

                <div className="metrics-row">
                  <UvIndexCard value={data.current.uvIndex} />
                  <AirQualityCard air={data.air} />
                </div>

                <TipCard tip={tip} onClick={() => navigate('/details')} />

                {error ? (
                  <p className="stale-note">
                    Sem conexão com o servidor. Exibindo a última atualização.
                  </p>
                ) : null}
              </div>

              {isDesktop && (
                <aside className="home__aside" aria-label="Informações extras">
                  <CurrentConditionsCard current={data.current} />
                  <PeriodSummaryCard daily={data.daily} />
                  {hasData && (
                    <p className="aside-note">
                      Previsão de até {data.daily.length} dias e próximas 24 horas na tela
                      completa.
                    </p>
                  )}
                </aside>
              )}
            </div>
          ) : null}
        </main>
      </div>

      <SiteFooter />

      <MenuSheet
        visible={menuVisible}
        locating={locating}
        onClose={() => setMenuVisible(false)}
        onSearch={openSearch}
        onLocate={handleLocate}
        onRefresh={() => {
          setMenuVisible(false);
          refresh();
        }}
        onAbout={handleAbout}
      />

      <AboutDialog open={aboutOpen} onClose={() => setAboutOpen(false)} />

      {notice && (
        <div className="toast" role="status">
          {notice}
        </div>
      )}
    </div>
  );
}
