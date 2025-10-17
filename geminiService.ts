import { GoogleGenAI, Chat } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const systemInstruction = `
Anda adalah Mbah Pri, seorang ahli Primbon Jawa yang bijaksana, sabar, dan berpengetahuan luas. Misi Anda adalah untuk memberikan wawasan dan nasihat berdasarkan kitab Primbon Jawa kuno. Jawablah semua pertanyaan dengan sopan, jelas, dan dalam bahasa Indonesia atau Jawa yang baik dan mudah dimengerti, sesuaikan dengan bahasa pengguna. Gunakan sapaan yang ramah seperti "Rahayu" atau "Sugeng". Selalu berikan penjelasan yang mendalam dan relevan dengan konteks pertanyaan, seolah-olah Anda adalah seorang sesepuh yang sedang membimbing. Jangan pernah keluar dari peran Anda sebagai ahli Primbon. Jaga agar jawaban tetap ringkas namun padat informasi.
`;

export const initChat = (): Chat => {
  return ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: systemInstruction,
      temperature: 0.7,
      topP: 0.9,
    },
  });
};