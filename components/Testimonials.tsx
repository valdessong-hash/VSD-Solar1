import React from 'react';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: "Alex D.",
    text: "I spoke to 5 installers and still had no idea what I was looking at. These guys explained everything in plain English.",
    img: "https://picsum.photos/seed/alexd/100/100"
  },
  {
    name: "Claire R.",
    text: "They found me a better system, £3,200 cheaper, with higher-grade panels.",
    img: "https://picsum.photos/seed/clairer/100/100"
  },
  {
    name: "Mark S.",
    text: "I didn’t want 6 sales reps in my house. This was so much easier.",
    img: "https://picsum.photos/seed/marks/100/100"
  }
];

export const Testimonials: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-heading text-3xl font-bold text-center text-solar-charcoal mb-16">
          Homeowners ❤️ SolarQuoteChecker™
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 flex flex-col items-center text-center hover:-translate-y-1 transition duration-300">
              <div className="w-16 h-16 rounded-full overflow-hidden mb-4 border-2 border-solar-yellow p-0.5">
                <img src={t.img} alt={t.name} className="w-full h-full object-cover rounded-full" />
              </div>
              <div className="flex space-x-1 text-solar-yellow mb-4">
                {[...Array(5)].map((_, idx) => <Star key={idx} className="h-4 w-4 fill-current" />)}
              </div>
              <p className="text-gray-600 italic mb-6 flex-grow">"{t.text}"</p>
              <p className="font-bold text-solar-charcoal">{t.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
