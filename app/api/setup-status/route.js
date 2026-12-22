import { NextResponse } from "next/server";
import { ConvexHttpClient } from "convex/browser";
import { api } from "@/convex/_generated/api";

export const dynamic = "force-dynamic";

// Temporary: shows which services are configured. Never returns key values.
export async function GET() {
  const has = (name) => Boolean(process.env[name]);
  const status = {
    gemini: has("GEMINI_API_KEY"),
    deepgram: has("NEXT_PUBLIC_DEEPGRAM_API_KEY"),
    firebase: has("NEXT_PUBLIC_FIREBASE_API_KEY"),
    inngestEventKey: has("INNGEST_EVENT_KEY"),
    inngestSigningKey: has("INNGEST_SIGNING_KEY"),
    convexHost: null,
    convexReachable: false,
    convexFunctionsUpToDate: false,
  };
  try {
    const url = process.env.NEXT_PUBLIC_CONVEX_URL;
    status.convexHost = new URL(url).host;
    const res = await fetch(`${url}/version`, { signal: AbortSignal.timeout(8000) });
    status.convexReachable = res.ok;
    await new ConvexHttpClient(url).mutation(api.videoData.GenerateUploadUrl, {});
    status.convexFunctionsUpToDate = true;
  } catch (error) {
    status.convexError = `${error.name}: ${String(error.message).slice(0, 160)}`;
  }
  return NextResponse.json(status);
}
