import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { Providers } from "@/components/providers";

// @ts-expect-error CSS side-effect imports are handled by Next.js.
import "./globals.css";

const SITE_URL = "https://www.physioconnect.online";
const SITE_NAME = "PhysioConnect";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  applicationName: SITE_NAME,

  title: {
    default: "Home Physiotherapy in West Bengal | PhysioConnect",
    template: "%s | PhysioConnect",
  },

  description:
    "Explore personalised home physiotherapy with PhysioConnect. Connect with verified physiotherapists for orthopaedic, neurological, post-surgery and sports injury care across West Bengal.",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: SITE_NAME,

    title: "PhysioConnect | Home Physiotherapy in West Bengal",

    description:
      "Personalised physiotherapy at home. Discover our specialties, meet our care approach and join the PhysioConnect early-access list.",

    images: [
      {
        url: "/images/og-cover.jpg",
        width: 1200,
        height: 630,
        alt: "PhysioConnect - Personalised Home Physiotherapy",
        type: "image/jpeg",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "PhysioConnect | Home Physiotherapy in West Bengal",

    description:
      "Discover personalised home physiotherapy with PhysioConnect. Join our early-access list.",

    images: [
      {
        url: "/images/og-cover.jpg",
        alt: "PhysioConnect - Home Physiotherapy",
      },
    ],
  },

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  icons: {
    icon: [
      {
        url: "/favicon.svg",
        type: "image/svg+xml",
      },
    ],
  },

  category: "health",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",

  themeColor: [
    {
      media: "(prefers-color-scheme: light)",
      color: "#087F70",
    },
    {
      media: "(prefers-color-scheme: dark)",
      color: "#0B1715",
    },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <body className={`${inter.variable} ${jakarta.variable}`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
