import React, { useState } from 'react';
import { Sparkles, ArrowRight, Loader2, AlertCircle } from 'lucide-react';
import { analyzeSolarQuote } from '../services/geminiService';
import { QuoteAnalysisResult, AnalysisStatus } from '../types';

export const QuoteAnalyzer: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const [status, setStatus] = useState<AnalysisStatus>(AnalysisStatus.IDLE);
  const [result, setResult] = useState<QuoteAnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    if (!inputText.trim()) return;
    setStatus(AnalysisStatus.ANALYZING);
    setError(null);
    setResult(null);

    try {
      const analysis = await analyzeSolarQuote(inputText);
      setResult(analysis);
      setStatus(AnalysisStatus.COMPLETE);
    } catch (err) {
      console.error(err);
      setError("Oops! Something went wrong analyzing that. Make sure you have an API key configured or try again.");
      setStatus(AnalysisStatus.ERROR);
    }
  };

  return (
    <section id="analyze" className="py-20 bg-gradient-to-br from-solar-yellow/20 to-solar-blue/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="bg-solar-charcoal text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
            AI-Powered
          </span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-solar-charcoal mt-4 mb-4">
            Upload Your Quote details. <br/> See If It’s Good or Bad. In Minutes.
          </h2>
          <p className="text-gray-600">
            Our AI-enhanced quote checker analyses price fairness, panel grade, red flags & hidden fees.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
          <div className="p-6 md:p-8">
            {status === AnalysisStatus.IDLE || status === AnalysisStatus.ANALYZING || status === AnalysisStatus.ERROR ? (
              <div className="space-y-4">
                <label className="block text-sm font-medium text-gray-700">
                  Paste your quote details (e.g., "10 panels 400W, 5kW inverter, £8000 total")
                </label>
                <textarea 
                  className="w-full h-40 p-4 rounded-xl border-2 border-gray-200 focus:border-solar-blue focus:ring-0 resize-none transition"
                  placeholder="Paste your quote text here..."
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                ></textarea>
                
                {status === AnalysisStatus.ERROR && (
                   <div className="flex items-center text-red-500 text-sm bg-red-50 p-3 rounded-lg">
                      <AlertCircle className="h-4 w-4 mr-2" />
                      {error}
                   </div>
                )}

                <button 
                  onClick={handleAnalyze}
                  disabled={status === AnalysisStatus.ANALYZING || !inputText.trim()}
                  className="w-full bg-solar-blue text-white font-bold py-4 rounded-xl shadow-lg hover:bg-blue-600 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  {status === AnalysisStatus.ANALYZING ? (
                    <>
                      <Loader2 className="animate-spin mr-2 h-5 w-5" />
                      Analyzing with AI...
                    </>
                  ) : (
                    <>
                      <Sparkles className="mr-2 h-5 w-5" />
                      Analyze My Quote Now
                    </>
                  )}
                </button>
              </div>
            ) : (
              <div className="animate-in fade-in zoom-in duration-300">
                {result && (
                  <div className="space-y-6">
                    <div className="text-center border-b border-gray-100 pb-6">
                      <h3 className="font-heading text-2xl font-bold text-solar-charcoal mb-2">Analysis Result</h3>
                      <p className="text-lg text-solar-blue font-medium">{result.verdict}</p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                      <div className="bg-gray-50 p-4 rounded-xl">
                        <div className="text-xs text-gray-500 uppercase font-bold">Fairness</div>
                        <div className="text-xl font-bold text-gray-800">{result.fairness}</div>
                      </div>
                      <div className="bg-gray-50 p-4 rounded-xl">
                         <div className="text-xs text-gray-500 uppercase font-bold">Panels</div>
                         <div className="text-xl font-bold text-gray-800">{result.panelGrade}</div>
                      </div>
                      <div className="bg-gray-50 p-4 rounded-xl">
                         <div className="text-xs text-gray-500 uppercase font-bold">Battery</div>
                         <div className="text-xl font-bold text-gray-800">{result.batterySuitability}</div>
                      </div>
                    </div>

                    {result.redFlags.length > 0 && (
                      <div className="bg-red-50 p-4 rounded-xl border border-red-100">
                        <h4 className="text-red-800 font-bold mb-2 flex items-center">
                          <AlertCircle className="h-5 w-5 mr-2" />
                          Red Flags Found
                        </h4>
                        <ul className="list-disc list-inside text-red-700 space-y-1">
                          {result.redFlags.map((flag, idx) => (
                            <li key={idx}>{flag}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <button 
                      onClick={() => setStatus(AnalysisStatus.IDLE)}
                      className="w-full border-2 border-gray-200 text-gray-600 font-bold py-3 rounded-xl hover:bg-gray-50 transition"
                    >
                      Check Another Quote
                    </button>
                    
                     <div className="mt-4 text-center">
                        <p className="text-sm text-gray-500 mb-2">Want a better price?</p>
                        <button className="text-solar-green font-bold hover:underline flex items-center justify-center w-full">
                           Get 3 tailored quotes matched to this system <ArrowRight className="h-4 w-4 ml-1" />
                        </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
          <div className="bg-gray-50 px-6 py-4 text-center text-xs text-gray-500">
             Disclaimer: This AI analysis is an estimate based on provided text. Always consult a professional.
          </div>
        </div>
      </div>
    </section>
  );
};
