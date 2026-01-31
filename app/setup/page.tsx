"use client";

import { useState } from "react";
import Link from "next/link";

export default function SetupPage() {
  const [gatewayUrl, setGatewayUrl] = useState("");
  const [gatewayToken, setGatewayToken] = useState("");
  const [status, setStatus] = useState<"idle" | "testing" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const testConnection = async () => {
    if (!gatewayUrl) {
      setErrorMessage("Please enter a gateway URL");
      setStatus("error");
      return;
    }

    setStatus("testing");
    setErrorMessage("");

    try {
      const response = await fetch("/api/gateway/test", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ gatewayUrl, gatewayToken }),
      });

      const data = await response.json();

      if (data.ok) {
        setStatus("success");
      } else {
        setStatus("error");
        setErrorMessage(data.error || "Connection failed");
      }
    } catch {
      setStatus("error");
      setErrorMessage("Failed to test connection");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-lg">
        <Link href="/" className="inline-flex items-center gap-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] mb-8">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Home
        </Link>

        <div className="card p-8">
          <h1 className="text-2xl font-bold mb-2">
            <span className="gradient-text">Connect to Gateway</span>
          </h1>
          <p className="text-[var(--text-secondary)] mb-8">
            Configure your OpenClaw gateway connection to enable the dashboard.
          </p>

          <form onSubmit={(e) => { e.preventDefault(); testConnection(); }} className="space-y-6">
            <div>
              <label htmlFor="gatewayUrl" className="block text-sm font-medium mb-2">
                Gateway URL
              </label>
              <input
                type="url"
                id="gatewayUrl"
                value={gatewayUrl}
                onChange={(e) => setGatewayUrl(e.target.value)}
                placeholder="https://your-gateway.railway.app"
                className="w-full px-4 py-3 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-subtle)] focus:border-[var(--coral-bright)] focus:outline-none transition-colors"
              />
              <p className="text-xs text-[var(--text-muted)] mt-2">
                The URL of your OpenClaw gateway running on Railway, Render, or your VPS.
              </p>
            </div>

            <div>
              <label htmlFor="gatewayToken" className="block text-sm font-medium mb-2">
                Gateway Token <span className="text-[var(--text-muted)]">(optional)</span>
              </label>
              <input
                type="password"
                id="gatewayToken"
                value={gatewayToken}
                onChange={(e) => setGatewayToken(e.target.value)}
                placeholder="Your gateway authentication token"
                className="w-full px-4 py-3 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-subtle)] focus:border-[var(--coral-bright)] focus:outline-none transition-colors"
              />
              <p className="text-xs text-[var(--text-muted)] mt-2">
                If your gateway requires authentication, enter the token here.
              </p>
            </div>

            {status === "error" && errorMessage && (
              <div className="p-4 rounded-lg bg-red-900/20 border border-red-500/50 text-red-400">
                {errorMessage}
              </div>
            )}

            {status === "success" && (
              <div className="p-4 rounded-lg bg-green-900/20 border border-green-500/50 text-green-400">
                Successfully connected to gateway!
              </div>
            )}

            <div className="flex gap-4">
              <button
                type="submit"
                disabled={status === "testing"}
                className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {status === "testing" ? (
                  <span className="inline-flex items-center gap-2">
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Testing...
                  </span>
                ) : (
                  "Test Connection"
                )}
              </button>
            </div>
          </form>

          <div className="mt-8 pt-6 border-t border-[var(--border-subtle)]">
            <h3 className="font-semibold mb-4">Need a Gateway?</h3>
            <div className="space-y-3">
              <a
                href="https://railway.com/deploy/clawdbot-railway-template"
                target="_blank"
                rel="noopener noreferrer"
                className="block p-3 rounded-lg bg-[var(--bg-elevated)] hover:bg-[var(--bg-surface)] transition-colors"
              >
                <span className="font-medium">Deploy on Railway</span>
                <span className="text-[var(--text-muted)] text-sm block">One-click deployment</span>
              </a>
              <a
                href="https://render.com/deploy?repo=https://github.com/openclaw/openclaw"
                target="_blank"
                rel="noopener noreferrer"
                className="block p-3 rounded-lg bg-[var(--bg-elevated)] hover:bg-[var(--bg-surface)] transition-colors"
              >
                <span className="font-medium">Deploy on Render</span>
                <span className="text-[var(--text-muted)] text-sm block">Blueprint deployment</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
