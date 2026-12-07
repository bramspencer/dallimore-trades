import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const GTM_ID = "GTM-PR8GFS2K";

// Fallback font. Brand fonts (Commuters Sans, Greycliff CF) come from the Adobe kit below.
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-poppins", display: "swap" });

export const metadata: Metadata = {
  title: "Dallimore Trades",
  // Google Ads traffic only: keep every page out of search. Don't also block in robots.txt,
  // or Google can't see this tag.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0F0C1E" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU" className={poppins.variable}>
      <head>
        {/* Adobe Fonts kit (Dallimore licence): commuters-sans (headlines, subheadlines) + greycliff-cf (body).
            The kit's allowed domains must include every domain the site is served on. */}
        <link rel="preconnect" href="https://use.typekit.net" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://use.typekit.net/udc3paq.css" />
      </head>
      <body>
        {/* Google Tag Manager: Google's standard snippet. The gtm.start/gtm.js event is what
            fires "All Pages" / page-view triggers, including the thank-you page conversions. */}
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
        <noscript>
          <iframe src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`} height="0" width="0" style={{ display: "none", visibility: "hidden" }} title="Google Tag Manager" />
        </noscript>
        {children}
      </body>
    </html>
  );
}
