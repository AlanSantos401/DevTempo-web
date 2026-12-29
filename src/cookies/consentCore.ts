/**
 * Núcleo de consentimento — adaptado do pacote @digytron/cookies (v0.1.2).
 * Mantém o mesmo contrato: cookie first-party em domínio auto-derivado,
 * versão de política, Consent Mode v2 (4 sinais), chave opaca e registro
 * server-side opcional.
 */

const CONSENT_POLICY_VERSION = 'v1.0';

const CONSENT_KEYS = {
  root: 'dgx-cookies',
  analytics: 'dgx-cookie-analytics',
  marketing: 'dgx-cookie-marketing',
  version: 'dgx-cookie-version',
  id: 'dgx-consent-id',
} as const;

interface ConsentDecision {
  analytics: boolean;
  marketing: boolean;
}

type ConsentAction = 'granted' | 'updated' | 'revoked';

export function getCookieDomain(domain?: string): string {
  if (domain) return domain;
  if (typeof window === 'undefined') return '';
  const host = window.location.hostname;
  if (host === 'localhost' || /^[\d.]+$/.test(host)) return '';
  const parts = host.split('.');
  const take = host.endsWith('.com.br') ? 3 : 2;
  if (parts.length < take) return '';
  return '.' + parts.slice(-take).join('.');
}

function setCookie(name: string, value: string, domain: string) {
  const parts = [
    `${name}=${encodeURIComponent(value)}`,
    'path=/',
    'SameSite=Lax',
    'max-age=31536000',
  ];
  if (domain) parts.push(`domain=${domain}`);
  document.cookie = parts.join('; ');
}

function getCookie(name: string): string | null {
  if (typeof document === 'undefined') return null;
  const match = document.cookie.match(new RegExp(`(?:^|;\\s*)${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : null;
}

function fireGtagConsent(analytics: boolean, marketing: boolean) {
  type WinWithGtag = typeof window & { gtag?: (...args: unknown[]) => void };
  if (typeof window !== 'undefined' && typeof (window as WinWithGtag).gtag === 'function') {
    const gtag = (window as WinWithGtag).gtag!;
    gtag('consent', 'update', {
      analytics_storage: analytics ? 'granted' : 'denied',
      ad_storage: marketing ? 'granted' : 'denied',
      ad_user_data: marketing ? 'granted' : 'denied',
      ad_personalization: marketing ? 'granted' : 'denied',
    });
  }
}

/**
 * Há decisão válida PARA A VERSÃO VIGENTE? Um cookie salvo em versão anterior
 * conta como ausência de decisão — o banner reabre.
 */
export function hasCurrentDecision(): boolean {
  if (!getCookie(CONSENT_KEYS.root)) return false;
  return getCookie(CONSENT_KEYS.version) === CONSENT_POLICY_VERSION;
}

/** Chave opaca do titular. Não identifica pessoa — só amarra a trilha do consentimento. */
function getOrCreateConsentKey(domain: string): string {
  const existing = getCookie(CONSENT_KEYS.id);
  if (existing) return existing;
  const key =
    typeof crypto !== 'undefined' && crypto.randomUUID
      ? crypto.randomUUID()
      : `${Date.now().toString(16)}-${Math.random().toString(16).slice(2, 10)}`;
  try {
    setCookie(CONSENT_KEYS.id, key, domain);
  } catch {
    /* noop */
  }
  return key;
}

export interface RecordOptions {
  /** Endpoint do registro server-side (ex.: https://app.digytron.com.br/api/consent). Ausente = não registra. */
  endpoint?: string;
  /** Identificador da superfície de origem (ex.: 'devtempo-web'). */
  surface?: string;
  /** Domínio lógico do consentimento. Default: hostname atual. */
  domain?: string;
}

/**
 * Registra a decisão no servidor. Fire-and-forget de propósito: uma falha de
 * rede nunca pode travar a UI nem impedir o titular de decidir. `keepalive`
 * faz a requisição sobreviver à navegação logo após o clique.
 */
function recordConsent(
  decision: ConsentDecision,
  action: ConsentAction,
  consentKey: string,
  options: RecordOptions = {},
): void {
  const { endpoint, surface, domain } = options;
  if (!endpoint || typeof fetch === 'undefined') return;

  const body = {
    consent_key: consentKey,
    domain: domain || (typeof window !== 'undefined' ? window.location.hostname : 'unknown'),
    policy_version: CONSENT_POLICY_VERSION,
    analytics: decision.analytics,
    marketing: decision.marketing,
    action,
    surface: surface ?? null,
  };

  try {
    void fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      keepalive: true,
    }).catch(() => {
      /* registro é best-effort; a decisão do titular já valeu */
    });
  } catch {
    /* noop */
  }
}

/**
 * Persiste a decisão: cookie + versão + Consent Mode v2 + registro
 * server-side. Ponto único de escrita.
 */
export function persistConsent(
  decision: ConsentDecision,
  cookieDomain: string,
  options: RecordOptions = {},
): void {
  const action: ConsentAction =
    !decision.analytics && !decision.marketing
      ? 'revoked'
      : hasCurrentDecision()
        ? 'updated'
        : 'granted';

  let consentKey = '';
  try {
    consentKey = getOrCreateConsentKey(cookieDomain);
    setCookie(CONSENT_KEYS.root, 'set', cookieDomain);
    setCookie(CONSENT_KEYS.analytics, String(decision.analytics), cookieDomain);
    setCookie(CONSENT_KEYS.marketing, String(decision.marketing), cookieDomain);
    setCookie(CONSENT_KEYS.version, CONSENT_POLICY_VERSION, cookieDomain);
    fireGtagConsent(decision.analytics, decision.marketing);
  } catch {
    /* noop */
  }

  if (consentKey) recordConsent(decision, action, consentKey, options);
}
