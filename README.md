# HumanVoice Studio — Natural AI Text Humanizer & Short-Video Script Engine

Turn robotic AI-generated articles, essays, and **short-video voiceover scripts** into natural, human-sounding speech.

Built for two synergistic jobs:
1. **Standalone SaaS Product**: Bilingual (EN / 中文) AI text humanizer & detector with freemium quota and Stripe / Lemon Squeezy checkout hooks.
2. **Natural Script Engine for Short-Video Pipelines**: Dedicated `video-script` spoken-rhythm mode and REST API (`POST /api/humanize`) designed to plug directly into automated video generators (e.g., MoneyPrinterTurbo / OpenShorts) so AI voiceovers sound like a real creator talking.

## Key Features
- **🎬 Short-Video Spoken Script Mode (`video-script`)**: Strips stiff essay connectors (*"Furthermore"*, *"In conclusion"*, *"综上所述"*, *"值得注意的是"*), shortens breath groups, and estimates spoken voiceover duration (`~Xs voiceover`).
- **⚡ Zero-Key Local Engine + 35+ AI Providers**: Works out of the box with zero API keys via the built-in local engine, or connect Gemini, OpenAI, Claude, Groq, DeepSeek, or local Ollama in Settings.
- **🌐 Bilingual UI (EN / 中文)**: Instant top-bar language toggle persisted in `localStorage`.
- **💳 Freemium Quota & USD Checkout Ready**: 1,500 free words/day + Creator Credits (\$12 one-time) + Pro Studio (\$19/mo), with Demo Unlock mode locally and hosted Stripe / Lemon Squeezy checkout URLs in production.

## Quick Start

```bash
npm install
npm run dev
```

Open <http://localhost:3000> (or `npx next start -p 3005` after `npm run build`).

## Connect Real USD Payments (Lemon Squeezy / Stripe / Creem)

Copy `.env.example` to `.env.local`:

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.com
NEXT_PUBLIC_CHECKOUT_PRO_URL=https://your-store.lemonsqueezy.com/buy/...
NEXT_PUBLIC_CHECKOUT_CREDITS_URL=https://your-store.lemonsqueezy.com/buy/...
```

Configure your checkout provider's success redirect URL to `https://your-domain.com/?unlocked=pro` (or `?unlocked=credits`). Without checkout URLs set, the upgrade modal runs in **Demo Unlock** mode for local testing.

## Video Pipeline API (For Short-Video Automation)

```bash
curl -X POST http://localhost:3005/api/humanize \
  -H "Content-Type: application/json" \
  -d '{
    "text": "In today'\''s fast-paced digital landscape, AI has revolutionized video creation.",
    "style": "video-script",
    "model": "gemini",
    "apiKey": "YOUR_API_KEY"
  }'
```

## Deploy to Vercel

1. Push this repository to your GitHub account.
2. Import the repo in [Vercel](https://vercel.com) and add your `.env.local` variables.
3. Deploy — `robots.txt` and `sitemap.xml` are generated automatically.

## License & Attribution

MIT License — see [LICENSE](./LICENSE).
Customized and re-packaged on top of the MIT open-source foundation [StealthHumanizer](https://github.com/rudra496/StealthHumanizer).
