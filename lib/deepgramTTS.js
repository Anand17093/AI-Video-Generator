import { createClient } from "@deepgram/sdk";

const DEFAULT_VOICE = "aura-2-thalia-en";

// Returns the MP3 as a Buffer. The caller decides where to store it.
export async function generateSpeech(text, voice) {
  const deepgram = createClient(process.env.NEXT_PUBLIC_DEEPGRAM_API_KEY);
  const response = await deepgram.speak.request(
    { text },
    { model: voice?.startsWith("aura-") ? voice : DEFAULT_VOICE, encoding: "mp3" }
  );
  const stream = await response.getStream();
  if (!stream) throw new Error("Deepgram returned no audio stream.");

  const chunks = [];
  for await (const chunk of stream) chunks.push(chunk);
  return Buffer.concat(chunks);
}
