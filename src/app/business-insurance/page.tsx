import { BusinessInsurancePage } from '@/components/pages/BusinessInsurancePage';
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Business Insurance - Expert Guidance & Consultation | Insurath",
  description: "Get expert business insurance guidance and find the perfect coverage for your company. Compare professional liability, property, and cyber insurance policies.",
  keywords: "business insurance, professional liability insurance, property insurance, cyber insurance, business insurance consultation, commercial insurance",
  openGraph: {
    title: "Business Insurance - Expert Guidance & Consultation | Insurath",
    description: "Get expert business insurance guidance and find the perfect coverage for your company. Compare policies from top insurers.",
  },
};

export default function BusinessInsurance() {
  return <BusinessInsurancePage />;
}
