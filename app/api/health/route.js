import { NextResponse } from "next/server";
import { healthCheck } from "@/lib/healthCheck";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

// Returns 503 if anything the app needs is down.
export async function GET() {
  const result = await healthCheck();
  return NextResponse.json(result, {
    status: result.status === "ok" ? 200 : 503,
    // Visitors share one result for five minutes.
    headers: { "Cache-Control": result.status === "ok" ? "public, s-maxage=300" : "no-store" },
  });
}
