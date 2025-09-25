import { AboutPage } from '@/components/pages/AboutPage';
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us - Expert Insurance Guidance & Consultation | Insurath",
  description: "Learn about Insurath's mission to provide expert insurance guidance and consultation. Our team of insurance experts helps you find the perfect coverage for your needs.",
  keywords: "about insurath, insurance experts, insurance consultation, insurance guidance, insurance company, team",
  openGraph: {
    title: "About Us - Expert Insurance Guidance & Consultation | Insurath",
    description: "Learn about Insurath's mission to provide expert insurance guidance and consultation.",
  },
};

export default function About() {
  return <AboutPage />;
}