import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { ReelStage } from './components/ReelStage';
import { HeroSection } from './components/HeroSection';
import { ProblemSection } from './components/ProblemSection';
import { OfferSection } from './components/OfferSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ProcessSection } from './components/ProcessSection';
import { GuaranteeSection } from './components/GuaranteeSection';
import { FaqSection } from './components/FaqSection';
import { AboutSection } from './components/AboutSection';
import { BookingSection } from './components/BookingSection';
import { Footer } from './components/Footer';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#17191D] text-[#F5F2EB]">
        <Navbar />
        <ReelStage />
        <main>
          <HeroSection />
          <ProblemSection />
          <OfferSection />
          <PortfolioSection />
          <ProcessSection />
          <GuaranteeSection />
          <FaqSection />
          <AboutSection />
          <BookingSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
