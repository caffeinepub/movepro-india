import { SiteHeader } from './components/landing/SiteHeader';
import { HeroSection } from './components/landing/HeroSection';
import { ServicesSection } from './components/landing/ServicesSection';
import { WhyChooseUsSection } from './components/landing/WhyChooseUsSection';
import { TestimonialsSection } from './components/landing/TestimonialsSection';
import { QuoteSection } from './components/landing/QuoteSection';
import { SiteFooter } from './components/landing/SiteFooter';

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-1">
        <HeroSection />
        <ServicesSection />
        <WhyChooseUsSection />
        <TestimonialsSection />
        <QuoteSection />
      </main>
      <SiteFooter />
    </div>
  );
}

export default App;
