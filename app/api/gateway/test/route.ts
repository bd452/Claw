import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { gatewayUrl, gatewayToken } = body;

    if (!gatewayUrl) {
      return NextResponse.json(
        { ok: false, error: "Gateway URL is required" },
        { status: 400 }
      );
    }

    // Normalize URL
    const normalizedUrl = gatewayUrl.replace(/\/$/, "");
    const healthUrl = `${normalizedUrl}/health`;

    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };

    if (gatewayToken) {
      headers["Authorization"] = `Bearer ${gatewayToken}`;
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    try {
      const response = await fetch(healthUrl, {
        method: "GET",
        headers,
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (response.ok) {
        const data = await response.json().catch(() => ({}));
        return NextResponse.json({
          ok: true,
          gateway: {
            url: normalizedUrl,
            status: "healthy",
            version: data.version || "unknown",
          },
        });
      } else {
        return NextResponse.json(
          {
            ok: false,
            error: `Gateway returned status ${response.status}`,
          },
          { status: 502 }
        );
      }
    } catch (fetchError) {
      clearTimeout(timeoutId);
      const errorMessage = fetchError instanceof Error ? fetchError.message : "Unknown error";
      
      if (errorMessage.includes("abort")) {
        return NextResponse.json(
          { ok: false, error: "Connection timeout - gateway did not respond within 10 seconds" },
          { status: 504 }
        );
      }

      return NextResponse.json(
        { ok: false, error: `Failed to connect to gateway: ${errorMessage}` },
        { status: 502 }
      );
    }
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request" },
      { status: 400 }
    );
  }
}
