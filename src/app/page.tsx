import { Hero } from '@/components/sections/Hero';
import { Stats } from '@/components/sections/Stats';
import { InsuranceProducts } from '@/components/sections/InsuranceProducts';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';
import { Testimonials } from '@/components/sections/Testimonials';
import { Partners } from '@/components/sections/Partners';
import { LeadCapture } from '@/components/sections/LeadCapture';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <Stats />
      <InsuranceProducts />
      <WhyChooseUs />
      <Testimonials />
      <Partners />
      <LeadCapture />
    </div>
  );
}