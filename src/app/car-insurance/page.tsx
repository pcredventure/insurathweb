import { CarInsurancePage } from '@/components/pages/CarInsurancePage';
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Car Insurance - Expert Guidance & Consultation | Insurath",
  description: "Get expert car insurance guidance and find the perfect coverage for your vehicle. Compare comprehensive and third-party policies from top insurers.",
  keywords: "car insurance, comprehensive car insurance, third party car insurance, car insurance consultation, vehicle insurance, auto insurance",
  openGraph: {
    title: "Car Insurance - Expert Guidance & Consultation | Insurath",
    description: "Get expert car insurance guidance and find the perfect coverage for your vehicle. Compare policies from top insurers.",
  },
};

export default function CarInsurance() {
  return <CarInsurancePage />;
}
