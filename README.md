# HouseHunt

House hunting in Nigeria, with every fee upfront.

Pick a state (FCT, Lagos, Kaduna, Rivers) and city (Abuja, Lagos, Kaduna,
Port Harcourt), browse available houses and agents, and see the rent, the
**total package** (rent + caution + service charge + agency/legal) and the
**inspection fee** before contacting anyone. Budgets start from **₦600k**
total package. Colours are subtle, cool and calm (mist / slate-teal).

> ⚠️ Safety: never pay an inspection fee before you have seen the agent and
> the property in person.

## Features

- State → city → area filters, bedrooms, max total-package budget (from
  ₦600k), and search
- Listing cards with house images and a full fee-by-fee breakdown
- Agents section (contact via listing enquiry; real phone/WhatsApp details
  are added when agents register — no invented numbers)
- Add-a-house form for agents/landlords with photo upload preview and
  auto-calculated total package (stored in `localStorage` in this version)
- Shortlist (♥) and inspection requests, stored locally
- Total-package calculator

## Data note

Listings and agents in `lib/data.ts` are **sample/seed data** to demo the
product, with local placeholder images in `public/images/`. Replace them
with verified listings from real agents or a permitted listings source
before launch. Do not publish invented agent phone numbers.

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm start
```

Stack: Next.js 15.5.31, React 19, TypeScript, Tailwind CSS 3.

## Deploy on Vercel

1. Push this repo to GitHub.
2. In Vercel, **Add New → Project**, import the repo (framework preset:
   Next.js; no build settings to change).
3. Add environment variables from `.env.example` if needed, then deploy.

## Daily refresh

`vercel.json` schedules a daily Vercel Cron job (06:00 UTC) that calls
`GET /api/refresh`. That route is currently a **documented stub**: it
returns a status payload and does not fake live scraping results.

To make refresh real, connect a permitted source inside
`app/api/refresh/route.ts`, for example:

- agent/landlord submissions stored in a database (Supabase/Postgres),
- a partner listings API you have rights to use, or
- sources whose terms explicitly allow automated collection.

Set `CRON_SECRET` in Vercel and send it as
`Authorization: Bearer <CRON_SECRET>` (Vercel Cron does this automatically
when `CRON_SECRET` is set) so only the cron job can trigger a refresh.
Then upsert new/changed listings, mark gone ones unavailable, and update
prices/fees — ideally into a database the pages read from, replacing the
seed data in `lib/data.ts`.

## Roadmap ideas

- Database + agent accounts (real listings, photos, phone/WhatsApp)
- Verified-agent badges and inspection-fee escrow guidance
- More states/cities beyond Abuja, Lagos, Kaduna and Port Harcourt
- Map view and saved searches with alerts
