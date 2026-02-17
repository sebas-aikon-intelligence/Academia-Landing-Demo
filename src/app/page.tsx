import Hero from '@/components/Hero';
import Audience from '@/components/Audience';
import Benefits from '@/components/Benefits';
import HowItWorks from '@/components/HowItWorks';
import Testimonials from '@/components/Testimonials';
import FAQ from '@/components/FAQ';
import CTAFinal from '@/components/CTAFinal';

export default function Home() {
  return (
    <>
      <Hero />
      <Audience />
      <Benefits />
      <HowItWorks />
      <Testimonials />
      <FAQ />
      <CTAFinal />
    </>
  );
}
