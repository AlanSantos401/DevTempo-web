import { mdiChevronLeft } from '@mdi/js';

import { IconButton } from './HeaderBar';

export function PageHeader({
  title,
  subtitle,
  onBack,
}: {
  title: string;
  subtitle?: string;
  onBack: () => void;
}) {
  return (
    <header className="page-header">
      <IconButton
        icon={mdiChevronLeft}
        onClick={onBack}
        label="Voltar"
        size={28}
        className="page-header__back"
      />
      <div className="page-header__text">
        <h1 className="page-header__title">{title}</h1>
        {subtitle ? <p className="page-header__subtitle">{subtitle}</p> : null}
      </div>
      <span className="page-header__spacer" />
    </header>
  );
}
