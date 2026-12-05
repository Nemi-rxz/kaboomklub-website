import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";
import OrganizationLd from "@/components/seo/OrganizationLd";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import CookieConsent from "@/components/CookieConsent";
import { getSiteSettings, canonicalBaseUrl } from "@/lib/posts";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "KaboomKlub — African Music, Culture, Business & Entertainment",
    template: "%s | KaboomKlub",
  },
  description:
    "Discover the music, people, ideas and stories shaping Africa's culture and creative economy. KaboomKlub covers African music, Afrobeats, entertainment, culture, and business.",
  metadataBase: new URL("https://www.kaboomklub.com"),
  verification: {
    google: "BnuE64nyAG38d6ifU96jJzv28TyPfu0kPbnL6FxMXHE",
  },
  applicationName: "KaboomKlub",
  authors: [{ name: "KaboomKlub" }],
  creator: "KaboomKlub",
  publisher: "KaboomKlub",
  formatDetection: { telephone: false, email: false, address: false },
  icons: {
    icon: [{ url: "/kaboomklub-icon.jpg", type: "image/jpeg" }],
    shortcut: [{ url: "/kaboomklub-icon.jpg", type: "image/jpeg" }],
    apple: [{ url: "/kaboomklub-icon.jpg", type: "image/jpeg" }],
  },
  openGraph: {
    siteName: "KaboomKlub",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/kaboomklub-icon.jpg",
        width: 828,
        height: 828,
        alt: "KaboomKlub — African Music, Culture, Business & Entertainment",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@kaboomklub",
    images: ["/kaboomklub-icon.jpg"],
  },
  keywords: [
    "African music",
    "Afrobeats",
    "Nigerian music",
    "African entertainment",
    "African culture",
    "music business",
    "artist discovery",
    "Kaboomklub",
  ],
};

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

async function OrgLd() {
  let settings: Awaited<ReturnType<typeof getSiteSettings>> = null;
  try {
    settings = await getSiteSettings();
  } catch (_) {
    settings = null;
  }

  const siteUrl = canonicalBaseUrl(settings?.siteUrl);

  const s = settings as Record<string, any> | null;
  const socialCandidates = s
    ? [s.instagram, s.tiktok, s.twitter, s.youtube, s.spotify, s.facebook]
    : [];
  const socialLinks = socialCandidates.filter(
    (u): u is string => Boolean(typeof u === "string" && u.trim().startsWith("http"))
  );

  const logoUrl =
    s && typeof s.logoUrl === "string" && s.logoUrl.trim().length > 0
      ? /^https?:\/\//i.test(s.logoUrl)
        ? s.logoUrl
        : `${siteUrl.replace(/\/$/, "")}${s.logoUrl.startsWith("/") ? "" : "/"}${s.logoUrl}`
      : undefined;

  return (
    <OrganizationLd
      siteName="KaboomKlub"
      siteUrl={siteUrl}
      logo={logoUrl}
      description={metadata.description as string | undefined}
      socialLinks={socialLinks}
    />
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`h-full antialiased ${inter.variable}`}>
      <head>
        <Suspense fallback={null}>
          <OrgLd />
        </Suspense>
      </head>
      <body className="min-h-full bg-[#f7f3ea] text-[#17120c]">
        <Suspense fallback={<div className="min-h-screen bg-[#f7f3ea]" />}>{children}</Suspense>
        <GoogleAnalytics measurementId={GA_MEASUREMENT_ID} />
        <CookieConsent />
      </body>
    </html>
  );
}
