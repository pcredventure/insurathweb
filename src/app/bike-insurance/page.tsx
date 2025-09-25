import { BikeInsurancePage } from '@/components/pages/BikeInsurancePage';
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bike Insurance - Expert Guidance & Consultation | Insurath",
  description: "Get expert bike insurance guidance and find the perfect coverage for your two-wheeler. Compare comprehensive and third-party policies from top insurers.",
  keywords: "bike insurance, two wheeler insurance, motorcycle insurance, bike insurance consultation, scooter insurance, bike insurance quotes",
  openGraph: {
    title: "Bike Insurance - Expert Guidance & Consultation | Insurath",
    description: "Get expert bike insurance guidance and find the perfect coverage for your two-wheeler. Compare policies from top insurers.",
  },
};

export default function BikeInsurance() {
  return <BikeInsurancePage />;
}
