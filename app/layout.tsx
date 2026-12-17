import type { Metadata, Viewport } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Motion from "@/components/Motion";
import { Bricolage_Grotesque } from "next/font/google";
import { CONTACT_EMAIL, SITE_URL, WHATSAPP_NUMBER } from "@/data/site";
import "./globals.css";

// Chunky display font for headlines; self-hosted by Next at build time.
const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "./" }, // each page points to its own address
  openGraph: { type: "website", siteName: "CafeSites", locale: "en_IN" },
  twitter: { card: "summary" },
  title: { default: "CafeSites — Websites for cafés, bakeries and coffee roasters", template: "%s — CafeSites" },
  description:
    "CafeSites designs and builds websites for cafés: clear menus, maps that match Google, and booking that works on a phone.",
};
// Business details for Google (organisation info only; no ratings or reviews are claimed).
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "CafeSites",
  url: SITE_URL,
  email: CONTACT_EMAIL,
  description: "Website design and build for cafés, bakeries and coffee roasters.",
  areaServed: "IN",
};
export const viewport: Viewport = { themeColor: "#14100d", viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: the inline script below adds the "js" class before React hydrates
    <html lang="en" className={display.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <div className="progress" aria-hidden="true" />
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <a className="wa" href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
          WhatsApp
        </a>
        <Motion />
      </body>
    </html>
  );
}
