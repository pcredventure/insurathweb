import { Metadata } from 'next';
import { HealthInsurancePage } from '@/components/pages/HealthInsurancePage';

export const metadata: Metadata = {
  title: 'Health Insurance - Comprehensive Medical Coverage | Insurath',
  description: 'Get the best health insurance coverage for you and your family. Compare quotes from top insurers, save up to 40% on premiums, and get cashless treatment at 10,000+ hospitals.',
  keywords: 'health insurance, medical insurance, family health insurance, cashless treatment, health coverage, medical expenses, hospitalization',
  openGraph: {
    title: 'Health Insurance - Comprehensive Medical Coverage | Insurath',
    description: 'Get the best health insurance coverage for you and your family. Compare quotes from top insurers and save up to 40% on premiums.',
    url: 'https://insurath.com/health-insurance',
  },
  alternates: {
    canonical: '/health-insurance',
  },
};

export default function HealthInsurance() {
  return <HealthInsurancePage />;
}
