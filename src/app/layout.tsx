import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist, Hanken_Grotesk, Newsreader } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

// Display: variable weight plus the width axis, so titles can sit slightly condensed.
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], axes: ["opsz", "wdth"], variable: "--font-bricolage", display: "swap" });
const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });

// The studio band (same on every design and the showcase).
const newsreader = Newsreader({ subsets: ["latin"], variable: "--font-newsreader", display: "swap" });
const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken", display: "swap" });

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  // Private invitation: keep it out of search engines.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#fbfcfd",
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${bricolage.variable} ${geist.variable} ${newsreader.variable} ${hanken.variable} scroll-locked`}>
      <body>
        {children}
      </body>
    </html>
  );
}
