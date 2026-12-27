import type { Metadata } from "next";
import "@fontsource/anton/latin-400.css";
import "@fontsource/ibm-plex-sans/latin-400.css";
import "@fontsource/ibm-plex-sans/latin-500.css";
import "@fontsource/ibm-plex-sans/latin-600.css";
import "@fontsource/source-serif-4/latin-300-italic.css";
import "./globals.css";
import "./logo.css";
import Motion from "@/components/Motion";
import SiteHeader from "@/components/SiteHeader";
import { site } from "@/lib/content";
import { introScript } from "@/lib/intro";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}, Software Engineer and UX Designer`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { type: "website", siteName: site.name },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body id="top">
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        <Motion />
        {children}
      </body>
    </html>
  );
}
