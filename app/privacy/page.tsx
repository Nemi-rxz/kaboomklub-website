import type { Metadata } from "next";
import Link from "next/link";
import LegalLayout from "@/components/LegalLayout";
import { legalConfig, legalField } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Privacy Policy",
  alternates: { canonical: "/privacy" },
  description:
    "How KaboomKlub collects, uses, shares and protects personal information, and the rights available to you.",
};

const h2 = "text-xl font-black uppercase tracking-tight text-[#17120c]";

export default function PrivacyPolicyPage() {
  return (
    <LegalLayout title="Privacy Policy" updated={legalConfig.lastUpdated}>
      <section className="space-y-3">
        <h2 className={h2}>1. Who We Are</h2>
        <p>
          {legalConfig.tradingName} (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;) is an African digital
          media platform covering music, culture, business and entertainment, available at{" "}
          <Link href="/" className="font-bold underline underline-offset-2">
            {legalConfig.siteUrl.replace(/^https?:\/\//, "")}
          </Link>
          . {legalConfig.operatorNote}
        </p>
        <p>
          Legal entity: <strong>{legalField(legalConfig.legalEntityName)}</strong>. Registered address:{" "}
          <strong>{legalField(legalConfig.registeredAddress)}</strong>. Registration number:{" "}
          <strong>{legalField(legalConfig.registrationNumber)}</strong>. Country: {legalConfig.country}.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2}>2. Scope</h2>
        <p>
          This policy explains how we handle personal information when you visit the website, contact us,
          submit material for editorial consideration, or subscribe to our newsletter. It does not apply to
          third-party websites we link to.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2}>3. Information We Collect</h2>
        <p>We collect information you provide directly, including:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <strong>Contact form:</strong> your name, email address, optional phone number, company or artist
            name, selected service, optional budget range, optional timeline, and your project description.
          </li>
          <li>
            <strong>Submission form:</strong> your name, artist or company name, email address, submission
            type, title or subject, description, and any links you include.
          </li>
          <li>
            <strong>Newsletter:</strong> your first name and email address, along with subscription status.
          </li>
        </ul>
        <p>
          We only collect analytics information if you give consent through our cookie banner. Analytics data
          is collected by Google Analytics with IP anonymisation enabled and helps us understand how the site
          is used. If you do not consent, analytics scripts are not loaded.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2}>4. How We Use Information</h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>To respond to enquiries and provide requested services or proposals.</li>
          <li>To review and, where appropriate, publish or act on editorial submissions.</li>
          <li>To send the newsletter you have asked to receive.</li>
          <li>To operate, secure and improve the website and our content.</li>
          <li>To comply with legal obligations.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className={h2}>5. Lawful Bases</h2>
        <p>
          Where applicable data-protection law (including the Nigeria Data Protection Act 2023) requires a
          lawful basis, we rely on: your <strong>consent</strong> (for example analytics and newsletter
          subscriptions), our <strong>legitimate interests</strong> in operating and improving the platform,
          and <strong>performance of a contract</strong> or steps you request before entering one (for example
          responding to a service enquiry).
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2}>6. How We Share Information</h2>
        <p>
          We do not sell your personal information. We share it only with service providers (processors) that
          help us run the platform, and only as needed:
        </p>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <strong>Hosting:</strong> our website is hosted and served by Vercel.
          </li>
          <li>
            <strong>Database:</strong> submissions, enquiries and newsletter records are stored in a managed
            MongoDB Atlas database.
          </li>
          <li>
            <strong>Media storage / CDN:</strong> images and media are stored and delivered by Cloudinary.
          </li>
          <li>
            <strong>Analytics:</strong> Google Analytics (only if you consent) — Google may process usage data
            as an independent controller under its own terms.
          </li>
        </ul>
        <p>
          Some processors may store or process information outside your country. Where that happens, we rely on
          appropriate safeguards offered by those providers.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2}>7. Retention</h2>
        <p>
          We keep enquiries and submissions for as long as needed to handle them and for a reasonable period
          afterwards for records, after which they are deleted or anonymised. Newsletter data is kept until you
          unsubscribe or ask us to delete it.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2}>8. Your Rights</h2>
        <p>
          Subject to applicable law, you may request access to your personal information, ask us to correct or
          delete it, restrict or object to certain processing, request portability, and withdraw consent at any
          time. You may also lodge a complaint with the {legalConfig.supervisoryAuthority}. To exercise these
          rights, contact us using the details below.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2}>9. Security</h2>
        <p>
          We use technical and organisational measures appropriate to the risk, including encrypted connections
          (HTTPS), access controls on administrative functions, and restriction of access to personal data to
          those who need it. No method of transmission or storage is completely secure.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2}>10. Children</h2>
        <p>
          The website is intended for a general audience and is not directed at children below the age required
          to consent to data processing in your jurisdiction. We do not knowingly collect their personal
          information.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2}>11. Changes</h2>
        <p>
          We may update this policy from time to time. When we do, we will revise the &ldquo;Last
          updated&rdquo; date above.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2}>12. Contact</h2>
        <p>
          For privacy questions or to exercise your rights, contact us at{" "}
          <strong>{legalField(legalConfig.privacyEmail)}</strong> or through our{" "}
          <Link href="/contact" className="font-bold underline underline-offset-2">
            contact page
          </Link>
          .
        </p>
      </section>
    </LegalLayout>
  );
}
