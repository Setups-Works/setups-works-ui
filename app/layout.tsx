import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import type { ReactNode } from "react";
import { Toaster } from "@/components/ui/toast";
import { TooltipProvider } from "@/components/ui/tooltip";
import { site, siteUrl } from "@/lib/site";
import { themeScript } from "@/lib/theme-script";

const sans = Geist({ subsets: ["latin"], variable: "--font-geist" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });
const brand = Instrument_Serif({ subsets: ["latin"], weight: "400", variable: "--font-brand-serif" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${site.name} — design system and React components`, template: `%s — ${site.name}` },
  description: site.description,
  openGraph: { type: "website", siteName: site.name },
};
export const viewport: Viewport = { themeColor: [{ media: "(prefers-color-scheme: light)", color: "#ffffff" }, { media: "(prefers-color-scheme: dark)", color: "#191919" }] }; // design-ok: the browser needs real values here

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // the script below sets the scheme before the first paint, so these attributes differ from the server's
    <html lang="en" className={`${sans.variable} ${mono.variable} ${brand.variable}`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <TooltipProvider>{children}</TooltipProvider>
        <Toaster />
      </body>
    </html>
  );
}
