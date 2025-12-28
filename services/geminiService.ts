import { GoogleGenAI } from "@google/genai";
import { ScriptRequest } from "../types";

const apiKey = process.env.API_KEY || '';

// Initialize Gemini
// Note: In a real production app, you might want to proxy this through a backend 
// to avoid exposing the key, but for this demo environment we use process.env.API_KEY directly.
const ai = new GoogleGenAI({ apiKey });

export const generateMCScript = async (request: ScriptRequest): Promise<string> => {
  if (!apiKey) {
    return "API Key tidak ditemukan. Mohon konfigurasi environment variable API_KEY.";
  }

  try {
    const prompt = `
      Bertindaklah sebagai MC (Master of Ceremonies) profesional kelas dunia.
      Buatlah naskah pembukaan pendek (maksimal 150 kata) untuk sebuah acara dengan detail berikut:
      
      Jenis Acara: ${request.eventType}
      Tone/Gaya: ${request.tone}
      Detail Tambahan: ${request.details}
      
      Gunakan Bahasa Indonesia yang menarik, sesuai dengan tone yang diminta, dan sangat natural. 
      Sertakan sapaan kepada audiens dan intro yang memukau.
      Jangan gunakan markdown formatting seperti bold atau italics, hanya teks plain.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        thinkingConfig: { thinkingBudget: 0 }, // Speed optimization
      }
    });

    return response.text || "Maaf, saya sedang kehabisan kata-kata. Silakan coba lagi.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Terjadi kesalahan saat menghubungi asisten AI saya. Silakan coba lagi nanti.";
  }
};