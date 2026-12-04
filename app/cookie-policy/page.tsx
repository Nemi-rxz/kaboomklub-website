import type { Metadata } from "next";
import Link from "next/link";
import LegalLayout from "@/components/LegalLayout";
import { legalConfig, legalField } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Cookie Policy",
  alternates: { canonical: "/cookie-policy" },
  description:
    "How KaboomKlub uses cookies and similar technologies, and how you can accept, reject, manage or withdraw your consent at any time.",
};

const h2 = "text-xl font-black uppercase tracking-tight text-[#17120c]";

export default function CookiePolicyPage() {
  return (
    <LegalLayout title="Cookie Policy" updated={legalConfig.lastUpdated}>
      <section className="space-y-3">
        <h2 className={h2}>1. What This Policy Covers</h2>
        <p>
          This policy explains how {legalConfig.tradingName} uses cookies and similar technologies (such as
          browser local storage) on this website, and how you can control them.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2}>2. Categories We Use</h2>
        <ul className="list-disc space-y-3 pl-6">
          <li>
            <strong>Strictly necessary.</strong> Required for the website to function securely. These include
            the administrative session cookie (<code>kk_admin_session</code>) used to keep signed-in staff
            authenticated, and security settings. These cannot be switched off.
          </li>
          <li>
            <strong>Preferences.</strong> We store your cookie choice locally in your browser under{" "}
            <code>kk-cookie-consent</code> so we can remember it on your next visit. This does not identify you.
          </li>
          <li>
            <strong>Analytics (optional).</strong> With your consent we use Google Analytics to understand how
            the site is used. Google Analytics may set cookies such as <code>_ga</code> and <code>_gid</code>.
            These are not loaded until you accept or enable analytics.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className={h2}>3. Managing Your Preferences</h2>
        <p>
          When you first visit, a banner lets you <strong>Accept All</strong>, <strong>Reject All</strong>, or{" "}
          <strong>Manage Preferences</strong>. You can change or withdraw your choice at any time using the{" "}
          <strong>&ldquo;Cookie Settings&rdquo;</strong> link in the footer of any page.
        </p>
        <p>
          Rejecting or withdrawing analytics consent stops analytics cookies from being set. It does not affect
          strictly necessary cookies needed to run the site.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2}>4. Third-Party Cookies</h2>
        <p>
          The only optional third-party technology we currently use is Google Analytics, and only when you
          consent. Any cookies it sets are governed by Google&apos;s own privacy and cookie policies.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2}>5. Browser Controls</h2>
        <p>
          Most browsers let you block or delete cookies through their settings. Doing so may affect how parts of
          this website function, including staying signed in to the admin area.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2}>6. Contact</h2>
        <p>
          For questions about this policy, contact us at{" "}
          <strong>{legalField(legalConfig.privacyEmail)}</strong> or via our{" "}
          <Link href="/contact" className="font-bold underline underline-offset-2">
            contact page
          </Link>
          . See also our{" "}
          <Link href="/privacy" className="font-bold underline underline-offset-2">
            Privacy Policy
          </Link>
          .
        </p>
      </section>
    </LegalLayout>
  );
}
