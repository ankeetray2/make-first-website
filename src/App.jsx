import './index.css';

import HeroSection from './sections/HeroSection';
import FeaturesSection from './sections/FeaturesSection';
import MarketAnalyticsSection from './sections/MarketAnalyticsSection';
import HowItWorksSection from './sections/HowItWorksSection';
import TestimonialsSection from './sections/TestimonialsSection';
import FooterSection from './sections/FooterSection';


function App() {
  return (
    <div className="min-h-screen bg-darkBg text-white font-futuristic flex flex-col items-center justify-center relative overflow-x-hidden">
      <div className="absolute inset-0 pointer-events-none z-0 animate-pulse" style={{boxShadow:'0 0 120px 40px #a259ff, 0 0 240px 80px #00dbff'}}></div>
      <main className="w-full max-w-[1920px] mx-auto flex-1 flex flex-col z-10">
        <HeroSection />
        <FeaturesSection />
        <MarketAnalyticsSection />
        <HowItWorksSection />
        <TestimonialsSection />
      </main>
      <FooterSection />
    </div>
  );
}

export default App
