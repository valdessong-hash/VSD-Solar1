import React from 'react';
import { Sun, Phone, Mail, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-solar-charcoal text-white pt-16 pb-8">
      {/* Fun Closing Section */}
      <div className="max-w-4xl mx-auto px-4 text-center mb-16 border-b border-gray-700 pb-16">
        <h2 className="font-heading text-3xl font-bold mb-6 text-solar-mint">
          Don’t worry—going solar doesn’t have to feel like buying a timeshare.
        </h2>
        <p className="text-gray-300 text-lg mb-8">
          We make it simple, honest, and… surprisingly enjoyable.
          <br/>
          Your future self will thank you. Your roof will thank you.
          <br/>
          <span className="text-white font-bold">Your bank account will definitely thank you.</span>
        </p>
        
        <div className="bg-white/10 p-8 rounded-3xl backdrop-blur-sm">
           <h3 className="text-2xl font-bold mb-6">Ready to check your quote—or get your personalised solar matches?</h3>
           <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button className="bg-solar-yellow text-solar-charcoal font-bold py-3 px-6 rounded-xl hover:bg-yellow-400 transition">
                🔍 Check My Quote (Free)
              </button>
              <button className="bg-transparent border-2 border-white text-white font-bold py-3 px-6 rounded-xl hover:bg-white hover:text-solar-charcoal transition">
                📞 Book a 15-Min Call
              </button>
              <button className="bg-solar-green text-white font-bold py-3 px-6 rounded-xl hover:bg-green-600 transition">
                📦 Get 3 Tailored Quotes
              </button>
           </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center mb-4">
             <div className="bg-solar-yellow p-1.5 rounded-full mr-2">
              <Sun className="h-5 w-5 text-solar-charcoal" />
            </div>
            <span className="font-heading font-bold text-xl">SolarQuoteChecker™</span>
          </div>
          <p className="text-gray-400 text-sm">
            The Solar Matchmaker that saves homeowners time, money & headaches. 100% Independent.
          </p>
        </div>
        
        <div>
          <h4 className="font-bold mb-4 text-solar-blue">Company</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><a href="#" className="hover:text-white transition">About Us</a></li>
            <li><a href="#" className="hover:text-white transition">Our Installer Network</a></li>
            <li><a href="#" className="hover:text-white transition">Careers</a></li>
            <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-4 text-solar-blue">Resources</h4>
          <ul className="space-y-2 text-sm text-gray-400">
             <li><a href="#" className="hover:text-white transition">Solar Guide 2024</a></li>
             <li><a href="#" className="hover:text-white transition">Battery Storage Calculator</a></li>
             <li><a href="#" className="hover:text-white transition">Government Grants</a></li>
             <li><a href="#" className="hover:text-white transition">FAQs</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-4 text-solar-blue">Contact</h4>
           <ul className="space-y-2 text-sm text-gray-400">
             <li className="flex items-center"><Mail className="h-4 w-4 mr-2" /> hello@solarquotechecker.co.uk</li>
             <li className="flex items-center"><Phone className="h-4 w-4 mr-2" /> 0800 123 4567</li>
             <li className="flex items-center"><MapPin className="h-4 w-4 mr-2" /> London, UK</li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 mt-12 pt-8 border-t border-gray-800 text-center text-gray-500 text-xs">
        &copy; {new Date().getFullYear()} SolarQuoteChecker™. All rights reserved.
      </div>
    </footer>
  );
};
