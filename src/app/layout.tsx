import type { Metadata, Viewport } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import { contact, education, person, site } from "@/content/profile";
import { asset } from "@/lib/asset";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RevealObserver from "@/components/RevealObserver";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-source-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  keywords: [
    "Brhampal Singh",
    "marketing professional",
    "business development",
    "brand management",
    "product marketing",
    "BBA MBA marketing",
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
    images: [{ url: asset(person.photo), width: 377, height: 490, alt: person.name }],
  },
  twitter: { card: "summary", title: site.title, description: site.description },
  robots: { index: true, follow: true },
  icons: { icon: asset("/icon.svg") },
};

export const viewport: Viewport = { themeColor: "#0b1f3a", width: "device-width", initialScale: 1 };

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
  affiliation: { "@type": "CollegeOrUniversity", name: education.institution },
  knowsAbout: ["Marketing", "Brand Management", "Business Development", "Consumer Behaviour", "Market Research"],
  ...(contact.linkedin && { sameAs: [contact.linkedin] }),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${sourceSerif.variable}`} suppressHydrationWarning>
      <head>
        {/* Enables entrance animations only when JavaScript runs, so content is never hidden without it. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-navy-900 focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">{children}</main>
        <Footer />
        <RevealObserver />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
