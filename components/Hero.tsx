import React from 'react';
import { CheckCircle2, ShieldCheck, Upload, ArrowRight } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-blue-50 to-white pt-10 pb-16 md:pt-20 md:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <div className="z-10 text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-bold mb-6">
              <span className="flex h-2 w-2 rounded-full bg-yellow-500"></span>
              <span>The Solar Matchmaker</span>
            </div>
            
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-solar-charcoal leading-tight mb-6">
              The UK’s Easiest Way to Find Your <span className="text-solar-blue relative inline-block">
                Perfect Solar Deal
                <svg className="absolute w-full h-3 -bottom-1 left-0 text-solar-yellow opacity-60" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="3" fill="none" />
                </svg>
              </span>
            </h1>
            
            <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0">
              “Are you a homeowner? This simple online check helped a Swindon family avoid a £8,400 mistake—and instantly find a better deal.”
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10">
              <button className="bg-solar-yellow text-solar-charcoal px-8 py-4 rounded-xl font-bold text-lg shadow-lg hover:bg-yellow-400 transition transform hover:-translate-y-1 flex items-center justify-center">
                Start Quote Check
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>
              <button className="bg-white border-2 border-gray-200 text-gray-700 px-8 py-4 rounded-xl font-bold text-lg hover:border-solar-blue hover:text-solar-blue transition flex items-center justify-center">
                <Upload className="mr-2 h-5 w-5" />
                Upload Quote
              </button>
            </div>

            <div className="flex flex-wrap justify-center lg:justify-start gap-4 text-sm font-semibold text-gray-500">
              <span className="flex items-center"><ShieldCheck className="h-5 w-5 text-solar-green mr-1" /> 100% Independent</span>
              <span className="flex items-center"><CheckCircle2 className="h-5 w-5 text-solar-green mr-1" /> No Sales Reps</span>
              <span className="flex items-center"><CheckCircle2 className="h-5 w-5 text-solar-green mr-1" /> Approved Installers Only</span>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative z-0">
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-solar-mint rounded-full opacity-50 blur-3xl"></div>
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-solar-yellow rounded-full opacity-30 blur-3xl"></div>
            
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white transform rotate-2 hover:rotate-0 transition duration-500">
               {/* Using placeholder image as requested by style guide description: Clean, bright, happy family in front of modern home */}
              <img 
                src="https://picsum.photos/seed/solarfamily/800/600" 
                alt="Happy UK family in front of home with solar panels" 
                className="w-full h-auto object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md p-4 rounded-xl shadow-lg">
                <div className="flex items-center space-x-3">
                  <div className="bg-green-100 p-2 rounded-full">
                    <CheckCircle2 className="h-6 w-6 text-solar-green" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-800">Potential Savings Found</p>
                    <p className="text-solar-green font-bold text-lg">£3,200/year</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
