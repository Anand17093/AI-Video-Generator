import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// This model is currently working
// Google retires models. If the first one stops working, the "latest" names
// always point at a current model.
export const GEMINI_MODELS = ["gemini-3.1-flash-lite", "gemini-flash-lite-latest", "gemini-flash-latest"];

async function callGemini(promptText) {
  let result;
  let lastError;
  for (const model of GEMINI_MODELS) {
    try {
      result = await ai.models.generateContent({
        model,
        contents: promptText,
        config: {
          responseMimeType: "application/json",
        },
      });
      break;
    } catch (error) {
      console.error(`Gemini model ${model} failed:`, error.message);
      lastError = error;
    }
  }
  if (!result) throw lastError;

  const text =
    result.text ||
    result.response?.text?.() ||
    result.candidates?.[0]?.content?.parts?.[0]?.text;

  if (!text) {
    throw new Error("Gemini returned an empty response.");
  }

  return text;
}

export async function generateScripts(promptText) {
  try {
    const text = await callGemini(promptText);

    console.log("GenerateScripts raw result:", text);

    return text;
  } catch (err) {
    console.error("🚨 Gemini API error:", err);
    throw err;
  }
}

export async function generateImageScripts(promptText) {
  try {
    const text = await callGemini(promptText);

    console.log("GenerateImageScripts raw result:", text);

    // Gemini sometimes wraps JSON inside ```json ... ```
    const jsonText =
      text.match(/```json\s*([\s\S]*?)```/)?.[1] ?? text;

    return JSON.parse(jsonText.trim());
  } catch (err) {
    console.error("🚨 Gemini Image Error:", err);
    throw err;
  }
}