import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import Head from "next/head";
import "./globals.css"
import ScrollToTopButton from "@/components/ScrollToTopButton/ScrollToTopButton"
import { Footer } from "@/components/footer"
import Navbar from "@/components/Navbar";
import BrowserProtection from "@/components/BrowserProtection";
import SnowfallEffect from "@/components/SnowfallEffect";


export const metadata: Metadata = {
  metadataBase: new URL("https://emilyagros.com"),

  title: {
    default: "EmilyAgros – Nigeria's Leading Agricultural Marketplace",
    template: "%s | EmilyAgros",
  },

  description:
    "Discover EmilyAgros, Nigeria's digital agricultural marketplace connecting farmers, livestock owners, agricultural businesses, buyers, and sellers. Buy and sell farm produce, livestock, animal feed, veterinary medicines, fruits, vegetables, and agricultural services.",

  keywords: [
    "EmilyAgros",
    "agricultural marketplace Nigeria",
    "online agro marketplace Nigeria",
    "agricultural marketplace",
    "Nigeria agro marketplace",
    "buy and sell farm produce",
    "farm produce marketplace",
    "livestock marketplace Nigeria",
    "buy and sell livestock",
    "animal feed suppliers Nigeria",
    "veterinary medicines Nigeria",
    "agricultural products online",
    "farmers marketplace",
    "agricultural suppliers Nigeria",
    "agricultural business Nigeria",
    "fresh fruits and vegetables",
    "agricultural trading platform",
    "farm equipment and supplies",
    "poultry farming supplies",
    "agricultural services Nigeria",
  ],

  authors: [
    {
      name: "EmilyAgros",
      url: "https://emilyagros.com",
    },
  ],

  creator: "EmilyAgros",
  publisher: "EmilyAgros",

  applicationName: "EmilyAgros",

  category: "Agriculture",

  alternates: {
    canonical: "/",
  },

  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/apple-touch-icon.png",
  },

  openGraph: {
    type: "website",
    locale: "en_NG",
    url: "https://emilyagros.com",
    siteName: "EmilyAgros",
    title: "EmilyAgros – Nigeria's Leading Agricultural Marketplace",
    description:
      "Buy, sell, and connect through Nigeria's digital agricultural marketplace. Discover farm produce, livestock, animal feed, veterinary products, and agricultural services.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "EmilyAgros – Nigeria's Agricultural Marketplace",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "EmilyAgros – Nigeria's Leading Agricultural Marketplace",
    description:
      "Connect with farmers, livestock owners, agricultural businesses, buyers, and sellers across Nigeria.",
    images: ["/og-image.png"],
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
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`w-full font-sans ${GeistSans.variable} ${GeistMono.variable}`}
        cz-shortcut-listen="true" >
        {/* <BrowserProtection /> */}
        <SnowfallEffect />
        <Navbar />
        <main>{children}</main>
        <Footer />
        {/* <Analytics /> */}
        <ScrollToTopButton />
      </body>
    </html>
  )

}
