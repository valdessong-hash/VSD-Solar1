import { GoogleGenAI, Type } from "@google/genai";
import { QuoteAnalysisResult } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const analyzeSolarQuote = async (quoteText: string): Promise<QuoteAnalysisResult> => {
  if (!apiKey) {
    throw new Error("API Key is missing. Please set the API_KEY environment variable.");
  }

  const systemInstruction = `
    You are SolarQuoteChecker™, an expert solar broker in the UK. 
    Your job is to analyze solar panel quotes for homeowners. 
    You look for fairness in price, quality of panels (Tier 1 vs others), inverter quality, and battery sizing.
    You are helpful, direct, and slightly humorous.
    
    Analyze the provided text (which is a solar quote or description) and return a JSON object.
    If the text is too short or doesn't look like a quote, provide a generic "Unable to analyze" response but try your best to give general advice.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: quoteText,
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          fairness: { type: Type.STRING, description: "Assessment of price fairness (e.g., 'Overpriced', 'Fair', 'Bargain')." },
          panelGrade: { type: Type.STRING, description: "Assessment of panel quality." },
          batterySuitability: { type: Type.STRING, description: "Is the battery size appropriate for a typical home?" },
          redFlags: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING },
            description: "List of potential issues or missing info." 
          },
          verdict: { type: Type.STRING, description: "Final fun and friendly summary." }
        },
        required: ["fairness", "panelGrade", "batterySuitability", "redFlags", "verdict"]
      }
    }
  });

  if (response.text) {
    return JSON.parse(response.text) as QuoteAnalysisResult;
  }

  throw new Error("Failed to generate analysis.");
};
