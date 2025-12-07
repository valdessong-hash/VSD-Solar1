import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { NewsAdvertorial } from './components/NewsAdvertorial';
import { HowItWorks } from './components/HowItWorks';
import { Traps } from './components/Traps';
import { Bonus } from './components/Bonus';
import { QuoteAnalyzer } from './components/QuoteAnalyzer';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="font-sans antialiased text-gray-900 bg-white selection:bg-solar-yellow selection:text-solar-charcoal">
      <Header />
      <Hero />
      <NewsAdvertorial />
      <HowItWorks />
      <Traps />
      <Bonus />
      <QuoteAnalyzer />
      <Testimonials />
      <Footer />
    </div>
  );
}

export default App;
