import React, { useState } from 'react';
import { Menu, X, Sun } from 'lucide-react';

export const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => window.scrollTo(0, 0)}>
            <div className="bg-solar-yellow p-2 rounded-full mr-2">
              <Sun className="h-6 w-6 text-solar-charcoal" />
            </div>
            <span className="font-heading font-bold text-xl tracking-tight">SolarQuoteChecker™</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#how-it-works" className="text-gray-600 hover:text-solar-blue font-medium transition">How It Works</a>
            <a href="#traps" className="text-gray-600 hover:text-solar-blue font-medium transition">Common Traps</a>
            <a href="#analyze" className="text-gray-600 hover:text-solar-blue font-medium transition">Analyze Quote</a>
            <button className="bg-solar-green text-white px-6 py-2.5 rounded-full font-bold shadow-lg hover:bg-green-700 transition transform hover:-translate-y-0.5">
              Check My Quote
            </button>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600 hover:text-gray-900 focus:outline-none">
              {isOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-100">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#how-it-works" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-solar-blue hover:bg-gray-50">How It Works</a>
            <a href="#traps" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-solar-blue hover:bg-gray-50">Common Traps</a>
            <a href="#analyze" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-solar-blue hover:bg-gray-50">Analyze Quote</a>
            <button className="w-full mt-4 bg-solar-green text-white px-6 py-3 rounded-xl font-bold shadow-md">
              Check My Quote
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};
