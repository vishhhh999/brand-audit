# AUDIT — Brand Analysis Tool

AI-powered brand critique tool. Drop a brand name, get a dense structured audit card: visual tone, perceived audience, industry fit, and the gap between signal and intent.

Built with React + Vite. Powered by Claude (Anthropic API). Deployable on Vercel in under 5 minutes.

---

## Setup

### 1. Clone and install

```bash
git clone https://github.com/vishhhh999/brand-audit.git
cd brand-audit
npm install
```

### 2. Environment variables

Create a `.env.local` file in the root:

```
ANTHROPIC_API_KEY=sk-ant-...
```

Get your key from: https://console.anthropic.com

### 3. Run locally

```bash
npm run dev
```

The Vite dev server proxies `/api/*` requests to localhost:3000 where Vercel's CLI handles the serverless function. To test the API locally you need the Vercel CLI:

```bash
npm i -g vercel
vercel dev
```

This runs the full stack locally including the serverless function.

---

## Deploy to Vercel

### Option A: Vercel CLI

```bash
vercel
```

Then add the environment variable in the Vercel dashboard:
- Settings → Environment Variables → `ANTHROPIC_API_KEY`

Or via CLI:

```bash
vercel env add ANTHROPIC_API_KEY
```

### Option B: Vercel Dashboard

1. Push to GitHub
2. Import repo on vercel.com
3. Add `ANTHROPIC_API_KEY` in Settings → Environment Variables
4. Deploy

Build settings (Vercel auto-detects, but if needed):
- Framework: Vite
- Build command: `npm run build`
- Output directory: `dist`

---

## Embedding on portfolio

Once deployed, embed via iframe:

```html
<iframe
  src="https://your-app.vercel.app"
  width="100%"
  height="800"
  style="border: none; border-radius: 12px;"
  title="Brand Audit Tool"
/>
```

---

## Project structure

```
brand-audit/
├── api/
│   └── audit.js          Vercel serverless function (Claude API proxy)
├── src/
│   ├── main.jsx
│   ├── App.jsx + App.module.css + App.css
│   └── components/
│       ├── AuditInput.jsx + .module.css
│       ├── AuditCard.jsx + .module.css
│       └── AuditSection.jsx + .module.css
├── index.html
├── vite.config.js
├── vercel.json
└── package.json
```

---

## Design system

- Background: `#0e0e0e` base, `#151515` surface
- Accent: `#c8b99a` warm gold
- Fonts: Space Grotesk (display), DM Mono (labels, data)
- Motion: spring physics, staggered section entrances

---

## v1 scope decisions

- Stateless — no database, no saved audits
- No auth, no rate limiting (add if making public)
- No PDF export (v2)
- API key is server-side only via Vercel serverless function

---

## Possible v2 additions

- Export audit card as PNG/PDF
- Saved audits history (Supabase)
- Side-by-side brand comparison mode
- Shareable audit URL (slug-based)
