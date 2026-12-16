# RECAST — "Pot for pot. Lead out."

Multi-page website for **RECAST**, a pot-for-pot exchange that takes lead out of cooking pots, starting in Kumasi, Ghana. Built for the Abu Dhabi University College of Business *BBA Future Leaders Challenge 2026–2027*.

## Run it

```bash
cd recast
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve the build
```

Deploy `dist/` to any static host. It uses clean URLs (`/the-problem`, `/pitch`…), so the host must send unknown paths to `index.html`. `public/_redirects` (Netlify) and `vercel.json` (Vercel) already do this. For GitHub Pages, copy `dist/index.html` to `dist/404.html`.

## Stack

React 18 + Vite + TypeScript · Tailwind CSS v4 · React Router · Framer Motion · GSAP ScrollTrigger + Lenis · React Three Fiber + drei (3D pot and globe, lazy-loaded) · Lucide icons · self-hosted fonts (Anton, Inter, JetBrains Mono).

## Pages

| Path | Page | Signature moment |
| --- | --- | --- |
| `/` | Home | 3D pot hero (lead seeps into food, pot recasts), Swab Test, scroll-driven Loop with the dark→light shift, mini globe |
| `/the-problem` | The Problem | Scrollytelling chapters, dot-matrix world map |
| `/how-it-works` | How It Works | Horizontal 5-step journey, FAQ |
| `/families` | For Families | "What's your pot worth?" scale, booking form |
| `/schools` | For Schools | Kitchen whose pots flip pink→green on scroll |
| `/pot-makers` | Maker Programme | Before/after workshop slider |
| `/partners` | Funders & Partners | Animated revenue bento |
| `/impact` | Impact | Pilot-target dashboard, impact calculator, city→world zoom |
| `/global` | Where we're going | Interactive 3D globe roadmap, Exchange-in-a-box |
| `/verify` | Verify a pot | Certificate print + seal stamp (demo codes `RC-24-0001`…`0003`) |
| `/research` | Research | Filterable source library + 3 Field Notes (`/research/:slug`) |
| `/about`, `/contact` | About, Contact | Team placeholders, tabbed forms |
| `/pitch` | Pitch ("For judges") | Full-screen 3:00 auto-advancing presentation (← → keys, Space pauses, F full screen) |

## Where to edit

- **Sources (all 17 facts):** `src/data/sources.ts`. Every `[n]` marker on the site and the Sources drawer read from here.
- **Demo certificates, pilot targets, calculator assumptions:** `src/data/demo.ts`.
- **Countries on the maps / roadmap phases:** `src/data/geo.ts`.
- **Field Notes articles:** `src/data/notes.ts`.
- **Team names and roles:** `src/pages/About.tsx` (`[Name]`, `[Role]` placeholders).
- **Pitch slides and timings:** `SLIDES` in `src/pages/Pitch.tsx`.
- **Colours, type scale, motion tokens:** `src/styles/index.css`.

The dot-matrix map data is generated from Natural Earth (`world-atlas`) with `npm run gen:map`.

## Honesty rules built in

- No statistic appears that isn't one of the 17 sourced facts.
- Illustrative stories, demo data, estimates, pilot targets, assumptions and planned phases are all labelled on the page.
- Partner organisations are named in text only, as "partners we aim to work with". No logos.
- All forms are front-end demos and say so ("Demo form: nothing is sent yet").
- Maps only highlight countries a source names directly.

## Accessibility & performance

- Respects `prefers-reduced-motion` (no smooth scroll, instant fades, static 2D pot and flat map instead of WebGL).
- Low-power devices and devices without WebGL get the same static fallbacks.
- Skip link, visible focus states, keyboard-operable swab test / slider / pitch, alt text and ARIA labels on illustrations.
- 3D code is split into its own lazily-loaded chunks.
