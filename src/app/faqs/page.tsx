import { Metadata } from 'next';
import { FAQsPage } from '@/components/pages/FAQsPage';

export const metadata: Metadata = {
  title: 'FAQs - Frequently Asked Questions | Insurath',
  description: 'Find answers to common questions about insurance, claims, policies, and more. Get help with your insurance queries from our comprehensive FAQ section.',
  keywords: 'insurance faq, frequently asked questions, insurance help, claims faq, policy questions',
  openGraph: {
    title: 'FAQs - Frequently Asked Questions | Insurath',
    description: 'Find answers to common questions about insurance, claims, policies, and more.',
    url: 'https://insurath.com/faqs',
  },
  alternates: {
    canonical: '/faqs',
  },
};

export default function FAQs() {
  return <FAQsPage />;
}
