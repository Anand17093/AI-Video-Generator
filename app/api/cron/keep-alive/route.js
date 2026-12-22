import { NextResponse } from "next/server";
import { healthCheck } from "@/lib/healthCheck";

export const dynamic = "force-dynamic";
export const maxDuration = 180;

const CORTEX_HEALTH_URL = "https://cortex-auth-yed8.onrender.com/api/health";

// Runs daily (see vercel.json). The free databases behind Cortex AI pause
// when unused, and this request makes Cortex use them.
export async function GET() {
  const video = await healthCheck();
  let cortex;
  try {
    // A sleeping server needs about a minute to start.
    const res = await fetch(CORTEX_HEALTH_URL, { cache: "no-store", signal: AbortSignal.timeout(150_000) });
    cortex = await res.json();
  } catch (error) {
    cortex = { status: "unreachable", error: error.message };
  }
  const ok = video.status === "ok" && cortex.status === "ok";
  console[ok ? "log" : "error"]("KEEP-ALIVE", JSON.stringify({ video, cortex }));
  return NextResponse.json({ video, cortex }, { status: ok ? 200 : 503 });
}
