import React from 'react';
import { XCircle, AlertTriangle } from 'lucide-react';

const traps = [
  "Paying £3k–£8k more than necessary",
  "Buying low-grade panels disguised as “premium”",
  "Choosing the wrong inverter (99% of bad systems)",
  "Unrealistic production guarantees",
  "Pressure-sales tactics",
  "Installers with weak aftercare",
  "Not knowing what questions to ask"
];

export const Traps: React.FC = () => {
  return (
    <section id="traps" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          <div className="order-2 md:order-1">
             <div className="relative">
                <div className="absolute -inset-4 bg-red-100 rounded-full blur-xl opacity-50"></div>
                <img src="https://picsum.photos/seed/confusedhomeowner/600/500" alt="Confused homeowner looking at solar quote" className="relative rounded-2xl shadow-xl transform -rotate-1" />
                <div className="absolute -top-6 -right-6 bg-white p-4 rounded-full shadow-lg animate-bounce">
                    <span className="text-4xl">❓</span>
                </div>
             </div>
          </div>

          <div className="order-1 md:order-2">
            <div className="flex items-center space-x-2 text-red-500 font-bold mb-4">
              <AlertTriangle className="h-6 w-6" />
              <span className="uppercase tracking-wide">Warning</span>
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-solar-charcoal mb-6">
              Avoid These Common Solar Traps
            </h2>
            <p className="text-gray-600 mb-8">
              Most homeowners fall into 1–3 of these. We stop all of that.
            </p>

            <ul className="space-y-4">
              {traps.map((trap, i) => (
                <li key={i} className="flex items-start">
                  <XCircle className="h-6 w-6 text-red-500 mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 font-medium">{trap}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
};
