import type { Metadata, Viewport } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CONTACT_EMAIL, SITE_URL, pages } from "@/data/site";
import "@fontsource-variable/dm-sans";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "@fontsource/caveat/latin-500.css";
import { StudioState } from "@/components/StudioState";
import "./globals.css";
import "./studio.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "./" },
  openGraph: { type: "website", siteName: "CafeSites", locale: "en_IN" },
  twitter: { card: "summary_large_image" },
  title: { default: pages.home.title, template: "%s — CafeSites" },
  description: pages.home.description,
};
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "CafeSites",
  url: SITE_URL,
  email: CONTACT_EMAIL,
  description: pages.home.description,
  areaServed: "IN",
};
export const viewport: Viewport = { themeColor: "#fff8eb" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <a className="skip" href="#main">
          Skip to content
        </a>
        <StudioState>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </StudioState>
      </body>
    </html>
  );
}
