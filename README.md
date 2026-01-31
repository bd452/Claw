# OpenClaw on Vercel

Deploy OpenClaw — your personal AI assistant that actually does things — with a Vercel-hosted frontend.

## Overview

OpenClaw is a powerful AI assistant that can manage your email, calendar, travel bookings, and more through WhatsApp, Telegram, Discord, Slack, or any chat app you use.

This project provides a **Vercel-deployable frontend** that connects to an OpenClaw gateway running on a persistent platform.

### Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         Your Users                               │
│              (WhatsApp, Telegram, Discord, etc.)                │
└─────────────────────────────┬───────────────────────────────────┘
                              │
┌─────────────────────────────▼───────────────────────────────────┐
│                    OpenClaw Gateway                              │
│              (Railway, Render, VPS, Docker)                     │
│                                                                 │
│  • Persistent Node.js server                                    │
│  • WebSocket connections                                        │
│  • State & workspace storage                                    │
│  • Channel integrations                                         │
└─────────────────────────────┬───────────────────────────────────┘
                              │
┌─────────────────────────────▼───────────────────────────────────┐
│                   Vercel Frontend                                │
│                      (This Repo)                                │
│                                                                 │
│  • Dashboard & Control UI                                       │
│  • API proxy routes                                             │
│  • Setup wizard                                                 │
│  • Landing page                                                 │
└─────────────────────────────────────────────────────────────────┘
```

## Quick Start

### Step 1: Deploy the Gateway

First, deploy an OpenClaw gateway on a persistent platform:

#### Option A: Railway (Recommended)

[![Deploy on Railway](https://railway.app/button.svg)](https://railway.com/deploy/clawdbot-railway-template)

1. Click the button above
2. Add a Volume mounted at `/data`
3. Set `SETUP_PASSWORD` and `PORT=8080`
4. Enable HTTP Proxy
5. Open `https://your-app.up.railway.app/setup` to complete setup

#### Option B: Render

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/openclaw/openclaw)

1. Click the button above
2. Set your `SETUP_PASSWORD`
3. Wait for build to complete
4. Open `https://your-app.onrender.com/setup`

#### Option C: Local/VPS Install

```bash
# One-liner install
curl -fsSL https://openclaw.ai/install.sh | bash

# Or via npm
npm i -g openclaw && openclaw onboard

# Or for development (git checkout)
curl -fsSL https://openclaw.ai/install.sh | bash -s -- --install-method git
```

### Step 2: Deploy This Frontend to Vercel

1. Fork or clone this repository
2. Connect to Vercel
3. Set environment variables:

```bash
OPENCLAW_GATEWAY_URL=https://your-gateway.up.railway.app
OPENCLAW_GATEWAY_TOKEN=your-secure-token
```

4. Deploy!

#### One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/openclaw-vercel&env=OPENCLAW_GATEWAY_URL,OPENCLAW_GATEWAY_TOKEN)

#### CLI Deploy

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `OPENCLAW_GATEWAY_URL` | Yes | URL of your OpenClaw gateway |
| `OPENCLAW_GATEWAY_TOKEN` | No | Authentication token for gateway |
| `SETUP_PASSWORD` | No | Password for setup wizard |

## Project Structure

```
├── app/
│   ├── api/
│   │   ├── gateway/          # Gateway connection testing
│   │   ├── health/           # Health check endpoint
│   │   └── proxy/            # Proxy to gateway API
│   ├── dashboard/            # Control dashboard
│   ├── setup/                # Setup wizard
│   ├── page.tsx              # Landing page
│   └── layout.tsx            # Root layout
├── public/
│   └── favicon.svg
├── vercel.json               # Vercel configuration
├── .env.example              # Example environment variables
└── README.md
```

## API Routes

### `GET /api/health`

Health check for the Vercel deployment.

### `POST /api/gateway/test`

Test connection to an OpenClaw gateway.

```json
{
  "gatewayUrl": "https://your-gateway.railway.app",
  "gatewayToken": "optional-token"
}
```

### `* /api/proxy/*`

Proxies all requests to the configured OpenClaw gateway.

## Features

### What OpenClaw Can Do

- **Email Management** - Clear inbox, send emails, manage drafts
- **Calendar** - Schedule meetings, set reminders, check availability
- **Travel** - Flight check-ins, booking management
- **Messaging** - WhatsApp, Telegram, Discord, Slack integration
- **Automation** - Cron jobs, webhooks, scheduled tasks
- **Memory** - Persistent context across conversations
- **Security** - Local data, end-to-end encrypted
- **Skills** - Extensible with custom capabilities

### Supported Channels

- WhatsApp (via Baileys)
- Telegram
- Discord
- Slack
- iMessage (macOS)
- Signal
- Matrix
- LINE
- And more...

## Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Why This Architecture?

OpenClaw is a long-running service that requires:

1. **Persistent WebSocket connections** - For real-time messaging
2. **Persistent state storage** - For memory and configuration
3. **Long-running processes** - For background tasks and automation

Vercel's serverless architecture is optimized for:

1. **Static sites** - Fast global CDN
2. **API routes** - Short-lived serverless functions
3. **Edge functions** - Ultra-low latency responses

This hybrid approach gives you:

- **Vercel's strengths** for the frontend and API proxy
- **Persistent platform** for the actual OpenClaw gateway
- **Best of both worlds** - Fast frontend + reliable backend

## Troubleshooting

### Gateway connection fails

1. Check that your gateway is running and accessible
2. Verify the `OPENCLAW_GATEWAY_URL` is correct
3. Check if authentication is required (`OPENCLAW_GATEWAY_TOKEN`)
4. Try accessing `https://your-gateway/health` directly

### Sessions not loading

1. Ensure the gateway is properly configured
2. Check the gateway logs for errors
3. Verify messaging channels are set up

### Build fails

1. Check Node.js version (requires 18+)
2. Clear npm cache: `npm cache clean --force`
3. Delete `node_modules` and reinstall

## Resources

- [OpenClaw Documentation](https://docs.openclaw.ai)
- [OpenClaw GitHub](https://github.com/openclaw/openclaw)
- [OpenClaw Website](https://openclaw.ai)
- [Railway Deployment Guide](https://docs.openclaw.ai/railway)
- [Render Deployment Guide](https://docs.openclaw.ai/render)

## License

MIT License - see [LICENSE](LICENSE) for details.

---

Built with [OpenClaw](https://openclaw.ai) 🦞
