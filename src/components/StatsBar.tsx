import {
  mdiWater,
  mdiWeatherSunsetDown,
  mdiWeatherSunsetUp,
  mdiWeatherWindy,
} from '@mdi/js';

import { colors } from '../theme';
import { GlassCard } from './GlassCard';
import { Icon } from './Icon';

interface StatsBarProps {
  humidity: number;
  windSpeed: number;
  sunrise: string;
  sunset: string;
}

export function StatsBar({ humidity, windSpeed, sunrise, sunset }: StatsBarProps) {
  const stats = [
    {
      icon: mdiWater,
      label: 'Umidade',
      value: `${Math.round(humidity)}%`,
      color: colors.rain,
    },
    {
      icon: mdiWeatherWindy,
      label: 'Vento',
      value: `${Math.round(windSpeed)} km/h`,
      color: colors.blueSoft,
    },
    {
      icon: mdiWeatherSunsetUp,
      label: 'Nascer do Sol',
      value: sunrise,
      color: colors.yellow,
    },
    {
      icon: mdiWeatherSunsetDown,
      label: 'Pôr do Sol',
      value: sunset,
      color: colors.orange,
    },
  ];

  return (
    <GlassCard className="stats-bar" padded={false}>
      <div className="stats-bar__content">
        {stats.map((stat, index) => (
          <div className="stats-bar__wrapper" key={stat.label}>
            {index > 0 && <span className="stats-bar__divider" />}
            <div className="stats-bar__stat">
              <Icon path={stat.icon} size={17} color={stat.color} />
              <div className="stats-bar__text">
                <span className="stats-bar__label">{stat.label}</span>
                <span className="stats-bar__value">{stat.value}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}
