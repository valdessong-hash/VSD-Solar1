import React from 'react';

export const NewsAdvertorial: React.FC = () => {
  return (
    <section className="bg-white py-16 px-4 sm:px-6 lg:px-8 border-y border-gray-100">
      <div className="max-w-4xl mx-auto">
        <div className="bg-gray-50 p-6 sm:p-10 rounded-2xl shadow-sm border border-gray-200">
          <div className="flex items-center mb-6 text-sm text-gray-500 uppercase tracking-wider font-bold">
            <span className="bg-red-600 text-white px-2 py-0.5 rounded mr-3">News</span>
            <span>Case Study: Swindon</span>
          </div>

          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-gray-900 mb-6 leading-snug">
            “Local Man in Swindon Earns £50–£80/Month From Solar With Zero Money Upfront—Thanks to This Simple Online Check.”
          </h2>

          <div className="flex flex-col md:flex-row gap-8 mb-8">
            <div className="md:w-1/3 flex-shrink-0">
               <div className="rounded-lg overflow-hidden shadow-md">
                 <img src="https://picsum.photos/seed/swindonman/400/300" alt="David from Swindon reviewing solar" className="w-full h-full object-cover" />
                 <div className="bg-gray-800 text-white text-xs p-2 text-center">
                    The Solar Check That Exposed a Huge Pricing Mistake.
                 </div>
               </div>
            </div>
            <div className="md:w-2/3 prose prose-blue text-gray-600">
              <p className="font-medium text-gray-800 text-lg mb-4">
                Meet David, a homeowner in Swindon.
              </p>
              <p className="mb-4">
                He’d been thinking about solar for months—but every company he spoke to told him something different. One quote had cheap panels disguised as “premium”. Another included an inverter that would never support the battery he wanted.
              </p>
              <p className="mb-4">
                He had no clue who to trust. Then he found <span className="font-bold text-solar-charcoal">SolarQuoteChecker™</span>.
              </p>
              <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-solar-blue mb-4">
                <p className="font-bold text-solar-blue mb-2">Within 20 minutes he learned:</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>His quote was £4,300 overpriced</li>
                  <li>The installer used Grade C panels sold as “high-efficiency”</li>
                  <li>The system would generate £100 less per month than promised</li>
                </ul>
              </div>
              <p className="italic text-gray-500 mb-4">
                “I nearly fell for a terrible deal. These guys saved me thousands and made everything dead simple. I honestly wish I’d found them sooner.” — David
              </p>
              <a href="#analyze" className="inline-block text-solar-blue font-bold hover:underline">
                👉 Try the same online check—free. No pressure. No salespeople.
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
