
import { GoogleGenAI, Type } from "@google/genai";
import { Recommendation } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export async function getMoodRecommendation(mood: string): Promise<Recommendation> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `The user says their mood is: "${mood}". Suggest a coffee or tea drink and a pastry pairing from an upscale cafe. Be creative and warm.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            item: { type: Type.STRING, description: "Name of the suggested drink" },
            reason: { type: Type.STRING, description: "Why this fits their mood" },
            pairing: { type: Type.STRING, description: "A perfect pastry to go with it" }
          },
          required: ["item", "reason", "pairing"]
        }
      }
    });

    return JSON.parse(response.text || "{}");
  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      item: "Signature House Blend",
      reason: "Sometimes the classics are the most comforting when technology fails.",
      pairing: "Classic Butter Croissant"
    };
  }
}

export async function chatWithBarista(message: string, history: {role: string, parts: any[]}[]): Promise<string> {
  const chat = ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: 'You are a charming, knowledgeable head barista at Aura Brew. You are passionate about coffee beans, origin stories, and providing a relaxing atmosphere. Keep answers concise and helpful.',
    }
  });
  
  const response = await chat.sendMessage({ message });
  return response.text || "I'm sorry, I'm currently busy steaming milk. Can you try again?";
}
