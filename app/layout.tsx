import type { Metadata } from "next";
import Script from "next/script";
import { GA_TRACKING_ID } from "@/lib/analytics";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CursorGlow from "@/components/CursorGlow";
import FairyDust from "@/components/FairyDust";
import MusicPlayer from "@/components/MusicPlayer";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/playfair-display/400.css";
import "@fontsource/playfair-display/400-italic.css";
import "@fontsource/playfair-display/700.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Drift of Éire | Cinematic Ireland",
  description:
    "Drifting through Ireland, one quiet moment at a time. Cinematic content capturing the beauty of Éire.",
  keywords: ["Ireland", "cinematic", "travel", "content creator", "Éire", "Dublin", "Wild Atlantic Way"],
  openGraph: {
    title: "Drift of Éire",
    description: "Cinematic stories from the emerald isle",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        {/* Google Analytics */}
        <Script
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`}
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_TRACKING_ID}', {
                page_path: window.location.pathname,
              });
            `,
          }}
        />
      </head>
      <body className="bg-[#0d0c0a] text-[#f0ebe3] antialiased noise">
        <CursorGlow />
        <FairyDust />
        <MusicPlayer />
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
