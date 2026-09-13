import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Cursor from "@/components/Cursor";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  style: ["normal", "italic"],
  axes: ["opsz"],
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600"],
});

const SITE = "https://asquared-events.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "Asquared Events, Events, Training & Experiences that move people",
    template: "%s · Asquared Events",
  },
  description:
    "Asquared Events designs corporate events, leadership offsites, virtual & hybrid productions and behavioural training, from India for audiences worldwide. Founded by Archana Chandrasekar.",
  keywords: [
    "event management India",
    "corporate events",
    "leadership offsites",
    "virtual and hybrid events",
    "POSH training",
    "soft skills training",
    "Archana Chandrasekar",
    "Asquared Events",
  ],
  openGraph: {
    title: "Asquared Events, Events, Training & Experiences that move people",
    description:
      "A boutique events and learning studio crafting gatherings that people remember, corporate, social, virtual and beyond.",
    url: SITE,
    siteName: "Asquared Events",
    type: "website",
    images: [{ url: "/images/Homebg1.jpg", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
  icons: {
    icon: [
      { url: "/images/logo-mark.png", type: "image/png" },
      { url: "/icon.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body className="grain bg-cream text-ink antialiased">
        <Cursor />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
