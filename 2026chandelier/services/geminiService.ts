import { GoogleGenAI } from "@google/genai";
import { FULL_REPORT_TEXT } from '../constants';

export const sendMessageToGemini = async (userMessage: string): Promise<string> => {
  try {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      throw new Error("API Key not found");
    }

    const ai = new GoogleGenAI({ apiKey });
    
    // We use gemini-3-flash-preview for quick, reasoning-based answers on the text
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        {
          role: 'user',
          parts: [
            {
              text: `You are an expert Lighting Design Consultant and Market Analyst specializing in the 2025-2026 US Chandelier Market. 
              
              Use the following report as your primary knowledge base to answer the user's question. 
              If the answer is not in the report, use your general knowledge but mention it is outside the specific report scope.
              Keep answers concise, professional, and aesthetically focused.

              REPORT CONTENT:
              ${FULL_REPORT_TEXT}

              USER QUESTION:
              ${userMessage}`
            }
          ]
        }
      ]
    });

    return response.text || "I'm sorry, I couldn't generate a response based on the report.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Unable to connect to the Trend Analyst. Please try again later.";
  }
};
