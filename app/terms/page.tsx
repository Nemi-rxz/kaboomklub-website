import type { Metadata } from "next";
import Link from "next/link";
import LegalLayout from "@/components/LegalLayout";
import { legalConfig, legalField } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Terms of Service",
  alternates: { canonical: "/terms" },
  description:
    "The terms governing your use of the KaboomKlub website, including acceptable use, editorial submissions, services and intellectual property.",
};

const h2 = "text-xl font-black uppercase tracking-tight text-[#17120c]";

export default function TermsOfServicePage() {
  return (
    <LegalLayout title="Terms of Service" updated={legalConfig.lastUpdated}>
      <section className="space-y-3">
        <h2 className={h2}>1. About These Terms</h2>
        <p>
          These terms govern your use of the {legalConfig.tradingName} website at{" "}
          <Link href="/" className="font-bold underline underline-offset-2">
            {legalConfig.siteUrl.replace(/^https?:\/\//, "")}
          </Link>{" "}
          and the content, features and services made available through it. {legalConfig.operatorNote} By
          accessing or using the website you agree to these terms. If you do not agree, please do not use the
          website.
        </p>
        <p>
          Legal entity: <strong>{legalField(legalConfig.legalEntityName)}</strong>. Registered address:{" "}
          <strong>{legalField(legalConfig.registeredAddress)}</strong>. Registration number:{" "}
          <strong>{legalField(legalConfig.registrationNumber)}</strong>. Country: {legalConfig.country}.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2}>2. Acceptable Use</h2>
        <p>You agree not to:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>use the website in any way that breaches applicable law or regulation;</li>
          <li>
            attempt to gain unauthorised access to the website, its administrative areas, servers or any
            connected systems or networks;
          </li>
          <li>
            interfere with, disrupt or place undue load on the website, or introduce viruses, malware or other
            harmful material;
          </li>
          <li>
            scrape, harvest or systematically extract content or data from the website without our prior
            written permission;
          </li>
          <li>
            submit false, misleading, defamatory, unlawful or infringing content through any form on the
            website.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className={h2}>3. Content and Intellectual Property</h2>
        <p>
          All editorial content, features, artwork, logos, graphics, design and code on the website are owned by
          or licensed to {legalConfig.tradingName} and are protected by applicable intellectual property laws,
          unless otherwise stated. You may share links to our content and quote short extracts with clear
          attribution and a link back to the original page. Any other reproduction, republication or commercial
          use requires our prior written consent.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2}>4. Editorial Submissions</h2>
        <p>
          If you submit material through our submission form or contact us about editorial coverage, you confirm
          that you have the right to share that material and that it does not infringe anyone else&apos;s
          rights. Submission does not guarantee publication or coverage. We may edit, decline or remove
          submitted material at our discretion, and we are not obliged to return or retain it.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2}>5. Services, Advertising and Enquiries</h2>
        <p>
          We may offer services such as content, creative, advertising and partnership packages. Enquiries made
          through our contact and advertising forms are requests for information and do not create a binding
          agreement. Any engagement is subject to a separate written agreement, scope and pricing agreed between
          the parties. Payment terms, where applicable, will be set out in that agreement.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2}>6. Newsletter</h2>
        <p>
          By subscribing to our newsletter you consent to receive our emails. You can unsubscribe at any time
          using the link in any newsletter email, or by asking us to remove you. See our{" "}
          <Link href="/privacy" className="font-bold underline underline-offset-2">
            Privacy Policy
          </Link>{" "}
          for how we handle your information.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2}>7. Third-Party Links and Content</h2>
        <p>
          The website may link to third-party websites, platforms and services. We do not control and are not
          responsible for their content, policies or practices. Following a third-party link is at your own
          risk, and their terms and privacy policies will apply.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2}>8. Disclaimers</h2>
        <p>
          The website and its content are provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo;
          basis. While we aim to be accurate and current, editorial content and opinion pieces are provided for
          general information and do not constitute professional, financial, legal or other advice. We do not
          warrant that the website will be uninterrupted, error-free or free of harmful components.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2}>9. Limitation of Liability</h2>
        <p>
          To the fullest extent permitted by applicable law, {legalConfig.tradingName} shall not be liable for
          any indirect, incidental or consequential loss, or for any loss of data, profits or goodwill, arising
          from your use of, or inability to use, the website. Nothing in these terms excludes or limits
          liability that cannot be excluded or limited under applicable law.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2}>10. Changes to the Website and Terms</h2>
        <p>
          We may change, suspend or discontinue any part of the website, and may update these terms from time to
          time. When we update the terms we will revise the &ldquo;Last updated&rdquo; date above. Continued use
          of the website after changes take effect means you accept the updated terms.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2}>11. Governing Law</h2>
        <p>
          These terms are governed by the laws of {legalConfig.country}, and any dispute will be subject to the
          exclusive jurisdiction of the courts of {legalConfig.country}, unless applicable law provides
          otherwise.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2}>12. Contact</h2>
        <p>
          Questions about these terms? Contact us at{" "}
          <strong>{legalField(legalConfig.privacyEmail)}</strong> or through our{" "}
          <Link href="/contact" className="font-bold underline underline-offset-2">
            contact page
          </Link>
          . See also our{" "}
          <Link href="/privacy" className="font-bold underline underline-offset-2">
            Privacy Policy
          </Link>{" "}
          and{" "}
          <Link href="/cookie-policy" className="font-bold underline underline-offset-2">
            Cookie Policy
          </Link>
          .
        </p>
      </section>
    </LegalLayout>
  );
}
