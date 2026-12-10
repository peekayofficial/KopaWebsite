import React from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MarketTicker } from './components/MarketTicker';
import { PhilosophyAndPaths } from './components/PhilosophyAndPaths';
import { ResultsAndProof } from './components/ResultsAndProof';
import { FaqAndContact } from './components/FaqAndContact';
import { FooterAndConcierge } from './components/FooterAndConcierge';
import { TradersWindowPage } from './components/TradersWindowPage';
import { AffiliatesWindowPage } from './components/AffiliatesWindowPage';

export const App: React.FC = () => {
  const view =
    typeof window !== 'undefined'
      ? new URLSearchParams(window.location.search).get('view')
      : null;

  if (view === 'traders') {
    return <TradersWindowPage />;
  }

  if (view === 'affiliates') {
    return <AffiliatesWindowPage />;
  }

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
