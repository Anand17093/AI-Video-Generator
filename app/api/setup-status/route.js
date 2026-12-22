import { NextResponse } from "next/server";
import { ConvexHttpClient } from "convex/browser";
import { put } from "@vercel/blob";
import { api } from "@/convex/_generated/api";

export const dynamic = "force-dynamic";
export const maxDuration = 120;

// Temporary: shows which services work. Never returns key values.
export async function GET() {
  const has = (name) => Boolean(process.env[name]);
  const status = {
    gemini: has("GEMINI_API_KEY"),
    deepgram: has("NEXT_PUBLIC_DEEPGRAM_API_KEY"),
    inngestEventKey: has("INNGEST_EVENT_KEY"),
    inngestSigningKey: has("INNGEST_SIGNING_KEY"),
  };

  const convex = new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL);
  // An invalid ID is rejected before any data is read or changed. The error
  // tells us whether the function exists.
  const exists = async (call) => {
    try {
      await call();
      return true;
    } catch (error) {
      return !String(error.message).includes("Could not find public function");
    }
  };
  status.convexCreateVideo = await exists(() => convex.mutation(api.videoData.CreateVideoData, {}));
  status.convexUpdateVideo = await exists(() => convex.mutation(api.videoData.UpdateVideoRecord, {}));
  status.convexGetVideo = await exists(() => convex.query(api.videoData.GetVideoById, {}));
  status.convexListVideos = await exists(() => convex.query(api.videoData.GetUserVidoes, {}));
  status.convexCreateUser = await exists(() => convex.mutation(api.users.CreateNewUser, {}));

  try {
    const { url } = await put("status/check.txt", "ok", {
      access: "public",
      contentType: "text/plain",
      allowOverwrite: true,
    });
    status.storage = (await fetch(url)).ok;
  } catch (error) {
    status.storage = false;
    status.storageError = `${error.name}: ${String(error.message).slice(0, 160)}`;
  }
  status.imageKey = has("POLLINATIONS_API_KEY");
  try {
    const res = await fetch("https://image.pollinations.ai/prompt/a%20red%20kite%20in%20a%20blue%20sky?width=512&height=512&nologo=true");
    status.image = {
      status: res.status,
      type: res.headers.get("content-type"),
      retryAfter: res.headers.get("retry-after"),
      body: res.ok ? undefined : (await res.text()).slice(0, 500),
    };
  } catch (error) {
    status.image = String(error.message);
  }
  return NextResponse.json(status);
}
