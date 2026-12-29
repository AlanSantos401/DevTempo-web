import type {
  AirQuality,
  City,
  CurrentWeather,
  DailyPoint,
  HourlyPoint,
  WeatherSnapshot,
} from '../types/weather';

const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';
const AIR_QUALITY_URL = 'https://air-quality-api.open-meteo.com/v1/air-quality';
const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';

const CURRENT_FIELDS = [
  'temperature_2m',
  'relative_humidity_2m',
  'apparent_temperature',
  'is_day',
  'precipitation',
  'weather_code',
  'cloud_cover',
  'surface_pressure',
  'wind_speed_10m',
  'wind_direction_10m',
].join(',');

const HOURLY_FIELDS = [
  'temperature_2m',
  'apparent_temperature',
  'weather_code',
  'precipitation_probability',
  'is_day',
  'uv_index',
].join(',');

// Open-Meteo entrega até 16 dias; usamos 15 como limite do app.
const FORECAST_DAYS = 15;

const DAILY_FIELDS = [
  'weather_code',
  'temperature_2m_max',
  'temperature_2m_min',
  'sunrise',
  'sunset',
  'uv_index_max',
  'precipitation_probability_max',
  'wind_speed_10m_max',
].join(',');

interface ForecastResponse {
  timezone: string;
  current: {
    time: string;
    temperature_2m: number;
    relative_humidity_2m: number;
    apparent_temperature: number;
    is_day: number;
    precipitation: number;
    weather_code: number;
    cloud_cover: number;
    surface_pressure: number;
    wind_speed_10m: number;
    wind_direction_10m: number;
  };
  hourly: {
    time: string[];
    temperature_2m: number[];
    apparent_temperature: number[];
    weather_code: number[];
    precipitation_probability: Array<number | null>;
    is_day: number[];
    uv_index: Array<number | null>;
  };
  daily: {
    time: string[];
    weather_code: number[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    sunrise: string[];
    sunset: string[];
    uv_index_max: Array<number | null>;
    precipitation_probability_max: Array<number | null>;
    wind_speed_10m_max: number[];
  };
}

interface AirQualityResponse {
  current?: {
    european_aqi?: number | null;
    us_aqi?: number | null;
    pm10?: number | null;
    pm2_5?: number | null;
  };
}

interface GeocodingResponse {
  results?: Array<{
    id: number;
    name: string;
    latitude: number;
    longitude: number;
    country?: string;
    country_code?: string;
    admin1?: string;
    admin2?: string;
    timezone?: string;
  }>;
}

function buildQuery(params: Record<string, string | number>): string {
  return Object.entries(params)
    .map(([key, value]) => `${key}=${encodeURIComponent(String(value))}`)
    .join('&');
}

async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error('Não foi possível carregar os dados. Tente novamente.');
  }

  return (await response.json()) as T;
}

function numberOr(value: number | null | undefined, fallback = 0): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback;
}

function findHourIndex(times: string[], currentTime: string): number {
  const key = currentTime.slice(0, 13);
  const index = times.findIndex((time) => time.slice(0, 13) === key);
  if (index >= 0) return index;

  const next = times.findIndex((time) => time >= currentTime);
  return next >= 0 ? next : 0;
}

async function fetchForecast(latitude: number, longitude: number): Promise<WeatherSnapshot> {
  const query = buildQuery({
    latitude: latitude.toFixed(4),
    longitude: longitude.toFixed(4),
    current: CURRENT_FIELDS,
    hourly: HOURLY_FIELDS,
    daily: DAILY_FIELDS,
    timezone: 'auto',
    forecast_days: FORECAST_DAYS,
    wind_speed_unit: 'kmh',
  });

  const [forecast, air] = await Promise.all([
    fetchJson<ForecastResponse>(`${FORECAST_URL}?${query}`),
    fetchAirQuality(latitude, longitude).catch(() => null),
  ]);

  const current = forecast.current;
  const hourIndex = findHourIndex(forecast.hourly.time, current.time);

  const currentWeather: CurrentWeather = {
    time: current.time,
    temperature: numberOr(current.temperature_2m),
    apparentTemperature: numberOr(current.apparent_temperature, current.temperature_2m),
    humidity: numberOr(current.relative_humidity_2m),
    windSpeed: numberOr(current.wind_speed_10m),
    windDirection: numberOr(current.wind_direction_10m),
    weatherCode: numberOr(current.weather_code),
    isDay: current.is_day === 1,
    precipitation: numberOr(current.precipitation),
    pressure: numberOr(current.surface_pressure),
    cloudCover: numberOr(current.cloud_cover),
    uvIndex: numberOr(forecast.hourly.uv_index[hourIndex], 0),
  };

  const hourly: HourlyPoint[] = forecast.hourly.time
    .slice(hourIndex, hourIndex + 24)
    .map((time, offset) => {
      const index = hourIndex + offset;
      return {
        time,
        temperature: numberOr(forecast.hourly.temperature_2m[index]),
        apparentTemperature: numberOr(
          forecast.hourly.apparent_temperature[index],
          forecast.hourly.temperature_2m[index],
        ),
        weatherCode: numberOr(forecast.hourly.weather_code[index]),
        precipitationProbability: numberOr(forecast.hourly.precipitation_probability[index]),
        isDay: forecast.hourly.is_day[index] === 1,
      };
    });

  const daily: DailyPoint[] = forecast.daily.time.map((date, index) => ({
    date,
    weatherCode: numberOr(forecast.daily.weather_code[index]),
    tempMax: numberOr(forecast.daily.temperature_2m_max[index]),
    tempMin: numberOr(forecast.daily.temperature_2m_min[index]),
    sunrise: forecast.daily.sunrise[index] ?? date,
    sunset: forecast.daily.sunset[index] ?? date,
    uvIndexMax: numberOr(forecast.daily.uv_index_max[index]),
    precipitationProbability: numberOr(forecast.daily.precipitation_probability_max[index]),
    windSpeedMax: numberOr(forecast.daily.wind_speed_10m_max[index]),
  }));

  return {
    latitude,
    longitude,
    timezone: forecast.timezone,
    current: currentWeather,
    hourly,
    daily,
    air,
    fetchedAt: new Date().toISOString(),
  };
}

async function fetchAirQuality(
  latitude: number,
  longitude: number,
): Promise<AirQuality | null> {
  const query = buildQuery({
    latitude: latitude.toFixed(4),
    longitude: longitude.toFixed(4),
    current: 'european_aqi,us_aqi,pm10,pm2_5',
    timezone: 'auto',
  });

  const response = await fetchJson<AirQualityResponse>(`${AIR_QUALITY_URL}?${query}`);
  const current = response.current;

  if (!current) return null;

  return {
    europeanAqi: current.european_aqi ?? null,
    usAqi: current.us_aqi ?? null,
    pm25: current.pm2_5 ?? null,
    pm10: current.pm10 ?? null,
  };
}

export async function getWeatherSnapshot(
  latitude: number,
  longitude: number,
): Promise<WeatherSnapshot> {
  try {
    return await fetchForecast(latitude, longitude);
  } catch (error) {
    if (error instanceof Error && error.message.includes('dados')) {
      throw error;
    }
    throw new Error('Sem conexão com o servidor de clima. Verifique sua internet.');
  }
}

export async function searchCities(term: string): Promise<City[]> {
  const query = term.trim();

  if (query.length < 2) return [];

  const url = `${GEOCODING_URL}?${buildQuery({
    name: query,
    count: 10,
    language: 'pt',
    format: 'json',
  })}`;

  try {
    const data = await fetchJson<GeocodingResponse>(url);
    const cities = (data.results ?? []).map<City>((result) => ({
      id: result.id,
      name: result.name,
      admin1: result.admin1,
      country: result.country,
      countryCode: result.country_code,
      latitude: result.latitude,
      longitude: result.longitude,
    }));

    return cities.filter(
      (city, index) =>
        cities.findIndex(
          (other) =>
            other.name === city.name &&
            other.admin1 === city.admin1 &&
            other.countryCode === city.countryCode,
        ) === index,
    );
  } catch {
    throw new Error('Não foi possível buscar cidades. Verifique sua internet.');
  }
}
