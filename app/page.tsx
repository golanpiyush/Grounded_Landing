import UrgencyBanner from './components/UrgencyBanner';
import Hero from './components/Hero';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import Privacy from './components/Privacy';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <UrgencyBanner />
      <Hero />
      <Features />
      <HowItWorks />
      <Privacy />
      <Testimonials />
      <Pricing />
      <FAQ />
      <Footer />
    </main>
  );
}
