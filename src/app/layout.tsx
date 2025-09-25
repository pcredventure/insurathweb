import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Insurath - Expert Insurance Guidance & Consultation | Compare & Save",
  description: "Get expert insurance guidance and find the perfect coverage for your needs. Compare policies from 25+ top insurance companies. Health, Life, Car, Bike, Travel & Business Insurance consultation.",
  keywords: "insurance, health insurance, life insurance, car insurance, bike insurance, travel insurance, business insurance, insurance consultation, compare insurance, insurance quotes",
  authors: [{ name: "Insurath Team" }],
  creator: "Insurath",
  publisher: "Insurath",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://insurath.com",
    title: "Insurath - Expert Insurance Guidance & Consultation",
    description: "Get expert insurance guidance and find the perfect coverage for your needs. Compare policies from 25+ top insurance companies.",
    siteName: "Insurath",
  },
  twitter: {
    card: "summary_large_image",
    title: "Insurath - Expert Insurance Guidance & Consultation",
    description: "Get expert insurance guidance and find the perfect coverage for your needs. Compare policies from 25+ top insurance companies.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
