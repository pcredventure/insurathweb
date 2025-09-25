import { TravelInsurancePage } from '@/components/pages/TravelInsurancePage';
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Travel Insurance - Expert Guidance & Consultation | Insurath",
  description: "Get expert travel insurance guidance and find the perfect coverage for your trips. Compare domestic and international travel insurance policies from top insurers.",
  keywords: "travel insurance, international travel insurance, domestic travel insurance, travel insurance consultation, trip insurance, travel protection",
  openGraph: {
    title: "Travel Insurance - Expert Guidance & Consultation | Insurath",
    description: "Get expert travel insurance guidance and find the perfect coverage for your trips. Compare policies from top insurers.",
  },
};

export default function TravelInsurance() {
  return <TravelInsurancePage />;
}
