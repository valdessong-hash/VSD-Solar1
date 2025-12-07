import React from 'react';
import { Zap } from 'lucide-react';

export const Bonus: React.FC = () => {
  return (
    <section className="py-12 bg-solar-charcoal text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-gray-800 to-transparent opacity-50"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex-1">
            <div className="inline-block bg-solar-yellow text-solar-charcoal font-bold px-3 py-1 rounded mb-4">
              Swindon Only Special
            </div>
            <h2 className="font-heading text-3xl font-bold mb-4">
              🎁 Bonus: Free EV Charger
            </h2>
            <p className="text-gray-300 text-lg mb-6">
              Just bought an electric car? We partner with local suppliers to offer a <span className="text-solar-yellow font-bold">FREE home charger</span> when you go solar through us.
            </p>
            <p className="text-sm text-gray-400">
              *This deal alone has saved locals £700–£1,200.
            </p>
          </div>
          <div className="flex-shrink-0 bg-white/10 p-6 rounded-2xl backdrop-blur-sm border border-white/20">
            <Zap className="h-16 w-16 text-solar-yellow mx-auto mb-2" />
            <span className="font-heading font-bold text-xl block text-center">Power Up</span>
          </div>
        </div>
      </div>
    </section>
  );
};
