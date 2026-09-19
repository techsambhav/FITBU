import type { Metadata, Viewport } from "next";
import { Kanit, Chakra_Petch, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Cursor } from "@/components/fx/Cursor";

const kanit = Kanit({
  variable: "--font-kanit",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});
const chakra = Chakra_Petch({
  variable: "--font-chakra",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});
const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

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
    <html
      lang="en"
      className={`${kanit.variable} ${chakra.variable} ${mono.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <div className="aurora" aria-hidden />
        <div className="noise" aria-hidden />
        <Cursor />
        {children}
      </body>
    </html>
  );
}
