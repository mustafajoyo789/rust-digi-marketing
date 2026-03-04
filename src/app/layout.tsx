import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "RUST Smartwatch | Forged in Resilience",
    template: "%s | RUST Smartwatch"
  },
  description: "Premium titanium smartwatches built for the extreme. Features 14-day battery life, sapphire crystal, and military-grade durability.",
  keywords: ["smartwatch", "titanium watch", "rugged smartwatch", "tactical watch", "long battery life"],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://rust-smartwatch.com",
    siteName: "RUST Smartwatch",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "RUST Smartwatch",
      },
    ],
  },
  twitter: {
    card: "summary_large_image", // Corrected per documentation standard
    site: "@rustsmartwatch",
    creator: "@rustsmartwatch",
  },
};

import { CartSheet } from "@/components/cart/CartSheet";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground flex flex-col min-h-screen`}
      >
        <Header />
        <main className="flex-grow pt-20"> {/* pt-20 to account for fixed header */}
          {children}
        </main>
        <CartSheet />
        <Footer />
      </body>
    </html>
  );
}
