# GrowthOS — Architecture Guide

A 13-phase production-grade marketing intelligence SaaS architecture guide,
built as an interactive Next.js app.

## Deploy to Vercel (2 minutes)

### Option A — Vercel CLI (fastest)
```bash
npm i -g vercel
vercel --prod
```
Follow the prompts. Done.

### Option B — GitHub + Vercel Dashboard
1. Push this folder to a GitHub repo:
   ```bash
   git init
   git add .
   git commit -m "initial"
   gh repo create growthOS-architecture --public --push --source=.
   ```
2. Go to https://vercel.com/new
3. Import the repo → click Deploy
4. Live in ~60 seconds

## Run locally
```bash
npm install
npm run dev
# → http://localhost:3000
```

## Structure
```
├── app/
│   ├── layout.tsx        # Root layout with fonts
│   └── page.tsx          # Entry point
├── components/
│   └── GrowthOSDoc.jsx   # Full 13-phase architecture guide
├── package.json
└── vercel.json
```
