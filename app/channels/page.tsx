"use client";

import Link from "next/link";

const channels = [
  {
    id: "whatsapp",
    name: "WhatsApp",
    icon: "📱",
    description: "Connect via WhatsApp Web (Baileys)",
    status: "available",
    docsUrl: "https://docs.openclaw.ai/channels/whatsapp",
  },
  {
    id: "telegram",
    name: "Telegram",
    icon: "✈️",
    description: "Telegram Bot API integration",
    status: "available",
    docsUrl: "https://docs.openclaw.ai/channels/telegram",
  },
  {
    id: "discord",
    name: "Discord",
    icon: "🎮",
    description: "Discord bot with slash commands",
    status: "available",
    docsUrl: "https://docs.openclaw.ai/channels/discord",
  },
  {
    id: "slack",
    name: "Slack",
    icon: "💼",
    description: "Slack app integration",
    status: "available",
    docsUrl: "https://docs.openclaw.ai/channels/slack",
  },
  {
    id: "imessage",
    name: "iMessage",
    icon: "💬",
    description: "macOS only via BlueBubbles",
    status: "available",
    docsUrl: "https://docs.openclaw.ai/channels/imessage",
  },
  {
    id: "signal",
    name: "Signal",
    icon: "🔒",
    description: "Signal Messenger integration",
    status: "available",
    docsUrl: "https://docs.openclaw.ai/channels/signal",
  },
  {
    id: "matrix",
    name: "Matrix",
    icon: "🔗",
    description: "Matrix protocol support",
    status: "available",
    docsUrl: "https://docs.openclaw.ai/channels/matrix",
  },
  {
    id: "line",
    name: "LINE",
    icon: "🟢",
    description: "LINE Messaging API",
    status: "available",
    docsUrl: "https://docs.openclaw.ai/channels/line",
  },
];

export default function ChannelsPage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b border-[var(--border-subtle)]">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/dashboard" className="flex items-center gap-2">
              <span className="text-2xl">🦞</span>
              <span className="font-semibold text-lg">OpenClaw</span>
            </Link>
            <span className="text-[var(--text-muted)]">/</span>
            <span className="text-[var(--text-secondary)]">Channels</span>
          </div>
          <Link href="/dashboard" className="btn-secondary text-sm">
            Back to Dashboard
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold mb-2">Messaging Channels</h1>
          <p className="text-[var(--text-secondary)] mb-8">
            Configure how OpenClaw connects to your messaging platforms.
          </p>

          <div className="grid md:grid-cols-2 gap-4">
            {channels.map((channel) => (
              <a
                key={channel.id}
                href={channel.docsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="card p-4 flex items-start gap-4"
              >
                <div className="text-3xl">{channel.icon}</div>
                <div className="flex-1">
                  <h3 className="font-semibold mb-1">{channel.name}</h3>
                  <p className="text-[var(--text-secondary)] text-sm mb-2">
                    {channel.description}
                  </p>
                  <span className="inline-flex items-center gap-1 text-xs text-[var(--cyan-bright)]">
                    View setup guide
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </span>
                </div>
              </a>
            ))}
          </div>

          <div className="mt-8 p-6 card bg-[var(--bg-elevated)]">
            <h3 className="font-semibold mb-2">Configure on Gateway</h3>
            <p className="text-[var(--text-secondary)] text-sm mb-4">
              Channel configuration is done on your OpenClaw gateway. Visit your gateway&apos;s 
              setup page to add and configure messaging channels.
            </p>
            <a
              href="https://docs.openclaw.ai/channels"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center gap-2"
            >
              View Channel Documentation
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
