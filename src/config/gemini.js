import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({apiKey:import.meta.env.VITE_GEMINI_API_KEY});

export async function runChat(query) {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: query,
  });
  console.log(response.text);
  return response.text;
}

