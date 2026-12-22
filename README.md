# RecordDigest

Next.js + Supabase application for digesting medical records: matters, record uploads, chronology, charge totals, demand drafts and record Q&A.

**Status:** application core only. The public marketing site, built against the design reference, is not done yet.

## Setup
1. `npm install`, then copy `.env.example` to `.env.local` and fill it in.
2. Supabase > SQL Editor: run `supabase/migrations/0001_init.sql` once.
3. Supabase > Authentication > URL Configuration: set the Site URL and add `<site>/auth/callback` to the redirect URLs (password reset needs this).
4. Stripe: add a webhook to `<site>/api/stripe/webhook` for `checkout.session.completed`, `checkout.session.async_payment_succeeded` and `customer.subscription.deleted`.
5. `npm run dev`

## Deploying on Hostinger
Use a plan with Node.js web apps (Node 20 or later). Import this repository, set the variables from `.env.example`, build with `npm run build` and start with `npm start`. `NEXT_PUBLIC_*` values are read at build time.
