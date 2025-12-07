import React from 'react';
import { MessageSquare, Search, Files, UserCheck, Hammer } from 'lucide-react';

const steps = [
  {
    icon: <MessageSquare className="h-8 w-8 text-solar-blue" />,
    title: "1. Tell Us What You Want",
    desc: "Lower bills? Battery? EV charger? Future-proofing? We listen."
  },
  {
    icon: <Search className="h-8 w-8 text-solar-blue" />,
    title: "2. We Hunt Deals",
    desc: "We compare dozens of installers on price, quality, and reputation."
  },
  {
    icon: <Files className="h-8 w-8 text-solar-blue" />,
    title: "3. Get 3–5 Options",
    desc: "All matched to YOU—your home, goals, and budget."
  },
  {
    icon: <UserCheck className="h-8 w-8 text-solar-blue" />,
    title: "4. We Pick the Best",
    desc: "We explain everything clearly. We don’t pressure. We just guide."
  },
  {
    icon: <Hammer className="h-8 w-8 text-solar-blue" />,
    title: "5. Installer Takes Over",
    desc: "They do the survey & install. You relax. 😎"
  }
];

export const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="py-16 md:py-24 bg-solar-grey">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-solar-green font-bold tracking-wider uppercase text-sm">Simple & Fun</span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-solar-charcoal mt-2">
            How We Work
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Think of us as your Solar Broker. You used a broker for your mortgage. Why wouldn’t you use one for a 30-year investment on your roof?
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300 flex flex-col items-center text-center">
              <div className="bg-blue-50 p-4 rounded-full mb-4">
                {step.icon}
              </div>
              <h3 className="font-heading font-bold text-lg mb-2">{step.title}</h3>
              <p className="text-sm text-gray-500">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
