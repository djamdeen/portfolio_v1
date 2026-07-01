import type React from "react";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import StructuredData from "@/components/structured-data";
import { ErrorBoundary } from "@/components/error-boundary";

const geistSans = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-sans",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-mono",
});

const siteTitle = "Djamal ALIDOU MADOUGOU - Portfolio";
const siteDescription =
  "Portfolio de Djamal ALIDOU MADOUGOU, developpeur passionne par la creation d'applications web efficaces, evolutives et intuitives.";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: siteTitle,
  description: siteDescription,
  keywords: [
    "Djamal ALIDOU MADOUGOU",
    "djamdeen",
    "Portfolio",
    "Developpeur Full Stack",
    "Developpeur React",
    "Developpeur Next.js",
    "Developpeur TypeScript",
    "Developpeur web",
    "Ingenieur logiciel",
    "Application web",
    "Site personnel",
    "Portfolio developpeur",
    "DD Tools",
    "Open Shorter",
    "Open Note",
  ],
  authors: [{ name: "Djamal ALIDOU MADOUGOU" }],
  creator: "Djamal ALIDOU MADOUGOU",
  publisher: "Djamal ALIDOU MADOUGOU",
  generator: "Next.js",
  applicationName: "Portfolio de Djamal ALIDOU MADOUGOU",
  referrer: "origin-when-cross-origin",
  robots: {
    index: true,
    follow: true,
    nocache: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Portfolio de Djamal ALIDOU MADOUGOU",
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: "/facedemo.jpeg",
        width: 1200,
        height: 630,
        alt: "Portfolio de Djamal ALIDOU MADOUGOU",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/facedemo.jpeg"],
  },
  icons: {
    icon: "/facedemo.jpeg",
    shortcut: "/facedemo.jpeg",
    apple: "/facedemo.jpeg",
  },
  category: "technology",
  classification: "Portfolio",
  other: {
    "contact:email": "djamal.madougou@gmail.com",
    "og:image:width": "1200",
    "og:image:height": "630",
    "og:image:type": "image/jpeg",
    "og:image:alt": "Portfolio de Djamal ALIDOU MADOUGOU",
    "og:site_name": "Portfolio de Djamal ALIDOU MADOUGOU",
    "og:locale": "fr_FR",
    "og:type": "website",
    "og:title": siteTitle,
    "og:description": siteDescription,
    "twitter:image:alt": "Portfolio de Djamal ALIDOU MADOUGOU",
    "whatsapp:title": siteTitle,
    "whatsapp:description": siteDescription,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <StructuredData />
      </head>
      <body className="font-sans min-h-dvh bg-grid text-foreground">
        <ErrorBoundary>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <div className="min-h-dvh">{children}</div>
          </ThemeProvider>
        </ErrorBoundary>
      </body>
    </html>
  );
}
