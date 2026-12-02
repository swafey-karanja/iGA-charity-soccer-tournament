# iGA Charity Tournament 2027 — Next.js + Tailwind

Starter implementation of the iGA Charity Tournament 2027 one-page design.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Design

`index.html` in the project root is the approved design. The Next.js app reproduces it section by section:
Header, Hero (photo), Countdown, About, Teams, Causes, Our story (2026 legacy), Gallery, Partners, Partnerships call to action, Footer.

## Stack

- **Next.js 16** (App Router, TypeScript) · **Tailwind CSS v4**
- **next/font**: Anton (headlines), Barlow Condensed (display), Barlow (text)

## Where things live

| What | File |
| --- | --- |
| Dates, venue, email, nav | `src/content/event.ts` |
| Teams, causes, partner types, gallery photos | `src/content/*.ts` |
| Colour and font tokens and shared classes (`.wrap`, `.band`, `.btn`, `.eyebrow`, `.head`, `.split`, `.tag`, `.pill`, `.mark`) | `src/app/globals.css` |
| Section-specific styles | Tailwind classes in each component |
| Page sections | `src/components/sections/*.tsx` |
| Countdown (client) | `src/components/Clock.tsx` |
| Photos | `public/img/` |
