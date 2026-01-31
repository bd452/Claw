"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface GatewayStatus {
  ok: boolean;
  version?: string;
  uptime?: number;
  channels?: string[];
  error?: string;
}

interface Session {
  id: string;
  name: string;
  channel: string;
  lastActive: string;
}

export default function DashboardPage() {
  const [status, setStatus] = useState<GatewayStatus | null>(null);
  const [sessions, setSessions] = useState<Session[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const response = await fetch("/api/proxy/health");
        if (response.ok) {
          const data = await response.json();
          setStatus({ ok: true, ...data });
          setError(null);
          // Fetch sessions after successful status
          try {
            const sessionsResponse = await fetch("/api/proxy/sessions");
            if (sessionsResponse.ok) {
              const sessionsData = await sessionsResponse.json();
              setSessions(sessionsData.sessions || []);
            }
          } catch {
            // Silently fail for sessions
          }
        } else {
          const data = await response.json().catch(() => ({}));
          setStatus({ ok: false, error: data.error || "Gateway unavailable" });
          setError(data.error || "Gateway unavailable");
        }
      } catch {
        setStatus({ ok: false, error: "Failed to connect to gateway" });
        setError("Failed to connect to gateway");
      } finally {
        setLoading(false);
      }
    };

    fetchStatus();
    const interval = setInterval(fetchStatus, 30000);
    return () => clearInterval(interval);
  }, []);

  const refreshStatus = async () => {
    try {
      const response = await fetch("/api/proxy/health");
      if (response.ok) {
        const data = await response.json();
        setStatus({ ok: true, ...data });
        setError(null);
        // Fetch sessions
        try {
          const sessionsResponse = await fetch("/api/proxy/sessions");
          if (sessionsResponse.ok) {
            const sessionsData = await sessionsResponse.json();
            setSessions(sessionsData.sessions || []);
          }
        } catch {
          // Silently fail for sessions
        }
      } else {
        const data = await response.json().catch(() => ({}));
        setStatus({ ok: false, error: data.error || "Gateway unavailable" });
        setError(data.error || "Gateway unavailable");
      }
    } catch {
      setStatus({ ok: false, error: "Failed to connect to gateway" });
      setError("Failed to connect to gateway");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[var(--coral-bright)] mx-auto mb-4"></div>
          <p className="text-[var(--text-secondary)]">Connecting to gateway...</p>
        </div>
      </div>
    );
  }

  if (error || !status?.ok) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="text-center max-w-md">
          <div className="text-6xl mb-6">🦞</div>
          <h1 className="text-2xl font-bold mb-4">Gateway Not Connected</h1>
          <p className="text-[var(--text-secondary)] mb-6">
            {error || "Unable to connect to your OpenClaw gateway. Please check your configuration."}
          </p>
          <div className="space-y-4">
            <Link href="/setup" className="btn-primary block">
              Configure Gateway
            </Link>
            <button 
              onClick={refreshStatus}
              className="btn-secondary block w-full"
            >
              Retry Connection
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b border-[var(--border-subtle)]">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-2xl">🦞</span>
              <span className="font-semibold text-lg">OpenClaw</span>
            </Link>
            <span className="px-2 py-1 rounded-full bg-green-900/20 text-green-400 text-xs">
              Connected
            </span>
          </div>
          <nav className="flex items-center gap-4">
            <Link href="/setup" className="text-[var(--text-secondary)] hover:text-[var(--text-primary)]">
              Settings
            </Link>
            <a 
              href="https://docs.openclaw.ai" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              Docs
            </a>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        {/* Status Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <StatusCard
            title="Gateway Status"
            value="Online"
            icon="✓"
            color="green"
          />
          <StatusCard
            title="Version"
            value={status.version || "Unknown"}
            icon="📦"
            color="blue"
          />
          <StatusCard
            title="Active Sessions"
            value={sessions.length.toString()}
            icon="💬"
            color="purple"
          />
        </div>

        {/* Quick Actions */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
          <div className="grid md:grid-cols-4 gap-4">
            <QuickAction
              title="Open Control UI"
              description="Full gateway dashboard"
              icon="🎛️"
              onClick={() => {
                const gatewayUrl = process.env.NEXT_PUBLIC_OPENCLAW_GATEWAY_URL;
                if (gatewayUrl) {
                  window.open(`${gatewayUrl}/openclaw`, "_blank");
                }
              }}
            />
            <QuickAction
              title="View Logs"
              description="Gateway activity logs"
              icon="📋"
              href="/api/proxy/logs"
            />
            <QuickAction
              title="Channels"
              description="Manage messaging channels"
              icon="📱"
              href="/channels"
            />
            <QuickAction
              title="Skills"
              description="Configure capabilities"
              icon="🧩"
              href="/skills"
            />
          </div>
        </section>

        {/* Sessions */}
        <section>
          <h2 className="text-xl font-semibold mb-4">Active Sessions</h2>
          {sessions.length === 0 ? (
            <div className="card p-8 text-center">
              <div className="text-4xl mb-4">💬</div>
              <h3 className="font-semibold mb-2">No Active Sessions</h3>
              <p className="text-[var(--text-secondary)] text-sm">
                Start a conversation with your OpenClaw bot to see sessions here.
              </p>
            </div>
          ) : (
            <div className="card overflow-hidden">
              <table className="w-full">
                <thead className="bg-[var(--bg-elevated)]">
                  <tr>
                    <th className="text-left px-4 py-3 text-sm font-medium text-[var(--text-secondary)]">Name</th>
                    <th className="text-left px-4 py-3 text-sm font-medium text-[var(--text-secondary)]">Channel</th>
                    <th className="text-left px-4 py-3 text-sm font-medium text-[var(--text-secondary)]">Last Active</th>
                    <th className="text-right px-4 py-3 text-sm font-medium text-[var(--text-secondary)]">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {sessions.map((session) => (
                    <tr key={session.id} className="border-t border-[var(--border-subtle)]">
                      <td className="px-4 py-3">{session.name}</td>
                      <td className="px-4 py-3 text-[var(--text-secondary)]">{session.channel}</td>
                      <td className="px-4 py-3 text-[var(--text-secondary)]">{session.lastActive}</td>
                      <td className="px-4 py-3 text-right">
                        <button className="text-[var(--coral-bright)] hover:underline text-sm">
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

function StatusCard({
  title,
  value,
  icon,
  color,
}: {
  title: string;
  value: string;
  icon: string;
  color: "green" | "blue" | "purple";
}) {
  const colorClasses = {
    green: "bg-green-900/20 text-green-400",
    blue: "bg-blue-900/20 text-blue-400",
    purple: "bg-purple-900/20 text-purple-400",
  };

  return (
    <div className="card p-4">
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${colorClasses[color]}`}>
          {icon}
        </div>
        <div>
          <p className="text-[var(--text-secondary)] text-sm">{title}</p>
          <p className="font-semibold">{value}</p>
        </div>
      </div>
    </div>
  );
}

function QuickAction({
  title,
  description,
  icon,
  href,
  onClick,
}: {
  title: string;
  description: string;
  icon: string;
  href?: string;
  onClick?: () => void;
}) {
  const content = (
    <>
      <div className="text-2xl mb-2">{icon}</div>
      <h3 className="font-semibold mb-1">{title}</h3>
      <p className="text-[var(--text-muted)] text-xs">{description}</p>
    </>
  );

  if (href) {
    return (
      <Link href={href} className="card p-4 block text-center">
        {content}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className="card p-4 block text-center w-full text-left">
      {content}
    </button>
  );
}
