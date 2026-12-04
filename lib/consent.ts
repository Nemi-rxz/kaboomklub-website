/**
 * Cookie consent helpers.
 *
 * Consent is stored client-side only (localStorage) — no data is sent anywhere
 * until the visitor opts in. Non-essential technologies (Google Analytics) read
 * this value before loading.
 */
export const CONSENT_KEY = "kk-cookie-consent";
export const CONSENT_EVENT = "kk-consent-change";
export const OPEN_CONSENT_EVENT = "kk-open-consent";

export type CookieConsentValue = {
  analytics: boolean;
  ts: string;
};

export function readConsent(): CookieConsentValue | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CookieConsentValue>;
    return { analytics: parsed?.analytics === true, ts: String(parsed?.ts ?? "") };
  } catch {
    return null;
  }
}

export function writeConsent(value: CookieConsentValue): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CONSENT_KEY, JSON.stringify(value));
    window.dispatchEvent(new Event(CONSENT_EVENT));
  } catch {
    /* storage unavailable (private mode) — fail closed, no tracking */
  }
}

export function hasAnalyticsConsent(): boolean {
  return readConsent()?.analytics === true;
}
