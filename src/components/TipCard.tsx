import { mdiChevronRight, mdiLightbulbOnOutline } from '@mdi/js';

import { colors } from '../theme';
import { GlassCard } from './GlassCard';
import { Icon } from './Icon';

export function TipCard({ tip, onClick }: { tip: string; onClick?: () => void }) {
  return (
    <button
      type="button"
      className="tip-button"
      onClick={onClick}
      disabled={!onClick}
      aria-label="Dica do dia. Ver previsão completa"
    >
      <GlassCard className="tip-card" padded={false}>
        <div className="tip-card__content">
          <Icon path={mdiLightbulbOnOutline} size={23} color={colors.green} />
          <div className="tip-card__text">
            <span className="tip-card__title">Dica do dia:</span>
            <span className="tip-card__body">{tip}</span>
          </div>
          <Icon path={mdiChevronRight} size={20} color={colors.textDim} />
        </div>
      </GlassCard>
    </button>
  );
}
