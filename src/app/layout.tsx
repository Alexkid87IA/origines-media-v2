import type { Metadata } from "next";
import { Archivo, Inter_Tight, JetBrains_Mono, Fraunces } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400", "700", "800", "900"],
  variable: "--font-archivo",
  display: "swap",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter-tight",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Origines — Des récits qui ont du sens · Média indépendant",
  description:
    "Origines Media — Média indépendant. Des récits longs, des enquêtes, des portraits, des immersions sur la psychologie, la société, la famille, le voyage, la spiritualité, la carrière, l'art, la santé, la tech et le business.",
  keywords:
    "récits, enquêtes, portraits, immersions, psychologie, société, famille, voyage, spiritualité, carrière, art, santé, tech, business, média indépendant",
  authors: [{ name: "Origines Media" }],
  robots: {
    index: true,
    follow: true,
    "max-snippet": -1,
    "max-image-preview": "large",
    "max-video-preview": -1,
  },
  alternates: {
    canonical: "https://origines.media/",
    languages: {
      "fr-FR": "https://origines.media/",
      "x-default": "https://origines.media/",
    },
  },
  openGraph: {
    type: "website",
    siteName: "Origines Media",
    locale: "fr_FR",
    url: "https://origines.media/",
    title: "Origines — Des récits qui ont du sens",
    description:
      "Média indépendant. Des récits longs, des enquêtes, des portraits, des immersions. Une édition quotidienne qui raconte les origines de ce qui nous concerne.",
    images: [
      {
        url: "https://origines.media/covers/cover-01.jpg",
        secureUrl: "https://origines.media/covers/cover-01.jpg",
        type: "image/jpeg",
        width: 1200,
        height: 630,
        alt: "Origines Media — Des récits qui ont du sens",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@origines_media",
    creator: "@origines_media",
    title: "Origines — Des récits qui ont du sens",
    description:
      "Média indépendant. Des récits longs, enquêtes, portraits et immersions. Édition quotidienne.",
    images: {
      url: "https://origines.media/covers/cover-01.jpg",
      alt: "Origines Media — Édition quotidienne",
    },
  },
  icons: {
    icon: [
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16.png", sizes: "16x16", type: "image/png" },
    ],
  },
  referrer: "strict-origin-when-cross-origin",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${archivo.variable} ${interTight.variable} ${jetbrainsMono.variable} ${fraunces.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
