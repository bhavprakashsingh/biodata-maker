import { GoogleGenAI } from "@google/genai";
import { BiodataState } from "../types";

const getGeminiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.warn("Gemini API Key is missing.");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const generateBioSummary = async (data: BiodataState): Promise<string> => {
  const ai = getGeminiClient();
  if (!ai) return "";

  try {
    const prompt = `
      Based on the following marriage biodata details, write a short, polite, and professional "About Me" summary (max 60 words) suitable for a matrimonial profile.
      Focus on personality, career, and family background.

      Name: ${data.personal.name}
      Education: ${data.personal.education}
      Occupation: ${data.personal.occupation}
      Family: Father is ${data.family.fatherOccupation}, Mother is ${data.family.motherOccupation}.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });

    return response.text || "";
  } catch (error) {
    console.error("Error generating summary:", error);
    return "";
  }
};