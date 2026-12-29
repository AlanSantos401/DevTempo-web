import { mdiThermometer } from '@mdi/js';

import { useMediaQuery } from '../hooks/useMediaQuery';
import { colors } from '../theme';
import type { CurrentWeather } from '../types/weather';
import { Icon } from './Icon';
import { SunCloudArt } from './SunCloudArt';

interface HeroWeatherProps {
  current: CurrentWeather;
  condition: string;
}

export function HeroWeather({ current, condition }: HeroWeatherProps) {
  const isCompact = useMediaQuery('(max-width: 420px)');
  const isTiny = useMediaQuery('(max-width: 360px)');
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const artSize = isDesktop ? 146 : isTiny ? 132 : isCompact ? 142 : 180;

  return (
    <section className="hero">
      <div className="hero__text">
        <div className="hero__temp-row">
          <span className="hero__temperature">{Math.round(current.temperature)}</span>
          <span className="hero__unit">°C</span>
        </div>
        <h1 className="hero__condition">{condition}</h1>
        <div className="hero__feels">
          <Icon path={mdiThermometer} size={16} color={colors.textMuted} />
          <span>Sensação térmica: {Math.round(current.apparentTemperature)}°C</span>
        </div>
      </div>

      <div className="hero__art" aria-hidden="true">
        <SunCloudArt size={artSize} isDay={current.isDay} code={current.weatherCode} />
      </div>
    </section>
  );
}
