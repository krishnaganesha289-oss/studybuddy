import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

const FALLBACK_MODELS = [
  "gemini-3.5-flash",
  "gemini-3.1-flash-lite",
  "gemini-3.5-flash-lite",
  "gemini-3.8-flash",
  "gemini-flash-latest",
];

export async function generateAIContent(prompt: string): Promise<string> {
  let lastError: any = null;

  for (const modelName of FALLBACK_MODELS) {
    try {
      const model = genAI.getGenerativeModel({ model: modelName });
      const result = await model.generateContent(prompt);
      const text = result.response.text();
      if (text) {
        return text;
      }
    } catch (err: any) {
      console.warn(`[Gemini] Model ${modelName} failed (${err?.status || err?.message}), trying next...`);
      lastError = err;
    }
  }

  throw lastError || new Error("All Gemini models failed to respond");
}

// Default export for backwards compatibility
export const geminiFlash = genAI.getGenerativeModel({
  model: "gemini-3.5-flash",
});
