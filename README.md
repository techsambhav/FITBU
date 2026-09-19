# FitBU

**Train Smarter. Beat The Crowd.**

The AI-powered fitness platform built exclusively for **Bennett University** students.
Live gym occupancy, crowd prediction, QR check-in, and full workout + nutrition tracking —
in one premium, Apple-Fitness-grade app.

---

## ✨ Features

| Area | What it does |
| --- | --- |
| **Live crowd** | Real-time occupancy for both campus gyms, ticking every minute with animated progress rings and crowd levels (Very Low → Very Busy). |
| **AI prediction** | Forecasts occupancy Now / +30 min / +1 hr, best time to visit, expected peak, and a confidence score — from an hourly-profile model weighted by weekday. |
| **AI recommendation** | Picks the single best gym + arrival time right now. |
| **QR check-in** | Scan to check in (occupancy +1, live workout timer), scan to check out (occupancy −1, session saved). Persists across reloads. |
| **Home dashboard** | Greeting, streak, fitness score ring, weight/protein/water/steps tiles, both live gym cards. |
| **Workout tracker** | Plans, exercises, sets/reps/rest/weights, PRs, and session history. |
| **Nutrition** | Macro rings, interactive water tracker, and today's **mess menu** you can log from in two taps. |
| **Analytics** | Weekly workout minutes, weight trend, protein bars, and a workout heatmap. |
| **Profile** | Body metrics, BMI, goal, achievements. |
| **Admin** | Dashboard, live occupancy, peak-hours chart, QR generator, mess-menu editor, and a Zomato-style push composer with live preview. |
| **Auth gate** | Restricted to `@bennett.edu.in` — no public signup. |

## 🎨 Design

Premium dark theme (`#050505`) with deep-crimson accents, glassmorphism, ambient red glow,
28–32px rounded cards, and spring-based motion throughout. Fonts: Space Grotesk (display),
Inter (body), JetBrains Mono (dot-matrix numbers).

## 🧱 Tech stack

- **Next.js 16** (App Router, Turbopack) · **React 19** · **TypeScript**
- **Tailwind CSS v4** (CSS-first theme tokens)
- **Framer Motion** — spring animations, page transitions, count-ups
- **Recharts** — all data visualizations
- **Zustand** — persisted live-session state
- **Lucide** — icons
- **Supabase** — schema & auth model ready to connect (see below)
- **PWA** — installable manifest + theming

## 🚀 Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3500](http://localhost:3500).

- `/` — landing page
- `/login` — Bennett email auth gate
- `/app` — the student app (home, gyms, workout, nutrition, analytics, profile, scan)
- `/admin` — admin panel

## 🔌 Mock data → Supabase

The app ships with a rich **mock data layer** so it runs instantly with zero config.
Everything is structured to swap to Supabase without touching UI components:

- **Types** live in [`src/lib/types.ts`](src/lib/types.ts) and mirror the SQL schema exactly.
- **Data services** live in [`src/lib/mock/`](src/lib/mock) — `gyms.ts` (crowd engine,
  occupancy, forecast, recommendation) and `data.ts` (user, nutrition, workouts, mess, etc.).
- The **live-session store** is [`src/lib/store/session.ts`](src/lib/store/session.ts).

To go live:

1. Create a Supabase project and run [`supabase/schema.sql`](supabase/schema.sql)
   (tables, RLS, the `@bennett.edu.in` enforcement trigger, and the two seeded gyms).
2. Copy `.env.example` → `.env.local` and add your project URL + anon key.
3. Replace the mock service function bodies with Supabase queries/`realtime` subscriptions —
   the return shapes already match, so the React components stay unchanged.

## 📁 Structure

```
src/
  app/                 # routes (landing, login, /app/*, /admin)
  components/
    ui/                # Card, ProgressRing, Button, AnimatedNumber, …
    home/ gym/ landing/ charts/ admin/ shell/
  lib/
    types.ts           # domain types (== SQL schema)
    mock/              # gyms.ts (crowd AI), data.ts
    store/             # zustand session store
    live.ts hooks.ts utils.ts
supabase/schema.sql    # production Postgres schema + RLS
```

---

Built for students, by students. 🏋️
