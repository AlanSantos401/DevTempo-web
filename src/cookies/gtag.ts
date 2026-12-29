/**
 * Helpers de Consent Mode v2 — adaptados do pacote @digytron/cookies (v0.1.2).
 * `ensureGtag` garante o dataLayer/gtag; `initConsentDefault` nega os 4 sinais
 * por padrão antes de qualquer script de terceiros carregar.
 */

function ensureGtag(): void {
  if (typeof window === 'undefined') return;
  const w = window as unknown as Record<string, unknown>;
  w.dataLayer = w.dataLayer || [];
  if (typeof w.gtag !== 'function') {
    w.gtag = function (...args: unknown[]) {
      (w.dataLayer as unknown[]).push(args);
    };
  }
}

export function initConsentDefault(): void {
  ensureGtag();
  const w = window as unknown as Record<string, unknown>;
  const gtag = w.gtag as (...args: unknown[]) => void;
  gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
}
