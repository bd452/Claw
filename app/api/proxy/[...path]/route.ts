import { NextRequest, NextResponse } from "next/server";

const GATEWAY_URL = process.env.OPENCLAW_GATEWAY_URL;
const GATEWAY_TOKEN = process.env.OPENCLAW_GATEWAY_TOKEN;

async function proxyRequest(
  request: NextRequest,
  method: string
): Promise<NextResponse> {
  if (!GATEWAY_URL) {
    return NextResponse.json(
      {
        ok: false,
        error: "Gateway not configured. Set OPENCLAW_GATEWAY_URL environment variable.",
      },
      { status: 503 }
    );
  }

  const url = new URL(request.url);
  const pathSegments = url.pathname.replace(/^\/api\/proxy/, "");
  const targetUrl = `${GATEWAY_URL.replace(/\/$/, "")}${pathSegments}${url.search}`;

  const headers = new Headers();
  
  // Forward relevant headers
  const forwardHeaders = [
    "content-type",
    "accept",
    "x-request-id",
    "x-openclaw-device-id",
  ];
  
  for (const header of forwardHeaders) {
    const value = request.headers.get(header);
    if (value) {
      headers.set(header, value);
    }
  }

  // Add authentication
  if (GATEWAY_TOKEN) {
    headers.set("Authorization", `Bearer ${GATEWAY_TOKEN}`);
  }

  // Forward auth header from client if no server token
  const clientAuth = request.headers.get("authorization");
  if (clientAuth && !GATEWAY_TOKEN) {
    headers.set("Authorization", clientAuth);
  }

  try {
    let body: BodyInit | null = null;
    if (method !== "GET" && method !== "HEAD") {
      body = await request.text();
    }

    const response = await fetch(targetUrl, {
      method,
      headers,
      body,
    });

    const responseHeaders = new Headers();
    
    // Forward response headers
    const responseForwardHeaders = [
      "content-type",
      "x-request-id",
      "cache-control",
    ];
    
    for (const header of responseForwardHeaders) {
      const value = response.headers.get(header);
      if (value) {
        responseHeaders.set(header, value);
      }
    }

    // Add CORS headers
    responseHeaders.set("Access-Control-Allow-Origin", "*");
    responseHeaders.set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    responseHeaders.set("Access-Control-Allow-Headers", "Content-Type, Authorization");

    const responseBody = await response.arrayBuffer();

    return new NextResponse(responseBody, {
      status: response.status,
      statusText: response.statusText,
      headers: responseHeaders,
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      { ok: false, error: `Proxy error: ${errorMessage}` },
      { status: 502 }
    );
  }
}

export async function GET(request: NextRequest) {
  return proxyRequest(request, "GET");
}

export async function POST(request: NextRequest) {
  return proxyRequest(request, "POST");
}

export async function PUT(request: NextRequest) {
  return proxyRequest(request, "PUT");
}

export async function DELETE(request: NextRequest) {
  return proxyRequest(request, "DELETE");
}

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
    },
  });
}
