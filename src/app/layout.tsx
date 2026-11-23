import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { contact, education, person, site } from "@/content/profile";
import { asset } from "@/lib/asset";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MotionProvider from "@/components/motion/MotionProvider";
import Loader from "@/components/motion/Loader";
import Cursor from "@/components/motion/Cursor";
import { introScript } from "@/components/motion/intro";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const interTight = Inter_Tight({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-inter-tight", display: "swap" });
const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  keywords: [
    "Brhampal Singh",
    "marketing",
    "business development",
    "brand management",
    "product marketing",
    "Integrated BBA MBA",
    "Guru Nanak Dev University",
    "Amritsar",
  ],
  authors: [{ name: person.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    title: site.title,
    description: site.description,
    url: "/",
    locale: "en_IN",
    images: [{ url: asset(person.photo), width: person.photoSize.width, height: person.photoSize.height, alt: person.name }],
  },
  twitter: { card: "summary", title: site.title, description: site.description },
  robots: { index: true, follow: true },
  icons: { icon: asset("/icon.svg") },
};

export const viewport: Viewport = { themeColor: "#0a1022", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: person.name,
  description: person.role,
  url: site.url,
  image: `${site.url}${asset(person.photo)}`,
  email: `mailto:${contact.email}`,
  telephone: contact.phoneHref,
  address: { "@type": "PostalAddress", addressLocality: "Amritsar", addressRegion: "Punjab", addressCountry: "IN" },
  knowsLanguage: contact.languages,
  affiliation: { "@type": "CollegeOrUniversity", name: `${education.institution}, ${education.city}` },
  knowsAbout: ["Marketing", "Brand Management", "Business Development", "Consumer Behaviour", "Market Research"],
  ...(contact.linkedin && { sameAs: [contact.linkedin] }),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${interTight.variable} ${instrument.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <noscript>
          <style>{`[data-loader]{display:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[300] focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:text-midnight"
        >
          Skip to content
        </a>
        <MotionProvider>
          <Loader />
          <Header />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
          <Cursor />
        </MotionProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
