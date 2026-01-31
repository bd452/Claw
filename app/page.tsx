import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <header className="container mx-auto px-6 py-16 text-center">
        <div className="mb-8">
          <LobsterIcon />
        </div>
        <h1 className="text-5xl font-bold mb-4">
          <span className="gradient-text">OpenClaw</span> on Vercel
        </h1>
        <p className="text-xl text-[var(--text-secondary)] max-w-2xl mx-auto mb-8">
          Deploy your personal AI assistant that actually does things. 
          Clears your inbox, sends emails, manages your calendar, and more.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link href="/setup" className="btn-primary inline-flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Get Started
          </Link>
          <a 
            href="https://github.com/openclaw/openclaw" 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn-secondary inline-flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
            GitHub
          </a>
          <a 
            href="https://docs.openclaw.ai" 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn-secondary inline-flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
            Documentation
          </a>
        </div>
      </header>

      {/* Architecture Overview */}
      <section className="container mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold mb-8 text-center">
          <span className="text-[var(--coral-bright)]">&#x27E9;</span> Deployment Architecture
        </h2>
        <div className="max-w-4xl mx-auto">
          <div className="card p-6 mb-6">
            <h3 className="text-xl font-semibold mb-4 text-[var(--cyan-bright)]">How It Works</h3>
            <p className="text-[var(--text-secondary)] mb-4">
              OpenClaw is a long-running Node.js gateway service that requires persistent WebSocket 
              connections and state storage. While Vercel excels at serverless deployments, OpenClaw 
              needs a persistent runtime.
            </p>
            <p className="text-[var(--text-secondary)]">
              This deployment provides a <strong className="text-[var(--text-primary)]">hybrid approach</strong>: 
              a Vercel-hosted frontend that connects to an OpenClaw gateway running on a persistent platform.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="card p-6">
              <div className="text-3xl mb-4">🌐</div>
              <h4 className="text-lg font-semibold mb-2">Vercel Frontend</h4>
              <ul className="text-[var(--text-secondary)] space-y-2 text-sm">
                <li>• Dashboard & Control UI</li>
                <li>• API proxy routes</li>
                <li>• Static assets & landing page</li>
                <li>• Setup wizard interface</li>
              </ul>
            </div>
            <div className="card p-6">
              <div className="text-3xl mb-4">🦞</div>
              <h4 className="text-lg font-semibold mb-2">Gateway Backend</h4>
              <ul className="text-[var(--text-secondary)] space-y-2 text-sm">
                <li>• Persistent Node.js server</li>
                <li>• WebSocket connections</li>
                <li>• State & workspace storage</li>
                <li>• Channel integrations</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Deployment Options */}
      <section className="container mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold mb-8 text-center">
          <span className="text-[var(--coral-bright)]">&#x27E9;</span> Choose Your Gateway Host
        </h2>
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <DeploymentCard
            title="Railway"
            description="One-click deploy with browser-based setup wizard"
            icon="🚂"
            link="https://railway.com/deploy/clawdbot-railway-template"
            recommended
          />
          <DeploymentCard
            title="Render"
            description="Infrastructure as code with Blueprint deployment"
            icon="🎨"
            link="https://render.com/deploy?repo=https://github.com/openclaw/openclaw"
          />
          <DeploymentCard
            title="Docker"
            description="Self-hosted on any VPS with Docker support"
            icon="🐳"
            link="https://docs.openclaw.ai/vps"
          />
        </div>
      </section>

      {/* Quick Setup */}
      <section className="container mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold mb-8 text-center">
          <span className="text-[var(--coral-bright)]">&#x27E9;</span> Quick Setup
        </h2>
        <div className="max-w-3xl mx-auto">
          <div className="card p-6 mb-6">
            <h3 className="text-lg font-semibold mb-4">1. Deploy Gateway</h3>
            <p className="text-[var(--text-secondary)] mb-4">
              First, deploy the OpenClaw gateway to a persistent platform:
            </p>
            <pre className="text-sm">
              <code>{`# One-liner install (local/VPS)
curl -fsSL https://openclaw.ai/install.sh | bash

# Or via npm
npm i -g openclaw && openclaw onboard

# Or for development
curl -fsSL https://openclaw.ai/install.sh | bash -s -- --install-method git`}</code>
            </pre>
          </div>

          <div className="card p-6 mb-6">
            <h3 className="text-lg font-semibold mb-4">2. Configure Gateway URL</h3>
            <p className="text-[var(--text-secondary)] mb-4">
              Set your gateway URL in the environment variables:
            </p>
            <pre className="text-sm">
              <code>{`# In Vercel Dashboard or .env.local
OPENCLAW_GATEWAY_URL=https://your-gateway.railway.app
OPENCLAW_GATEWAY_TOKEN=your-secure-token`}</code>
            </pre>
          </div>

          <div className="card p-6">
            <h3 className="text-lg font-semibold mb-4">3. Deploy to Vercel</h3>
            <p className="text-[var(--text-secondary)] mb-4">
              Deploy this frontend to Vercel:
            </p>
            <pre className="text-sm">
              <code>{`# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod`}</code>
            </pre>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold mb-8 text-center">
          <span className="text-[var(--coral-bright)]">&#x27E9;</span> What OpenClaw Can Do
        </h2>
        <div className="grid md:grid-cols-4 gap-6 max-w-5xl mx-auto">
          <FeatureCard icon="📧" title="Email Management" description="Clear inbox, send emails, manage drafts" />
          <FeatureCard icon="📅" title="Calendar" description="Schedule meetings, set reminders" />
          <FeatureCard icon="✈️" title="Travel" description="Flight check-ins, booking management" />
          <FeatureCard icon="💬" title="Messaging" description="WhatsApp, Telegram, Discord, Slack" />
          <FeatureCard icon="🔧" title="Automation" description="Cron jobs, webhooks, scheduled tasks" />
          <FeatureCard icon="🧠" title="Memory" description="Persistent context across conversations" />
          <FeatureCard icon="🔒" title="Security" description="Local data, end-to-end encrypted" />
          <FeatureCard icon="🎨" title="Skills" description="Extensible with custom capabilities" />
        </div>
      </section>

      {/* Footer */}
      <footer className="container mx-auto px-6 py-8 text-center border-t border-[var(--border-subtle)]">
        <p className="text-[var(--text-muted)]">
          Built with OpenClaw by the community. 
          <a href="https://github.com/openclaw/openclaw" className="text-[var(--coral-bright)] ml-1 hover:underline">
            View on GitHub
          </a>
        </p>
      </footer>
    </div>
  );
}

function LobsterIcon() {
  return (
    <svg width="80" height="80" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="lobster-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ff4d4d" />
          <stop offset="100%" stopColor="#991b1b" />
        </linearGradient>
      </defs>
      <path d="M60 10 C30 10 15 35 15 55 C15 75 30 95 45 100 L45 110 L55 110 L55 100 C55 100 60 102 65 100 L65 110 L75 110 L75 100 C90 95 105 75 105 55 C105 35 90 10 60 10Z" fill="url(#lobster-gradient)" />
      <path d="M20 45 C5 40 0 50 5 60 C10 70 20 65 25 55 C28 48 25 45 20 45Z" fill="url(#lobster-gradient)" />
      <path d="M100 45 C115 40 120 50 115 60 C110 70 100 65 95 55 C92 48 95 45 100 45Z" fill="url(#lobster-gradient)" />
      <path d="M45 15 Q35 5 30 8" stroke="#ff4d4d" strokeWidth="2" strokeLinecap="round" />
      <path d="M75 15 Q85 5 90 8" stroke="#ff4d4d" strokeWidth="2" strokeLinecap="round" />
      <circle cx="45" cy="35" r="6" fill="#050810" />
      <circle cx="75" cy="35" r="6" fill="#050810" />
      <circle cx="46" cy="34" r="2" fill="#00e5cc" />
      <circle cx="76" cy="34" r="2" fill="#00e5cc" />
    </svg>
  );
}

function DeploymentCard({ 
  title, 
  description, 
  icon, 
  link, 
  recommended = false 
}: { 
  title: string; 
  description: string; 
  icon: string; 
  link: string; 
  recommended?: boolean;
}) {
  return (
    <a 
      href={link} 
      target="_blank" 
      rel="noopener noreferrer" 
      className="card p-6 block relative"
    >
      {recommended && (
        <span className="absolute top-3 right-3 text-xs bg-[var(--coral-bright)] text-white px-2 py-1 rounded-full">
          Recommended
        </span>
      )}
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-[var(--text-secondary)] text-sm">{description}</p>
    </a>
  );
}

function FeatureCard({ 
  icon, 
  title, 
  description 
}: { 
  icon: string; 
  title: string; 
  description: string; 
}) {
  return (
    <div className="card p-4 text-center">
      <div className="text-2xl mb-2">{icon}</div>
      <h4 className="font-semibold mb-1">{title}</h4>
      <p className="text-[var(--text-muted)] text-xs">{description}</p>
    </div>
  );
}
