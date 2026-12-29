import {
  mdiChevronRight,
  mdiClose,
  mdiCrosshairsGps,
  mdiInformationOutline,
  mdiMagnify,
  mdiRefresh,
} from '@mdi/js';
import { useEffect } from 'react';

import { colors } from '../theme';
import { BrandMark } from './HeaderBar';
import { GlassCard } from './GlassCard';
import { Icon } from './Icon';

interface MenuSheetProps {
  visible: boolean;
  locating?: boolean;
  onClose: () => void;
  onSearch: () => void;
  onLocate: () => void;
  onRefresh: () => void;
  onAbout: () => void;
}

function MenuRow({
  icon,
  title,
  subtitle,
  onClick,
  loading,
}: {
  icon: string;
  title: string;
  subtitle: string;
  onClick: () => void;
  loading?: boolean;
}) {
  return (
    <button
      type="button"
      className="menu-row"
      onClick={onClick}
      disabled={loading}
    >
      <span className="menu-row__icon">
        {loading ? (
          <span className="spinner" aria-label="Carregando" />
        ) : (
          <Icon path={icon} size={19} color={colors.text} />
        )}
      </span>
      <span className="menu-row__text">
        <span className="menu-row__title">{title}</span>
        <span className="menu-row__subtitle">{subtitle}</span>
      </span>
      <Icon path={mdiChevronRight} size={19} color={colors.textDim} />
    </button>
  );
}

export function MenuSheet({
  visible,
  locating,
  onClose,
  onSearch,
  onLocate,
  onRefresh,
  onAbout,
}: MenuSheetProps) {
  useEffect(() => {
    if (!visible) return;

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [visible, onClose]);

  if (!visible) return null;

  return (
    <div className="menu-backdrop" role="dialog" aria-modal="true" aria-label="Menu">
      <button
        type="button"
        className="menu-backdrop__scrim"
        onClick={onClose}
        aria-label="Fechar menu"
      />
      <div className="menu-sheet">
        <span className="menu-sheet__handle" />
        <button
          type="button"
          className="circle-close menu-sheet__close"
          onClick={onClose}
          aria-label="Fechar menu"
          title="Fechar menu"
        >
          <Icon path={mdiClose} size={18} color={colors.text} />
        </button>
        <div className="menu-sheet__brand">
          <BrandMark compact />
        </div>

        <MenuRow
          icon={mdiMagnify}
          title="Buscar cidade"
          subtitle="Previsão em qualquer lugar do mundo"
          onClick={onSearch}
        />
        <MenuRow
          icon={mdiCrosshairsGps}
          title="Usar minha localização"
          subtitle="Clima de onde você está agora"
          onClick={onLocate}
          loading={locating}
        />
        <MenuRow
          icon={mdiRefresh}
          title="Atualizar agora"
          subtitle="Buscar os dados mais recentes"
          onClick={onRefresh}
        />
        <MenuRow
          icon={mdiInformationOutline}
          title="Sobre o site"
          subtitle="DevTempo · dados Open-Meteo"
          onClick={onAbout}
        />
      </div>
    </div>
  );
}

export function AboutDialog({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const lastUpdate = new Date().toLocaleDateString('pt-BR');

  return (
    <div className="about-backdrop" role="dialog" aria-modal="true" aria-label="Sobre o site DevTempo">
      <button
        type="button"
        className="about-backdrop__scrim"
        onClick={onClose}
        aria-label="Fechar"
      />
      <GlassCard className="about-card" padded={false}>
        <div className="about-card__content">
          <div className="about-card__top">
            <BrandMark compact />
            <button
              type="button"
              className="circle-close"
              onClick={onClose}
              aria-label="Fechar"
              title="Fechar"
            >
              <Icon path={mdiClose} size={18} color={colors.text} />
            </button>
          </div>

          <div className="about-card__intro">
            <span className="about-card__eyebrow">Sobre o site</span>
            <h2 className="about-card__title">
              Previsão do tempo simples, completa e confiável
            </h2>
            <p className="about-card__text">
              O DevTempo é um site de previsão do tempo criado para oferecer informações
              claras e confiáveis para qualquer cidade do mundo. Reúne condições atuais,
              previsão por hora e para os próximos 15 dias, índice UV, qualidade do ar e
              dicas práticas em uma interface leve e responsiva — sem cadastro e sem
              necessidade de chave de API.
            </p>
          </div>

          <div className="about-card__facts">
            <div className="about-card__fact">
              <span className="about-card__fact-label">Desenvolvido por</span>
              <span className="about-card__fact-value">Alan dos Santos</span>
            </div>
            <div className="about-card__fact">
              <span className="about-card__fact-label">Desenvolvido em</span>
              <span className="about-card__fact-value">2025</span>
            </div>
            <div className="about-card__fact">
              <span className="about-card__fact-label">Última atualização</span>
              <span className="about-card__fact-value">{lastUpdate}</span>
            </div>
            <div className="about-card__fact">
              <span className="about-card__fact-label">Tecnologias</span>
              <span className="about-card__fact-value">React e TypeScript</span>
            </div>
          </div>

          <div className="about-card__credits">
            <span className="about-card__credits-label">Créditos e dados</span>
            <p className="about-card__credits-text">
              Dados meteorológicos, de qualidade do ar e geocodificação fornecidos
              gratuitamente pela{' '}
              <a
                href="https://open-meteo.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Open-Meteo
              </a>
              . Projeto pessoal, sem fins comerciais.
            </p>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
