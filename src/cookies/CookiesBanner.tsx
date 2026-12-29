/**
 * Banner de consentimento LGPD — adaptado do pacote @digytron/cookies (v0.1.2)
 * para a paleta e a marca do DevTempo Web.
 *
 * Estrutura, animação, copy e lógica de consentimento são as mesmas do SDK:
 * cookie first-party (dgx-cookies), Consent Mode v2, decisão padrão desmarcada
 * e reabertura via evento `dgx:open-cookies`.
 */

import { useEffect, useState, type CSSProperties } from 'react';

import { WeatherGlyph } from '../components/WeatherGlyph';
import {
  getCookieDomain,
  hasCurrentDecision,
  persistConsent,
  type RecordOptions,
} from './consentCore';
import type { CookiesBannerProps } from './types';
import './CookiesBanner.css';

const DEFAULT_ACCENT = '#7ed957';
const DEFAULT_ACCENT_FG = '#052012';

const DEFAULT_COPY = {
  description: 'Usamos cookies para melhorar sua experiência.',
  privacyLabel: 'Política de privacidade',
  acceptAll: 'Aceitar todos',
  manage: 'Gerenciar',
  confirm: 'Confirmar escolha',
  essentialTitle: 'Essenciais',
  essentialDesc: 'Funcionamento básico do site. Sempre ativos.',
  analyticsTitle: 'Analytics · GA4',
  analyticsDesc: 'Dados de visita para melhorar o site. Sem identificação pessoal.',
  marketingTitle: 'Marketing',
  marketingDesc: 'Google Ads e retargeting para campanhas relevantes.',
} as const;

const iconBase: CSSProperties = { display: 'block' };

function IconX({ size = 13 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      style={iconBase}
      aria-hidden="true"
    >
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

function IconChevron({ size = 12, up = false }: { size?: number; up?: boolean }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ ...iconBase, transform: up ? 'rotate(180deg)' : undefined }}
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function IconShield({ size = 12 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={iconBase}
      aria-hidden="true"
    >
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
    </svg>
  );
}

function Toggle({
  on,
  onChange,
  label,
}: {
  on: boolean;
  onChange: (value: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      className={`cookies-banner__toggle${on ? ' cookies-banner__toggle--on' : ''}`}
      onClick={() => onChange(!on)}
    >
      <span className="cookies-banner__toggle-knob" />
    </button>
  );
}

export function CookiesBanner({
  privacyHref = '/privacidade.html',
  cookieDomain,
  theme,
  recordEndpoint,
  surface,
}: CookiesBannerProps = {}) {
  const recordOptions: RecordOptions = { endpoint: recordEndpoint, surface };

  const [domain] = useState(() =>
    typeof window === 'undefined' ? '' : getCookieDomain(cookieDomain),
  );
  const [visible, setVisible] = useState(() => {
    if (typeof document === 'undefined') return false;
    try {
      return !hasCurrentDecision();
    } catch {
      return false;
    }
  });
  // Entrada animada via CSS: monta fora da tela e transiciona no próximo frame.
  const [entered, setEntered] = useState(false);
  const [expanded, setExpanded] = useState(false);
  // Caixa pré-assinalada não é consentimento: nasce desmarcada.
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  const accent = theme?.accentColor ?? DEFAULT_ACCENT;
  const accentFg =
    accent.toLowerCase() === DEFAULT_ACCENT ? DEFAULT_ACCENT_FG : '#ffffff';
  const accentVars = {
    '--cookies-accent': accent,
    '--cookies-accent-fg': accentFg,
  } as CSSProperties;

  useEffect(() => {
    if (!visible) return;
    const id = requestAnimationFrame(() => setEntered(true));
    return () => cancelAnimationFrame(id);
  }, [visible]);

  useEffect(() => {
    const handleOpenCookies = () => {
      if (visible) return;
      setEntered(false);
      setVisible(true);
    };
    window.addEventListener('dgx:open-cookies', handleOpenCookies);
    return () => {
      window.removeEventListener('dgx:open-cookies', handleOpenCookies);
    };
  }, [visible]);

  if (!visible) return null;

  const persist = (nextAnalytics: boolean, nextMarketing: boolean) => {
    persistConsent({ analytics: nextAnalytics, marketing: nextMarketing }, domain, recordOptions);
    setVisible(false);
  };

  const acceptAll = () => persist(true, true);
  const confirmChoices = () => persist(analytics, marketing);
  const dismiss = () => persist(false, false);

  return (
    <div
      className={`cookies-banner${entered ? ' cookies-banner--entered' : ''}`}
      style={accentVars}
      role="dialog"
      aria-label="Preferências de cookies"
    >
      <div className="cookies-banner__panel">
        <div className="cookies-banner__row">
          <div className="cookies-banner__brand">
            {theme?.logo ?? (
              <>
                <WeatherGlyph code={2} size={34} />
                <span className="cookies-banner__brand-name">
                  Dev<span>Tempo</span>
                </span>
              </>
            )}
          </div>

          <p className="cookies-banner__text">
            {DEFAULT_COPY.description}{' '}
            <a className="cookies-banner__link" href={privacyHref}>
              {DEFAULT_COPY.privacyLabel}
            </a>
          </p>

          <div className="cookies-banner__actions">
            <button
              type="button"
              className="cookies-banner__btn cookies-banner__btn--primary"
              onClick={acceptAll}
            >
              {DEFAULT_COPY.acceptAll}
            </button>

            <button
              type="button"
              className="cookies-banner__btn cookies-banner__btn--ghost"
              onClick={() => setExpanded((value) => !value)}
              aria-expanded={expanded}
            >
              {DEFAULT_COPY.manage}
              <IconChevron size={12} up={expanded} />
            </button>

            <button
              type="button"
              className="cookies-banner__close"
              onClick={dismiss}
              aria-label="Fechar"
            >
              <IconX size={13} />
            </button>
          </div>
        </div>

        <div
          className={`cookies-banner__expand${expanded ? ' cookies-banner__expand--open' : ''}`}
        >
          <div className="cookies-banner__expand-inner">
            <div className="cookies-banner__prefs">
              <div className="cookies-banner__prefs-title">
                <IconShield size={13} />
                <span>Gerenciar preferências</span>
              </div>

              <div className="cookies-banner__options">
                <div className="cookies-banner__option">
                  <div>
                    <div className="cookies-banner__option-title">
                      {DEFAULT_COPY.essentialTitle}
                    </div>
                    <div className="cookies-banner__option-desc">
                      {DEFAULT_COPY.essentialDesc}
                    </div>
                  </div>
                  <span className="cookies-banner__always">Sempre ativo</span>
                </div>

                <div className="cookies-banner__option">
                  <div>
                    <div className="cookies-banner__option-title">
                      {DEFAULT_COPY.analyticsTitle}
                    </div>
                    <div className="cookies-banner__option-desc">
                      {DEFAULT_COPY.analyticsDesc}
                    </div>
                  </div>
                  <Toggle
                    on={analytics}
                    onChange={setAnalytics}
                    label={DEFAULT_COPY.analyticsTitle}
                  />
                </div>

                <div className="cookies-banner__option">
                  <div>
                    <div className="cookies-banner__option-title">
                      {DEFAULT_COPY.marketingTitle}
                    </div>
                    <div className="cookies-banner__option-desc">
                      {DEFAULT_COPY.marketingDesc}
                    </div>
                  </div>
                  <Toggle
                    on={marketing}
                    onChange={setMarketing}
                    label={DEFAULT_COPY.marketingTitle}
                  />
                </div>
              </div>

              <div className="cookies-banner__confirm-row">
                <button
                  type="button"
                  className="cookies-banner__btn cookies-banner__btn--primary"
                  onClick={confirmChoices}
                >
                  {DEFAULT_COPY.confirm}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
