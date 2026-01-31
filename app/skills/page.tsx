"use client";

import Link from "next/link";

const skills = [
  {
    id: "browser",
    name: "Browser",
    icon: "🌐",
    description: "Web browsing and automation",
    category: "Core",
  },
  {
    id: "email",
    name: "Email",
    icon: "📧",
    description: "Gmail and email management",
    category: "Productivity",
  },
  {
    id: "calendar",
    name: "Calendar",
    icon: "📅",
    description: "Google Calendar integration",
    category: "Productivity",
  },
  {
    id: "exec",
    name: "Command Execution",
    icon: "⚡",
    description: "Run system commands",
    category: "Core",
  },
  {
    id: "memory",
    name: "Memory",
    icon: "🧠",
    description: "Persistent context and recall",
    category: "Core",
  },
  {
    id: "cron",
    name: "Scheduled Tasks",
    icon: "⏰",
    description: "Cron jobs and automation",
    category: "Automation",
  },
  {
    id: "webhooks",
    name: "Webhooks",
    icon: "🔗",
    description: "HTTP hooks and integrations",
    category: "Automation",
  },
  {
    id: "firecrawl",
    name: "Firecrawl",
    icon: "🔥",
    description: "Advanced web scraping",
    category: "Tools",
  },
  {
    id: "perplexity",
    name: "Perplexity",
    icon: "🔍",
    description: "AI-powered search",
    category: "Tools",
  },
  {
    id: "brave-search",
    name: "Brave Search",
    icon: "🦁",
    description: "Privacy-focused search",
    category: "Tools",
  },
];

const categories = ["Core", "Productivity", "Automation", "Tools"];

export default function SkillsPage() {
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
            <span className="text-[var(--text-secondary)]">Skills</span>
          </div>
          <Link href="/dashboard" className="btn-secondary text-sm">
            Back to Dashboard
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold mb-2">Skills</h1>
          <p className="text-[var(--text-secondary)] mb-8">
            OpenClaw capabilities that extend what your assistant can do.
          </p>

          {categories.map((category) => (
            <section key={category} className="mb-8">
              <h2 className="text-lg font-semibold mb-4 text-[var(--text-secondary)]">{category}</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {skills
                  .filter((skill) => skill.category === category)
                  .map((skill) => (
                    <div key={skill.id} className="card p-4 flex items-start gap-4">
                      <div className="text-2xl">{skill.icon}</div>
                      <div className="flex-1">
                        <h3 className="font-semibold mb-1">{skill.name}</h3>
                        <p className="text-[var(--text-secondary)] text-sm">
                          {skill.description}
                        </p>
                      </div>
                    </div>
                  ))}
              </div>
            </section>
          ))}

          <div className="mt-8 p-6 card bg-[var(--bg-elevated)]">
            <h3 className="font-semibold mb-2">ClawHub - Community Skills</h3>
            <p className="text-[var(--text-secondary)] text-sm mb-4">
              Discover and install community-created skills from ClawHub to extend 
              your OpenClaw&apos;s capabilities.
            </p>
            <div className="flex gap-4">
              <a
                href="https://clawhub.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center gap-2"
              >
                Visit ClawHub
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
              <a
                href="https://docs.openclaw.ai/tools/skills"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary inline-flex items-center gap-2"
              >
                Skill Documentation
              </a>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
