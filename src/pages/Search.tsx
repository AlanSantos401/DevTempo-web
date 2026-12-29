import {
  mdiCheckCircle,
  mdiChevronRight,
  mdiCloseCircle,
  mdiCloudOffOutline,
  mdiCrosshairsGps,
  mdiMagnify,
  mdiMapMarkerOutline,
  mdiMapSearchOutline,
} from '@mdi/js';
import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

import { GlassCard } from '../components/GlassCard';
import { Icon } from '../components/Icon';
import { PageHeader } from '../components/PageHeader';
import { PageScrollbar } from '../components/PageScrollbar';
import { SectionTitle } from '../components/SectionTitle';
import { ScreenBackground } from '../components/ScreenBackground';
import { SiteFooter } from '../components/SiteFooter';
import { useWeather } from '../hooks/useWeather';
import { searchCities } from '../services/openMeteo';
import { colors } from '../theme';
import type { City } from '../types/weather';
import { cityLabel, stateAbbreviation } from '../utils/weather';

const SUGGESTIONS: City[] = [
  {
    id: 'sug-sp',
    name: 'São Paulo',
    admin1: 'São Paulo',
    country: 'Brasil',
    countryCode: 'BR',
    latitude: -23.5505,
    longitude: -46.6333,
  },
  {
    id: 'sug-rj',
    name: 'Rio de Janeiro',
    admin1: 'Rio de Janeiro',
    country: 'Brasil',
    countryCode: 'BR',
    latitude: -22.9068,
    longitude: -43.1729,
  },
  {
    id: 'sug-salvador',
    name: 'Salvador',
    admin1: 'Bahia',
    country: 'Brasil',
    countryCode: 'BR',
    latitude: -12.9777,
    longitude: -38.5016,
  },
  {
    id: 'sug-bsb',
    name: 'Brasília',
    admin1: 'Distrito Federal',
    country: 'Brasil',
    countryCode: 'BR',
    latitude: -15.7939,
    longitude: -47.8828,
  },
  {
    id: 'sug-recife',
    name: 'Recife',
    admin1: 'Pernambuco',
    country: 'Brasil',
    countryCode: 'BR',
    latitude: -8.0476,
    longitude: -34.877,
  },
  {
    id: 'sug-fortaleza',
    name: 'Fortaleza',
    admin1: 'Ceará',
    country: 'Brasil',
    countryCode: 'BR',
    latitude: -3.7319,
    longitude: -38.5267,
  },
  {
    id: 'sug-bh',
    name: 'Belo Horizonte',
    admin1: 'Minas Gerais',
    country: 'Brasil',
    countryCode: 'BR',
    latitude: -19.9167,
    longitude: -43.9345,
  },
  {
    id: 'sug-curitiba',
    name: 'Curitiba',
    admin1: 'Paraná',
    country: 'Brasil',
    countryCode: 'BR',
    latitude: -25.4284,
    longitude: -49.2733,
  },
];

function sameCity(a: City, b: City): boolean {
  return a.name === b.name && a.admin1 === b.admin1;
}

export default function Search() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { city, data, recents, selectCity, locateMe } = useWeather();

  const [term, setTerm] = useState(() => searchParams.get('q') ?? '');
  const [results, setResults] = useState<City[]>([]);
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [locating, setLocating] = useState(false);
  const [locateError, setLocateError] = useState<string | null>(null);

  const trimmed = term.trim();
  const showResults = trimmed.length >= 2;

  useEffect(() => {
    document.title = 'Buscar cidade · DevTempo Pro';
  }, []);

  useEffect(() => {
    const query = searchParams.get('q');
    if (query !== null) setTerm(query);
  }, [searchParams]);

  useEffect(() => {
    if (!showResults) {
      setResults([]);
      setSearching(false);
      setSearchError(null);
      return;
    }

    let active = true;
    setSearching(true);
    setSearchError(null);

    const timer = window.setTimeout(() => {
      searchCities(trimmed)
        .then((cities) => {
          if (!active) return;
          setResults(cities);
          setSearchError(null);
        })
        .catch((searchFailure: unknown) => {
          if (!active) return;
          setResults([]);
          setSearchError(
            searchFailure instanceof Error
              ? searchFailure.message
              : 'Não foi possível buscar cidades.',
          );
        })
        .finally(() => {
          if (active) setSearching(false);
        });
    }, 380);

    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [trimmed, showResults]);

  const chooseCity = (next: City) => {
    selectCity(next);
    navigate('/');
  };

  const handleLocate = async () => {
    setLocating(true);
    setLocateError(null);
    try {
      await locateMe();
      navigate('/');
    } catch (locateFailure) {
      setLocateError(
        locateFailure instanceof Error
          ? locateFailure.message
          : 'Não foi possível obter sua localização.',
      );
    } finally {
      setLocating(false);
    }
  };

  const renderCityRow = (item: City, isLast: boolean) => {
    const selected = sameCity(item, city);

    return (
      <button
        type="button"
        key={`${item.id}-${item.name}`}
        className={`city-row${isLast ? '' : ' city-row--border'}`}
        onClick={() => chooseCity(item)}
      >
        <span className="city-row__icon">
          <Icon
            path={mdiMapMarkerOutline}
            size={17}
            color={selected ? colors.green : colors.blueSoft}
          />
        </span>
        <span className="city-row__text">
          <span className={`city-row__name${selected ? ' city-row__name--selected' : ''}`}>
            {item.name}
          </span>
          <span className="city-row__region">
            {[item.admin1, item.country].filter(Boolean).join(' · ')}
          </span>
        </span>
        <Icon
          path={selected ? mdiCheckCircle : mdiChevronRight}
          size={18}
          color={selected ? colors.green : colors.textDim}
        />
      </button>
    );
  };

  return (
    <div className="screen">
      <ScreenBackground
        code={data?.current.weatherCode ?? 2}
        isDay={data?.current.isDay ?? true}
      />

      <div className="screen__content">
        <div className="page-header-wrap">
          <PageHeader
            title="Buscar cidade"
            subtitle={cityLabel(city)}
            onBack={() => navigate(-1)}
          />
        </div>

        <main className="search-page">
          <GlassCard className="search-input-card" padded={false}>
            <Icon path={mdiMagnify} size={20} color={colors.textMuted} />
            <input
              className="search-input"
              value={term}
              onChange={(event) => setTerm(event.target.value)}
              placeholder="Digite o nome da cidade"
              aria-label="Digite o nome da cidade"
              autoFocus
              autoCorrect="off"
              autoComplete="off"
              spellCheck={false}
            />
            {term.length > 0 && (
              <button
                type="button"
                className="search-clear"
                onClick={() => setTerm('')}
                aria-label="Limpar busca"
                title="Limpar busca"
              >
                <Icon path={mdiCloseCircle} size={18} color={colors.textDim} />
              </button>
            )}
          </GlassCard>

          <button
            type="button"
            className="search-locate"
            onClick={handleLocate}
            disabled={locating}
          >
            {locating ? (
              <span className="spinner spinner--green" aria-hidden="true" />
            ) : (
              <Icon
                path={mdiCrosshairsGps}
                size={18}
                color={locating ? colors.textMuted : colors.green}
              />
            )}
            <span>{locating ? 'Obtendo sua localização...' : 'Usar minha localização'}</span>
          </button>

          {locateError && (
            <GlassCard className="search-feedback" padded={false}>
              <div className="search-feedback__content">
                <Icon path={mdiCloudOffOutline} size={18} color={colors.orange} />
                <span className="search-feedback__text">{locateError}</span>
              </div>
            </GlassCard>
          )}

          {showResults ? (
            <>
              <SectionTitle>Resultados</SectionTitle>

              {searching ? (
                <GlassCard className="search-feedback" padded={false}>
                  <div className="search-feedback__content">
                    <span className="spinner spinner--green" aria-hidden="true" />
                    <span className="search-feedback__text">Buscando cidades...</span>
                  </div>
                </GlassCard>
              ) : searchError ? (
                <GlassCard className="search-feedback" padded={false}>
                  <div className="search-feedback__content">
                    <Icon path={mdiCloudOffOutline} size={18} color={colors.orange} />
                    <span className="search-feedback__text">{searchError}</span>
                  </div>
                </GlassCard>
              ) : results.length === 0 ? (
                <GlassCard className="search-feedback" padded={false}>
                  <div className="search-feedback__content">
                    <Icon path={mdiMapSearchOutline} size={18} color={colors.textMuted} />
                    <span className="search-feedback__text">
                      Nenhuma cidade encontrada. Tente outro nome.
                    </span>
                  </div>
                </GlassCard>
              ) : (
                <GlassCard padded={false}>
                  {results.map((item, index) =>
                    renderCityRow(item, index === results.length - 1),
                  )}
                </GlassCard>
              )}
            </>
          ) : (
            <>
              {recents.length > 0 && (
                <>
                  <SectionTitle>Cidades recentes</SectionTitle>
                  <GlassCard padded={false}>
                    {recents.map((item, index) =>
                      renderCityRow(item, index === recents.length - 1),
                    )}
                  </GlassCard>
                </>
              )}

              <SectionTitle>Sugestões</SectionTitle>
              <div className="chips">
                {SUGGESTIONS.map((suggestion) => (
                  <button
                    type="button"
                    key={suggestion.id}
                    className="chip"
                    onClick={() => chooseCity(suggestion)}
                  >
                    <span>{suggestion.name}</span>
                    {stateAbbreviation(suggestion.admin1) ? (
                      <span className="chip__state">
                        {stateAbbreviation(suggestion.admin1)}
                      </span>
                    ) : null}
                  </button>
                ))}
              </div>
            </>
          )}

          <p className="search-hint">
            A previsão usa dados abertos da Open-Meteo, sem necessidade de chave de API.
          </p>
        </main>

        <PageScrollbar />
      </div>

      <SiteFooter />
    </div>
  );
}
