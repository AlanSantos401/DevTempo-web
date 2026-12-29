import { mdiMagnify, mdiMenu, mdiRefresh } from '@mdi/js';
import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';

import { colors } from '../theme';
import { Icon } from './Icon';
import { WeatherGlyph } from './WeatherGlyph';

interface HeaderBarProps {
  onMenu: () => void;
  onRefresh: () => void;
  refreshing: boolean;
}

export function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`brand${compact ? ' brand--compact' : ''}`}>
      <WeatherGlyph code={2} size={compact ? 34 : 42} />
      <div>
        <div className="brand__name">
          <span>Dev</span>
          <span className="brand__accent">Tempo</span>
        </div>
        <div className="brand__subtitle">Previsão do Tempo</div>
      </div>
    </div>
  );
}

export function IconButton({
  icon,
  onClick,
  label,
  size = 24,
  color = colors.text,
  className = '',
}: {
  icon: string;
  onClick: () => void;
  label: string;
  size?: number;
  color?: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      className={`icon-button${className ? ` ${className}` : ''}`}
      onClick={onClick}
      aria-label={label}
      title={label}
    >
      <Icon path={icon} size={size} color={color} />
    </button>
  );
}

function RefreshButton({
  refreshing,
  onRefresh,
}: {
  refreshing: boolean;
  onRefresh: () => void;
}) {
  return (
    <button
      type="button"
      className="icon-button"
      onClick={onRefresh}
      aria-label="Atualizar previsão"
      title="Atualizar previsão"
    >
      <span className={refreshing ? 'spin' : undefined}>
        <Icon path={mdiRefresh} size={24} color={refreshing ? colors.green : colors.text} />
      </span>
    </button>
  );
}

export function HeaderBar({ onMenu, onRefresh, refreshing }: HeaderBarProps) {
  const navigate = useNavigate();
  const [term, setTerm] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const query = term.trim();
    setTerm('');
    navigate(query ? `/search?q=${encodeURIComponent(query)}` : '/search');
  };

  return (
    <header className="header">
      <div className="header__inner">
        <div className="header__left">
          <IconButton
            icon={mdiMenu}
            onClick={onMenu}
            label="Abrir menu"
            className="header__menu-btn"
          />
          <div className="header__brand">
            <BrandMark />
          </div>
        </div>

        <form className="header__search" role="search" onSubmit={handleSubmit}>
          <Icon path={mdiMagnify} size={18} color={colors.textMuted} />
          <input
            value={term}
            onChange={(event) => setTerm(event.target.value)}
            placeholder="Buscar cidade..."
            aria-label="Buscar cidade"
          />
          <button type="submit" className="header__search-btn" aria-label="Buscar">
            <Icon path={mdiMagnify} size={17} color="#052012" />
          </button>
        </form>

        <div className="header__right">
          <RefreshButton refreshing={refreshing} onRefresh={onRefresh} />
        </div>
      </div>
    </header>
  );
}
