import axios from "axios";
import { RetryAfterError } from "inngest";

// With a key, Pollinations has no waiting time. Without one it allows
// one image every 45 seconds, so the caller spaces requests out.
export const hasImageKey = Boolean(process.env.POLLINATIONS_API_KEY);

export async function generateImage(prompt) {
  const path = encodeURIComponent(prompt);
  const key = process.env.POLLINATIONS_API_KEY;

  const res = await axios.get(
    key
      ? `https://gen.pollinations.ai/image/${path}?model=flux&width=1024&height=1024`
      : `https://image.pollinations.ai/prompt/${path}?width=1024&height=1024&nologo=true`,
    {
      responseType: "arraybuffer",
      timeout: 120_000,
      headers: key ? { Authorization: `Bearer ${key}` } : {},
      validateStatus: () => true,
    }
  );

  if (res.status === 402 || res.status === 429) {
    throw new RetryAfterError(`Image limit reached (${res.status})`, "60s");
  }
  const type = String(res.headers["content-type"] || "");
  if (res.status !== 200 || !type.startsWith("image/")) {
    throw new Error(`Image service returned ${res.status} ${type}`);
  }
  return { data: res.data, type };
}
