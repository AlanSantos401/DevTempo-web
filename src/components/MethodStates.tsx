import { mdiCloudOffOutline, mdiRefresh } from '@mdi/js';

import { colors } from '../theme';
import { GlassCard } from './GlassCard';
import { Icon } from './Icon';
import { WeatherGlyph } from './WeatherGlyph';

export function LoadingState({ cityLabel }: { cityLabel?: string }) {
  return (
    <div className="state-center">
      <div className="state-center__pulse">
        <WeatherGlyph code={2} size={80} />
      </div>
      <p className="state-center__title">Buscando o clima</p>
      <p className="state-center__subtitle">
        {cityLabel ? `Preparando a previsão de ${cityLabel}...` : 'Preparando sua previsão...'}
      </p>
    </div>
  );
}

export function ErrorState({
  message,
  onRetry,
}: {
  message: string;
  onRetry: () => void;
}) {
  return (
    <div className="state-center">
      <GlassCard className="error-card" padded={false}>
        <div className="error-card__content">
          <Icon path={mdiCloudOffOutline} size={44} color={colors.blueSoft} />
          <p className="error-card__title">Não conseguimos carregar</p>
          <p className="error-card__message">{message}</p>
          <button type="button" className="retry-btn" onClick={onRetry}>
            <Icon path={mdiRefresh} size={17} color="#052012" />
            <span>Tentar novamente</span>
          </button>
        </div>
      </GlassCard>
    </div>
  );
}
