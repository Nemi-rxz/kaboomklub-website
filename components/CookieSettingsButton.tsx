"use client";

import { OPEN_CONSENT_EVENT } from "@/lib/consent";

/**
 * Footer control that lets visitors re-open the consent banner to change or
 * withdraw their cookie preferences at any time.
 */
export default function CookieSettingsButton({
  className,
}: {
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))}
      className={className}
    >
      Cookie Settings
    </button>
  );
}
