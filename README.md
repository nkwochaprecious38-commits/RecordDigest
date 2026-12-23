# RecordDigest

Next.js + Supabase application for digesting medical records: matters, record uploads, chronology, charge totals, demand drafts and record Q&A.

## What's here
- Public site modelled on the design reference's layout: home, 8 product pages, agent, mass torts, why, about, customers, pricing, security, integrations, support, careers, 4 guides, privacy and terms.
- App: intake, matters, record upload, AI digest (chronology, charges, diagnoses, gaps), drafts, record Q&A, lien ledger, billing, settings.

## Not built
- The reference's blog, webinar, whitepaper, press, event and customer-story archives.
- Phone/SMS intake agents, email inbox ingestion, case management integrations, public API, team/organisation accounts, notifications.
- The hero uses an original illustration; drop in a licensed photo if you want one (components/site/Art.tsx).

## Before launch
- Privacy policy and terms are plain drafts; have them reviewed.
- No HIPAA business associate agreement or SOC 2 certification is claimed. Do not upload protected health information until your obligations (including with Supabase, Google and your host) are covered.
- Plan names and monthly run limits (lib/plans.ts and rd_reserve_run in the SQL) are defaults to adjust.
- The Stripe links are test-mode links; swap in live ones and match the webhook secret.
- Set NEXT_PUBLIC_SUPPORT_EMAIL to show a contact address on the support page.

## Setup
1. `npm install`, then copy `.env.example` to `.env.local` and fill it in.
2. Supabase > SQL Editor: run `supabase/migrations/0001_init.sql`, then `0002_grants.sql`, once each.
3. Supabase > Authentication > URL Configuration: set the Site URL and add `<site>/auth/callback` to the redirect URLs (password reset needs this).
4. Stripe: add a webhook to `<site>/api/stripe/webhook` for `checkout.session.completed`, `checkout.session.async_payment_succeeded` and `customer.subscription.deleted`.
5. `npm run dev`

## Deploying on Hostinger
Use a plan with Node.js web apps (Node 22 (select it in the build settings)). Import this repository, set the variables from `.env.example`, build with `npm run build` and start with `npm start`. `NEXT_PUBLIC_*` values are read at build time.
