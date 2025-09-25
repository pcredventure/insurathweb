import { LifeInsurancePage } from '@/components/pages/LifeInsurancePage';
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Life Insurance - Expert Guidance & Consultation | Insurath",
  description: "Get expert life insurance guidance and find the perfect coverage for your family. Compare policies from top insurers. Term life, whole life, and endowment plans available.",
  keywords: "life insurance, term life insurance, whole life insurance, endowment plans, life insurance consultation, family protection, life insurance quotes",
  openGraph: {
    title: "Life Insurance - Expert Guidance & Consultation | Insurath",
    description: "Get expert life insurance guidance and find the perfect coverage for your family. Compare policies from top insurers.",
  },
};

export default function LifeInsurance() {
  return <LifeInsurancePage />;
}
