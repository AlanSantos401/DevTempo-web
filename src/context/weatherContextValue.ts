import { createContext } from 'react';

import type { City, WeatherSnapshot } from '../types/weather';

export const DEFAULT_CITY: City = {
  id: 'default-jussara',
  name: 'Jussara',
  admin1: 'Bahia',
  country: 'Brasil',
  countryCode: 'BR',
  latitude: -11.0486,
  longitude: -41.9697,
};

export interface WeatherContextValue {
  city: City;
  data: WeatherSnapshot | null;
  loading: boolean;
  refreshing: boolean;
  error: string | null;
  recents: City[];
  selectCity: (city: City) => void;
  refresh: () => void;
  locateMe: () => Promise<void>;
}

export const WeatherContext = createContext<WeatherContextValue | null>(null);
