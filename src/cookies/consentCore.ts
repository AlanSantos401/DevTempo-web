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

const CONSENT_STORAGE_KEY = 'dgx-cookie-decision';

/** Hospedagens compartilhadas: o domínio raiz é sufixo público e o cookie seria rejeitado. */
const SHARED_HOSTING_SUFFIXES = [
  'vercel.app',
  'netlify.app',
  'netlify.com',
  'github.io',
  'gitlab.io',
  'pages.dev',
  'workers.dev',
  'web.app',
  'firebaseapp.com',
  'appspot.com',
  'onrender.com',
  'surge.sh',
  'herokuapp.com',
  'glitch.me',
  'fly.dev',
  'cloudfront.net',
  'azurewebsites.net',
  'codeberg.page',
  'r2.dev',
  'deno.dev',
  'lovable.app',
];

const MULTI_PART_SUFFIXES = [
  'com.br',
  'net.br',
  'org.br',
  'app.br',
  'dev.br',
  'art.br',
  'blog.br',
  'cloud.br',
  'digital.br',
  'co.uk',
  'org.uk',
  'me.uk',
  'com.au',
  'net.au',
  'org.au',
  'co.jp',
  'ne.jp',
  'com.mx',
  'com.ar',
  'com.co',
  'com.pe',
  'co.pt',
  'com.pt',
  'co.za',
  'com.es',
  'com.fr',
  'com.it',
  'co.in',
  'com.tr',
];

interface ConsentDecision {
  analytics: boolean;
  marketing: boolean;
}

type ConsentAction = 'granted' | 'updated' | 'revoked';

export function getCookieDomain(domain?: string): string {
  if (domain) return domain;
  if (typeof window === 'undefined') return '';
  const host = window.location.hostname.toLowerCase();
  if (!host || host === 'localhost' || /^[\d.]+$/.test(host) || host.includes(':')) return '';
  if (
    SHARED_HOSTING_SUFFIXES.some(
      (suffix) => host === suffix || host.endsWith(`.${suffix}`),
    )
  ) {
    return '';
  }
  const parts = host.split('.');
  if (parts.length < 2) return '';
  const suffix = MULTI_PART_SUFFIXES.find(
    (item) => host === item || host.endsWith(`.${item}`),
  );
  const take = suffix ? suffix.split('.').length + 1 : 2;
  if (parts.length <= take) return '';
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

function storeDecision(decision: ConsentDecision): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      CONSENT_STORAGE_KEY,
      JSON.stringify({ version: CONSENT_POLICY_VERSION, ...decision }),
    );
  } catch {
    /* localStorage indisponível: o cookie continua sendo a fonte de verdade */
  }
}

function hasStoredDecision(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw) as { version?: string };
    return parsed.version === CONSENT_POLICY_VERSION;
  } catch {
    return false;
  }
}

/**
 * Há decisão válida PARA A VERSÃO VIGENTE? Um cookie salvo em versão anterior
 * conta como ausência de decisão — o banner reabre. O localStorage serve de
 * reserva quando o navegador bloqueia cookies (ex.: webview/iframe restrito).
 */
export function hasCurrentDecision(): boolean {
  if (
    getCookie(CONSENT_KEYS.root) &&
    getCookie(CONSENT_KEYS.version) === CONSENT_POLICY_VERSION
  ) {
    return true;
  }
  return hasStoredDecision();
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
  const writeAll = (domain: string) => {
    if (consentKey) setCookie(CONSENT_KEYS.id, consentKey, domain);
    setCookie(CONSENT_KEYS.root, 'set', domain);
    setCookie(CONSENT_KEYS.analytics, String(decision.analytics), domain);
    setCookie(CONSENT_KEYS.marketing, String(decision.marketing), domain);
    setCookie(CONSENT_KEYS.version, CONSENT_POLICY_VERSION, domain);
  };

  try {
    consentKey = getOrCreateConsentKey(cookieDomain);
    writeAll(cookieDomain);
    // Se o navegador rejeitou o domínio derivado (sufixo público ou
    // configuração restritiva), regrava no host atual para persistir a decisão.
    if (
      getCookie(CONSENT_KEYS.root) !== 'set' ||
      getCookie(CONSENT_KEYS.version) !== CONSENT_POLICY_VERSION
    ) {
      writeAll('');
    }
    fireGtagConsent(decision.analytics, decision.marketing);
  } catch {
    /* noop */
  }

  storeDecision(decision);
  if (consentKey) recordConsent(decision, action, consentKey, options);
}
