"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { OPEN_CONSENT_EVENT, readConsent, writeConsent } from "@/lib/consent";

export default function CookieConsent() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const [showPrefs, setShowPrefs] = useState(false);
  const [analytics, setAnalytics] = useState(true);

  const openPreferences = useCallback(() => {
    const existing = readConsent();
    setAnalytics(existing ? existing.analytics : true);
    setShowPrefs(true);
    setVisible(true);
  }, []);

  useEffect(() => {
    const existing = readConsent();
    if (!existing) setVisible(true);
    else setAnalytics(existing.analytics);

    const onOpen = () => openPreferences();
    window.addEventListener(OPEN_CONSENT_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, onOpen);
  }, [openPreferences]);

  useEffect(() => {
    if (!visible) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setVisible(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [visible]);

  const commit = (value: boolean) => {
    writeConsent({ analytics: value, ts: new Date().toISOString() });
    setAnalytics(value);
    setShowPrefs(false);
    setVisible(false);
  };

  // The private admin area does not use public cookies/tracking.
  if (pathname?.startsWith("/admin")) return null;
  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label="Cookie consent"
      className="fixed inset-x-0 bottom-0 z-[100] border-t-[6px] border-[#b3241b] bg-[#17120c] px-4 py-5 text-[#f7f3ea] shadow-[0_-8px_30px_rgba(0,0,0,0.35)] sm:px-6"
    >
      <div className="mx-auto flex max-w-[1600px] flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-3xl">
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#f2c14e]">Cookies &amp; Privacy</p>
          <p className="mt-2 text-sm leading-relaxed text-[#f7f3ea]/70">
            We use strictly necessary cookies to run KaboomKlub. With your consent we also use analytics
            cookies to understand how the site is used. You can accept, reject, or manage your preferences
            at any time. See our{" "}
            <Link href="/cookie-policy" className="font-bold text-[#f2c14e] underline underline-offset-2 hover:text-[#f7f3ea]">
              Cookie Policy
            </Link>{" "}
            and{" "}
            <Link href="/privacy" className="font-bold text-[#f2c14e] underline underline-offset-2 hover:text-[#f7f3ea]">
              Privacy Policy
            </Link>
            .
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 lg:shrink-0">
          {showPrefs ? (
            <div className="w-full lg:w-auto">
              <label className="flex items-start gap-3 border border-[#f7f3ea]/15 p-3 text-xs">
                <input
                  type="checkbox"
                  checked={analytics}
                  onChange={(e) => setAnalytics(e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-[#b3241b]"
                />
                <span>
                  <span className="block font-black uppercase tracking-[0.15em] text-[#f7f3ea]">Analytics</span>
                  <span className="mt-1 block text-[#f7f3ea]/55">
                    Helps us understand site usage. Off by default unless you allow it.
                  </span>
                </span>
              </label>
              <p className="mt-2 text-[11px] text-[#f7f3ea]/40">
                Strictly necessary cookies are always active and cannot be switched off.
              </p>
              <div className="mt-3 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => commit(analytics)}
                  className="bg-[#b3241b] px-5 py-3 text-[10px] font-black uppercase tracking-[0.2em] text-[#f7f3ea] transition-all hover:bg-[#f2c14e] hover:text-[#17120c]"
                >
                  Save Preferences
                </button>
                <button
                  type="button"
                  onClick={() => commit(true)}
                  className="border border-[#f7f3ea]/25 px-5 py-3 text-[10px] font-black uppercase tracking-[0.2em] text-[#f7f3ea]/80 transition-all hover:border-[#f2c14e] hover:text-[#f2c14e]"
                >
                  Accept All
                </button>
              </div>
            </div>
          ) : (
            <>
              <button
                type="button"
                onClick={() => commit(true)}
                className="bg-[#b3241b] px-5 py-3 text-[10px] font-black uppercase tracking-[0.2em] text-[#f7f3ea] transition-all hover:bg-[#f2c14e] hover:text-[#17120c]"
              >
                Accept All
              </button>
              <button
                type="button"
                onClick={() => commit(false)}
                className="border border-[#f7f3ea]/25 px-5 py-3 text-[10px] font-black uppercase tracking-[0.2em] text-[#f7f3ea]/80 transition-all hover:border-[#f2c14e] hover:text-[#f2c14e]"
              >
                Reject All
              </button>
              <button
                type="button"
                onClick={() => setShowPrefs(true)}
                className="px-2 py-3 text-[10px] font-black uppercase tracking-[0.2em] text-[#f7f3ea]/55 underline underline-offset-4 transition-colors hover:text-[#f7f3ea]"
              >
                Manage Preferences
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
