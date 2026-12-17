import type { Metadata, Viewport } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Motion from "@/components/Motion";
import { Bricolage_Grotesque } from "next/font/google";
import "./globals.css";

// Chunky display font for headlines; self-hosted by Next at build time.
const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display", display: "swap" });

export const metadata: Metadata = {
  title: { default: "CafeSites — Websites for cafés, bakeries and coffee roasters", template: "%s — CafeSites" },
  description:
    "CafeSites designs and builds websites for cafés: clear menus, maps that match Google, and booking that works on a phone.",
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
        <div className="progress" aria-hidden="true" />
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Motion />
      </body>
    </html>
  );
}
