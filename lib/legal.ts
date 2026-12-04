/**
 * Central legal / operator details for the Privacy Policy, Cookie Policy and
 * Terms of Service.
 *
 * ── IMPORTANT ────────────────────────────────────────────────────────────────
 * The fields below marked "REQUIRED" must be completed by the site owner before
 * the legal pages are relied upon. They are intentionally left blank rather than
 * invented. Until they are filled in, the pages display a visible
 * "To be confirmed" placeholder.
 * ─────────────────────────────────────────────────────────────────────────────
 */
export const legalConfig = {
  lastUpdated: "4 December 2026",
  tradingName: "KaboomKlub",
  siteUrl: "https://www.kaboomklub.com",
  operatorNote: "KaboomKlub is a media platform powered by Fish Art X.",
  country: "Nigeria",
  supervisoryAuthority: "Nigeria Data Protection Commission (NDPC)",

  // ── REQUIRED — to be provided by the site owner ──
  legalEntityName: "", // Registered company / business name
  registeredAddress: "", // Registered business address
  registrationNumber: "", // Company / business registration (RC) number
  privacyEmail: "", // Dedicated privacy / data-protection contact email
};

/** Renders a visible placeholder instead of inventing a missing detail. */
export function legalField(value: string): string {
  return value && value.trim() ? value.trim() : "To be confirmed (see project owner)";
}
