import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Cursor } from "@/components/fx/Cursor";

export const metadata: Metadata = {
  title: "FitBU — Train Smarter. Beat The Crowd.",
  description:
    "The AI-powered fitness platform built for Bennett University. Live gym occupancy, crowd prediction, QR check-in, workout & nutrition tracking.",
  applicationName: "FitBU",
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, statusBarStyle: "black-translucent", title: "FitBU" },
  icons: { icon: "/icon.svg", apple: "/icon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        {/* Fonts loaded in the browser (not at build time) so the app never
            depends on build-host network access to Google Fonts. */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Kanit:wght@500;600;700&family=Chakra+Petch:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full">
        <div className="aurora" aria-hidden />
        <div className="noise" aria-hidden />
        <Cursor />
        {children}
      </body>
    </html>
  );
}
