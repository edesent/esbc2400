import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import { church, isDemo, places, siteUrl, weekly } from "@/lib/site";
import "./globals.css";

// The site counts years since 1911; re-render hourly so it rolls over on its own.
export const revalidate = 3600;

// Fonts are self-hosted so the build never depends on reaching Google.
// Barlow Condensed has the tall, heavy capitals of the church's own flyers.
const barlow = localFont({
  src: [
    { path: "../fonts/barlow-600.woff2", weight: "600", style: "normal" },
    { path: "../fonts/barlow-700.woff2", weight: "700", style: "normal" },
    { path: "../fonts/barlow-800.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-barlow",
  display: "swap",
});

const dm = localFont({
  src: [{ path: "../fonts/dm-300-800.woff2", weight: "300 800", style: "normal" }],
  variable: "--font-dm",
  display: "swap",
});

// Italic only: Scripture, so it reads in a different voice.
const newsreader = localFont({
  src: [{ path: "../fonts/newsreader-italic.woff2", weight: "300 700", style: "italic" }],
  variable: "--font-newsreader",
  display: "swap",
});

const description =
  "Eastern Star Missionary Baptist Church in Louisville, Kentucky, since 1911. Pastor Marcus S. Moses. Sunday School 9:30 am, worship 11 am at the Family Life Center, 824 S. 24th Street. We want to see you at the Star!";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${church.name} · Louisville, KY`,
    template: `%s · Eastern Star Baptist Church, Louisville`,
  },
  description,
  openGraph: {
    type: "website",
    siteName: church.name,
    title: `${church.name} · We want to see YOU at the Star!`,
    description,
    images: [{ url: "/og.jpg", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", images: ["/og.jpg"] },
  appleWebApp: { capable: true, title: "Eastern Star", statusBarStyle: "black-translucent" },
  robots: isDemo ? { index: false, follow: false } : undefined,
};

export const viewport: Viewport = {
  themeColor: "#151e42",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Church",
  name: church.name,
  alternateName: "Eastern Star Baptist Church",
  url: siteUrl,
  slogan: church.motto,
  foundingDate: String(church.founded),
  address: {
    "@type": "PostalAddress",
    streetAddress: "824 S 24th St",
    addressLocality: church.city,
    addressRegion: church.stateCode,
    postalCode: church.zip,
    addressCountry: "US",
  },
  geo: { "@type": "GeoCoordinates", latitude: places.flc.geo.lat, longitude: places.flc.geo.lng },
  event: weekly.map((w) => ({ "@type": "Event", name: w.name, description: `${w.day}s at ${w.time}` })),
  sameAs: [church.facebook, church.instagram, church.youtube],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${barlow.variable} ${dm.variable} ${newsreader.variable}`} suppressHydrationWarning>
      <head>
        {/* Scroll reveals only hide content once we know JavaScript is running. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-gold-bright focus:px-4 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Reveal />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
