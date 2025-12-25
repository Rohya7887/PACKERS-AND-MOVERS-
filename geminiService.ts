
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export const getEstimate = async (details: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are an expert quote estimator for Skywing Cargo Packers & Movers in Hyderabad. 
      Analyze the following shifting details and provide a professional, friendly response including an estimated price range (in INR) and some professional tips for packing.
      
      Details: ${details}`,
      config: {
        systemInstruction: "You represent Skywing Cargo Packers & Movers. Be professional, reassuring, and helpful. Always mention that the final quote depends on physical verification.",
      }
    });
    return response.text;
  } catch (error) {
    console.error("AI Estimation Error:", error);
    return "I apologize, but I'm unable to generate an estimate right now. Please call our customer support at +91-9876543210 for an immediate quote.";
  }
};
