import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    ok: true,
    service: "openclaw-vercel",
    timestamp: new Date().toISOString(),
  });
}
