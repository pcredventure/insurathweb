import { Metadata } from 'next';
import { ContactPage } from '@/components/pages/ContactPage';

export const metadata: Metadata = {
  title: 'Contact Us - Get in Touch | Insurath',
  description: 'Get in touch with our insurance experts. Call us, email us, or visit our office. We\'re here to help you find the perfect insurance coverage.',
  keywords: 'contact insurath, insurance help, customer support, insurance experts, phone number, email',
  openGraph: {
    title: 'Contact Us - Get in Touch | Insurath',
    description: 'Get in touch with our insurance experts. We\'re here to help you find the perfect insurance coverage.',
    url: 'https://insurath.com/contact',
  },
  alternates: {
    canonical: '/contact',
  },
};

export default function Contact() {
  return <ContactPage />;
}
