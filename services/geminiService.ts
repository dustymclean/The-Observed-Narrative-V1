
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateImageNarrative = async (category: string, metadata: any) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate a short, poetic narrative description (20 words max) for a ${category} photograph. Technical details: ${JSON.stringify(metadata)}. Brand voice: Sophisticated, observant, storytelling-focused.`,
      config: {
        thinkingConfig: { thinkingBudget: 0 }
      }
    });
    return response.text;
  } catch (error) {
    console.error("AI Narrative Error:", error);
    return "The observed moment, captured in silence.";
  }
};

export const generateLicenseContract = async (clientName: string, tier: string, imageId: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Draft a professional one-paragraph summary of a photography license for ${clientName} for image #${imageId} at the ${tier} tier. Mention that Will Grigsby retains copyright but grants specific usage rights.`,
      config: {
        thinkingConfig: { thinkingBudget: 0 }
      }
    });
    return response.text;
  } catch (error) {
    return "Standard license agreement terms apply.";
  }
};
