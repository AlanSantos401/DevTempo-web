import type { ReactNode } from 'react';

export interface ThemeConfig {
  /** Substitui a marca padrão (DevTempo) por um logo próprio. */
  logo?: ReactNode;
  /** Cor de destaque (default: verde da paleta, #7ed957). */
  accentColor?: string;
}

export interface CookiesBannerProps {
  /** Link da política de privacidade (default: /privacidade.html). */
  privacyHref?: string;
  /** Domínio do cookie first-party (default: auto-derivado do hostname). */
  cookieDomain?: string;
  theme?: ThemeConfig;
  /** Endpoint do registro server-side de consentimento. Ausente = não registra. */
  recordEndpoint?: string;
  /** Identificador da superfície de origem, gravado na trilha (ex.: 'devtempo-web'). */
  surface?: string;
}
