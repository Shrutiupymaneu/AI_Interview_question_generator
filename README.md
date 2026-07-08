# Prompted — AI Interview Question Generator

Pick a track (Frontend, React, Java, Python), work through interview questions one at a time, and flip the card to reveal the answer whenever you're ready. Fully client-side — no backend, no API key.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Deploy to Vercel

```bash
npm i -g vercel
vercel --prod
```

Or import the repo at [vercel.com/new](https://vercel.com/new) — Vite is auto-detected, no config needed.

## Stack

React + Vite. Question bank lives in `src/data/questions.js`.