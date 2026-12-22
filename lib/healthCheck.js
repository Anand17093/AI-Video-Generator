import { ConvexHttpClient } from "convex/browser";
import { api } from "@/convex/_generated/api";
import { GEMINI_MODELS } from "@/app/configs/AiModel";

const get = async (url, headers) => {
  const res = await fetch(url, { headers, cache: "no-store", signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
};

// Free lookups only, so this costs no AI credits.
const CHECKS = {
  convex: async () => {
    try {
      // An empty request is rejected before any data is read. "Could not
      // find" means the function is missing, any other server reply is fine.
      await new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL).query(api.videoData.GetVideoById, {});
    } catch (error) {
      if (!/ArgumentValidationError|missing the required field|Server Error/i.test(error.message)) throw error;
      if (/Could not find/i.test(error.message)) throw error;
    }
  },
  gemini: () =>
    Promise.any(
      GEMINI_MODELS.map((model) =>
        get(`https://generativelanguage.googleapis.com/v1beta/models/${model}`, {
          "x-goog-api-key": process.env.GEMINI_API_KEY,
        })
      )
    ),
  deepgram: () =>
    get("https://api.deepgram.com/v1/projects", {
      Authorization: `Token ${process.env.NEXT_PUBLIC_DEEPGRAM_API_KEY}`,
    }),
  storage: async () => {
    if (!process.env.BLOB_READ_WRITE_TOKEN) throw new Error("not connected");
  },
  inngest: async () => {
    if (!process.env.INNGEST_EVENT_KEY || !process.env.INNGEST_SIGNING_KEY) throw new Error("keys missing");
  },
};

export async function healthCheck() {
  const services = {};
  await Promise.all(
    Object.entries(CHECKS).map(async ([name, check]) => {
      try {
        await check();
        services[name] = "ok";
      } catch (error) {
        services[name] = "down";
        console.error(`HEALTH ${name}: ${String(error.message).slice(0, 200)}`);
      }
    })
  );
  const ok = Object.values(services).every((s) => s === "ok");
  return { status: ok ? "ok" : "degraded", services };
}
