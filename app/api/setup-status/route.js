import { NextResponse } from "next/server";
import { ConvexHttpClient } from "convex/browser";
import { put } from "@vercel/blob";
import { api } from "@/convex/_generated/api";

export const dynamic = "force-dynamic";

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
  return NextResponse.json(status);
}
