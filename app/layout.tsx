import Script from 'next/script';
// ...keep your existing imports here

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-PR8GFS2K"
          strategy="afterInteractive"
        />
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>
      </head>
      <body>{children}</body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

// Fallback font. Brand fonts (Commuters Sans, Greycliff CF) come from the Adobe kit below.
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-poppins", display: "swap" });

export const metadata: Metadata = {
  title: "Dallimore Trades",
  // Google Ads traffic only: keep every page out of search. Don't also block in robots.txt,
  // or Google can't see this tag.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU" className={poppins.variable}>
      <head>
        {/* Adobe Fonts kit (Dallimore licence): commuters-sans (headlines, subheadlines) + greycliff-cf (body).
            Add go.dallimoretrades.com.au to the kit's allowed domains in Adobe Fonts. */}
        <link rel="preconnect" href="https://use.typekit.net" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://use.typekit.net/udc3paq.css" />
      </head>
      <body>{children}</body>
    </html>
  );
}
