import React from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MarketTicker } from './components/MarketTicker';
import { PhilosophyAndPaths } from './components/PhilosophyAndPaths';
import { ResultsAndProof } from './components/ResultsAndProof';
import { FaqAndContact } from './components/FaqAndContact';
import { FooterAndConcierge } from './components/FooterAndConcierge';

export const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#05070E] text-[#F1F5FF]">
      <Navbar />
      <main>
        <HeroSection />
        <MarketTicker />
        <PhilosophyAndPaths />
        <ResultsAndProof />
        <FaqAndContact />
      </main>
      <FooterAndConcierge />
    </div>
  );
};

export default App;
