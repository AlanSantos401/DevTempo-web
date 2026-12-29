import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';

import { getWeatherSnapshot } from '../services/openMeteo';
import type { City, WeatherSnapshot } from '../types/weather';
import {
  DEFAULT_CITY,
  WeatherContext,
  type WeatherContextValue,
} from './weatherContextValue';

const CITY_KEY = 'devtempo:selected-city';
const RECENTS_KEY = 'devtempo:recent-cities';

function readStoredCity(): City {
  try {
    const raw = localStorage.getItem(CITY_KEY);
    if (!raw) return DEFAULT_CITY;
    const parsed = JSON.parse(raw) as City;
    if (typeof parsed?.latitude === 'number' && typeof parsed?.longitude === 'number') {
      return parsed;
    }
  } catch {
    // Storage is a nice-to-have; ignore read failures.
  }
  return DEFAULT_CITY;
}

function readStoredRecents(): City[] {
  try {
    const raw = localStorage.getItem(RECENTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as City[];
    if (Array.isArray(parsed)) return parsed.slice(0, 6);
  } catch {
    // Ignore storage failures.
  }
  return [];
}

function writeStorage(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota/private mode failures.
  }
}

export function WeatherProvider({ children }: { children: ReactNode }) {
  const [city, setCity] = useState<City>(readStoredCity);
  const [data, setData] = useState<WeatherSnapshot | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [recents, setRecents] = useState<City[]>(readStoredRecents);

  const requestId = useRef(0);

  const selectCity = useCallback((next: City) => {
    setCity(next);
    setRecents((previous) => {
      const withoutDuplicates = previous.filter(
        (item) => !(item.id === next.id && item.name === next.name),
      );
      const updated = [next, ...withoutDuplicates].slice(0, 6);
      writeStorage(RECENTS_KEY, updated);
      return updated;
    });
    writeStorage(CITY_KEY, next);
  }, []);

  const load = useCallback(
    async (mode: 'initial' | 'refresh') => {
      const currentRequest = requestId.current + 1;
      requestId.current = currentRequest;

      if (mode === 'initial') {
        setLoading(true);
        setData(null);
      } else {
        setRefreshing(true);
      }
      setError(null);

      try {
        const snapshot = await getWeatherSnapshot(city.latitude, city.longitude);
        if (requestId.current === currentRequest) {
          setData(snapshot);
        }
      } catch (loadError) {
        if (requestId.current === currentRequest) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : 'Não foi possível carregar a previsão agora.',
          );
        }
      } finally {
        if (requestId.current === currentRequest) {
          setLoading(false);
          setRefreshing(false);
        }
      }
    },
    [city.latitude, city.longitude],
  );

  useEffect(() => {
    void load('initial');
  }, [load]);

  const refresh = useCallback(() => {
    void load('refresh');
  }, [load]);

  const locateMe = useCallback(async () => {
    if (!('geolocation' in navigator)) {
      throw new Error('Geolocalização não suportada neste navegador.');
    }

    const position = await new Promise<GeolocationPosition>((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(
        resolve,
        (geoError) => {
          if (geoError.code === geoError.PERMISSION_DENIED) {
            reject(new Error('Permissão de localização negada. Escolha uma cidade manualmente.'));
            return;
          }
          if (geoError.code === geoError.TIMEOUT) {
            reject(new Error('Tempo esgotado ao obter sua localização. Tente novamente.'));
            return;
          }
          reject(new Error('Não foi possível obter sua localização.'));
        },
        { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 },
      );
    });

    selectCity({
      id: 'device',
      name: 'Minha localização',
      latitude: position.coords.latitude,
      longitude: position.coords.longitude,
    });
  }, [selectCity]);

  const value = useMemo<WeatherContextValue>(
    () => ({
      city,
      data,
      loading,
      refreshing,
      error,
      recents,
      selectCity,
      refresh,
      locateMe,
    }),
    [city, data, loading, refreshing, error, recents, selectCity, refresh, locateMe],
  );

  return <WeatherContext.Provider value={value}>{children}</WeatherContext.Provider>;
}
