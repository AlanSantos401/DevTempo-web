import { colors } from '../theme';
import type { City, DailyPoint } from '../types/weather';

const WEEKDAYS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'] as const;

const STATE_BY_NAME: Record<string, string> = {
  acre: 'AC',
  alagoas: 'AL',
  amapá: 'AP',
  amazonas: 'AM',
  bahia: 'BA',
  ceará: 'CE',
  'distrito federal': 'DF',
  'espírito santo': 'ES',
  goiás: 'GO',
  maranhão: 'MA',
  'mato grosso': 'MT',
  'mato grosso do sul': 'MS',
  'minas gerais': 'MG',
  pará: 'PA',
  paraíba: 'PB',
  paraná: 'PR',
  pernambuco: 'PE',
  piauí: 'PI',
  'rio de janeiro': 'RJ',
  'rio grande do norte': 'RN',
  'rio grande do sul': 'RS',
  rondônia: 'RO',
  roraima: 'RR',
  'santa catarina': 'SC',
  'são paulo': 'SP',
  sergipe: 'SE',
  tocantins: 'TO',
};

const RAIN_CODES = new Set([
  51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82, 95, 96, 99,
]);

const THUNDER_CODES = new Set([95, 96, 99]);
const SNOW_CODES = new Set([71, 73, 75, 77, 85, 86]);
const FOG_CODES = new Set([45, 48]);

export function isRainCode(code: number): boolean {
  return RAIN_CODES.has(code);
}

export function isThunderCode(code: number): boolean {
  return THUNDER_CODES.has(code);
}

export function isSnowCode(code: number): boolean {
  return SNOW_CODES.has(code);
}

export function isFogCode(code: number): boolean {
  return FOG_CODES.has(code);
}

export function describeWeather(code: number, isDay = true): { label: string } {
  switch (code) {
    case 0:
      return { label: 'Céu limpo' };
    case 1:
      return { label: 'Predominantemente limpo' };
    case 2:
      return { label: 'Parcialmente nublado' };
    case 3:
      return { label: 'Nublado' };
    case 45:
    case 48:
      return { label: 'Nevoeiro' };
    case 51:
      return { label: 'Garoa leve' };
    case 53:
      return { label: 'Garoa moderada' };
    case 55:
      return { label: 'Garoa intensa' };
    case 56:
    case 57:
      return { label: 'Garoa congelante' };
    case 61:
      return { label: 'Chuva leve' };
    case 63:
      return { label: 'Chuva moderada' };
    case 65:
      return { label: 'Chuva forte' };
    case 66:
    case 67:
      return { label: 'Chuva congelante' };
    case 71:
      return { label: 'Neve leve' };
    case 73:
      return { label: 'Neve moderada' };
    case 75:
      return { label: 'Neve forte' };
    case 77:
      return { label: 'Grãos de neve' };
    case 80:
      return { label: 'Pancadas de chuva' };
    case 81:
      return { label: 'Pancadas moderadas' };
    case 82:
      return { label: 'Pancadas fortes' };
    case 85:
    case 86:
      return { label: 'Pancadas de neve' };
    case 95:
      return { label: 'Trovoada' };
    case 96:
    case 99:
      return { label: 'Trovoada com granizo' };
    default:
      return { label: isDay ? 'Tempo variável' : 'Noite estável' };
  }
}

export function gradientFor(code: number, isDay: boolean): [string, string, string, string] {
  if (!isDay) {
    return ['#0B2547', '#081B34', '#051224', '#030A15'];
  }

  if (isThunderCode(code)) {
    return ['#17324F', '#122740', '#0B1B2F', '#050E1B'];
  }

  if (isRainCode(code)) {
    return ['#123C61', '#0E2E4E', '#0A2138', '#050F1D'];
  }

  if (FOG_CODES.has(code) || code === 3) {
    return ['#17466F', '#113757', '#0C253D', '#061120'];
  }

  if (code === 0 || code === 1) {
    return ['#0F4F97', '#0C3C77', '#092A52', '#061426'];
  }

  return ['#0C3F79', '#0A2A55', '#07182E', '#040D1A'];
}

export function uvInfo(uv: number): { label: string; color: string } {
  if (uv < 3) return { label: 'Baixo', color: colors.green };
  if (uv < 6) return { label: 'Moderado', color: colors.yellow };
  if (uv < 8) return { label: 'Alto', color: colors.orange };
  if (uv < 11) return { label: 'Muito Alto', color: colors.red };
  return { label: 'Extremo', color: colors.purple };
}

export function aqiInfo(aqi: number | null): { label: string; color: string; caption: string } {
  if (aqi === null || Number.isNaN(aqi)) {
    return { label: 'Sem dados', color: colors.textDim, caption: 'Monitoramento indisponível' };
  }
  if (aqi <= 20) return { label: 'Boa', color: colors.green, caption: 'Ar limpo' };
  if (aqi <= 40) return { label: 'Razoável', color: '#C7DC5A', caption: 'Aceitável' };
  if (aqi <= 60) return { label: 'Moderada', color: colors.orange, caption: 'Sensíveis: atenção' };
  if (aqi <= 80) return { label: 'Ruim', color: colors.red, caption: 'Reduza esforço' };
  if (aqi <= 100) return { label: 'Muito ruim', color: colors.purple, caption: 'Evite exposição' };
  return { label: 'Péssima', color: '#B0475A', caption: 'Fique em ambiente fechado' };
}

export function windDirectionLabel(degrees: number): string {
  const directions = ['N', 'NE', 'L', 'SE', 'S', 'SO', 'O', 'NO'];
  const index = Math.round((degrees % 360) / 45) % 8;
  return directions[index];
}

export function formatClock(iso: string): string {
  const time = iso.slice(11, 16);
  return time || '--:--';
}

export function formatHourLabel(iso: string): string {
  const hour = iso.slice(11, 13);
  return `${hour}h`;
}

export function formatWeekday(dateISO: string): string {
  const date = new Date(`${dateISO}T12:00:00`);
  return WEEKDAYS[date.getDay()] ?? '';
}

export function formatDayMonth(dateISO: string): string {
  const day = dateISO.slice(8, 10);
  const month = dateISO.slice(5, 7);
  return `${day}/${month}`;
}

export function formatLongDate(dateISO: string): string {
  const date = new Date(`${dateISO}T12:00:00`);
  const formatted = date.toLocaleDateString('pt-BR', {
    weekday: 'long',
    day: '2-digit',
    month: 'long',
  });
  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

export function stateAbbreviation(admin1?: string): string | undefined {
  if (!admin1) return undefined;
  const normalized = admin1.trim().toLowerCase();
  if (STATE_BY_NAME[normalized]) return STATE_BY_NAME[normalized];
  if (/^[A-Z]{2}$/.test(admin1.trim())) return admin1.trim();
  return undefined;
}

export function cityLabel(city: City): string {
  if (city.id === 'device') return 'Minha localização';
  const state = stateAbbreviation(city.admin1);
  if (state) return `${city.name} - ${state}`;
  if (city.countryCode && city.countryCode !== 'BR') {
    return `${city.name}, ${city.country ?? city.countryCode}`;
  }
  return city.name;
}

export function buildTip(params: {
  uv: number;
  temperature: number;
  rainProbability: number;
  code: number;
}): string {
  const { uv, temperature, rainProbability, code } = params;

  if (rainProbability >= 60 || isThunderCode(code)) {
    return 'Leve guarda-chuva e evite áreas abertas durante as pancadas de chuva.';
  }
  if (uv >= 8) {
    return 'Mantenha-se hidratado e evite exposição prolongada ao sol!';
  }
  if (uv >= 6) {
    return 'Use protetor solar e procure sombra nos horários mais quentes.';
  }
  if (temperature >= 30) {
    return 'Beba água ao longo do dia e prefira roupas leves.';
  }
  if (temperature <= 15) {
    return 'Vista-se em camadas e mantenha-se aquecido, principalmente à noite.';
  }
  if (rainProbability >= 30) {
    return 'Há chance de chuva mais tarde. Um guarda-chuva pode ser útil.';
  }
  return 'Aproveite o dia! O clima está agradável para atividades ao ar livre.';
}

interface PeriodSummary {
  min: number;
  max: number;
  rainiest: DailyPoint | null;
  warmest: DailyPoint | null;
  averageMax: number;
  totalRainDays: number;
}

export function weekSummary(daily: DailyPoint[]): PeriodSummary {
  if (daily.length === 0) {
    return { min: 0, max: 0, rainiest: null, warmest: null, averageMax: 0, totalRainDays: 0 };
  }

  let min = daily[0].tempMin;
  let max = daily[0].tempMax;
  let rainiest = daily[0];
  let warmest = daily[0];
  let maxSum = 0;
  let totalRainDays = 0;

  for (const day of daily) {
    min = Math.min(min, day.tempMin);
    max = Math.max(max, day.tempMax);
    maxSum += day.tempMax;
    if (day.precipitationProbability >= 50) totalRainDays += 1;
    if (day.precipitationProbability > rainiest.precipitationProbability) rainiest = day;
    if (day.tempMax > warmest.tempMax) warmest = day;
  }

  return {
    min,
    max,
    rainiest,
    warmest,
    averageMax: maxSum / daily.length,
    totalRainDays,
  };
}
