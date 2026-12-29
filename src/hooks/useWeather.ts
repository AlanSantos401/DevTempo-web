import { useContext } from 'react';

import {
  WeatherContext,
  type WeatherContextValue,
} from '../context/weatherContextValue';

export function useWeather(): WeatherContextValue {
  const context = useContext(WeatherContext);

  if (!context) {
    throw new Error('useWeather precisa estar dentro de WeatherProvider.');
  }

  return context;
}
