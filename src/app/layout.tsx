import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";

import Footer from "@/components/shared/Footer";
import Navbar from "@/components/shared/Navbar";
import WhatsappFloat from "@/components/shared/WhatsappFloat";
import { COMPANY } from "@/lib/constants";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://faizinteriorstudio.com"
);

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: `${COMPANY.name} | Luxury Interior Design Studio`,
    template: `%s | ${COMPANY.name}`,
  },
  description:
    "Luxury minimalist interior design studio for premium homes, apartments, villas, boutique hospitality, AI style quizzes, and WhatsApp consultations.",
  keywords: [
    "luxury interior designer Patna",
    "interior design studio",
    "AI interior design quiz",
    "premium home interiors",
    "minimal luxury interiors",
  ],
  openGraph: {
    title: `${COMPANY.name} | Luxury Interior Design Studio`,
    description:
      "Cinematic, minimalist, and premium interior design for modern homes.",
    url: siteUrl,
    siteName: COMPANY.name,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: COMPANY.name,
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${COMPANY.name} | Luxury Interior Design Studio`,
    description:
      "Premium interiors, AI-assisted style direction, and WhatsApp consultation booking.",
  },
  alternates: {
    canonical: siteUrl,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#F7F3EE",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable}`}
    >
      <body>
        <Navbar />
        {children}
        <Footer />
        <WhatsappFloat />
      </body>
    </html>
  );
}
