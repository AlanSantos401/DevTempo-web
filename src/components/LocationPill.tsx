import { mdiChevronDown, mdiMapMarker } from '@mdi/js';

import { colors } from '../theme';
import { Icon } from './Icon';

export function LocationPill({
  label,
  onClick,
}: {
  label: string;
  onClick: () => void;
}) {
  return (
    <div className="location-pill-wrap">
      <button
        type="button"
        className="location-pill"
        onClick={onClick}
        aria-label={`Trocar cidade, selecionada: ${label}`}
      >
        <Icon path={mdiMapMarker} size={17} color={colors.text} />
        <span className="location-pill__label">{label}</span>
        <Icon path={mdiChevronDown} size={19} color={colors.blueSoft} />
      </button>
    </div>
  );
}
