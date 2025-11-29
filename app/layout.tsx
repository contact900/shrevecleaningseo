import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingCallButton from "@/components/ui/FloatingCallButton";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { localBusinessSchema, organizationSchema } from "@/lib/schema";

const inter = Inter({ subsets: ["latin"], variable: '--font-inter' });

export const metadata: Metadata = {
  title: {
    default: "Shreve Cleaning - Commercial Cleaning Services in Northwest Arkansas",
    template: "%s | Shreve Cleaning - Northwest Arkansas"
  },
  description: "Professional commercial cleaning services in Northwest Arkansas. Office cleaning, warehouse cleaning, church cleaning, and construction cleanup in Fayetteville, Bentonville, Rogers, and Springdale.",
  keywords: [
    "commercial cleaning Northwest Arkansas",
    "office cleaning Fayetteville",
    "warehouse cleaning Bentonville",
    "commercial janitorial services Rogers",
    "church cleaning Springdale",
    "construction cleanup NWA",
    "commercial cleaning services Arkansas",
    "professional cleaning Bella Vista",
    "janitorial services Siloam Springs"
  ],
  authors: [{ name: "Shreve Cleaning" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://shrevecleaning.com",
    siteName: "Shreve Cleaning",
    title: "Shreve Cleaning - Commercial Cleaning Services in Northwest Arkansas",
    description: "Professional commercial cleaning services in Northwest Arkansas. Office cleaning, warehouse cleaning, church cleaning, and more.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <SchemaMarkup schema={[localBusinessSchema, organizationSchema]} />
      </head>
      <body className={inter.className}>
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <FloatingCallButton />
      </body>
    </html>
  );
}

