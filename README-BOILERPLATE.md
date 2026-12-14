# matching-boilerplate

A boilerplate for building matching / marketplace sites, based on neoFreelance.

This archive is a snapshot of the public neoFreelance codebase
(https://github.com/nazimboudeffa/neofreelance, version 0.1.0), repackaged as a
starting point for new matching sites. The matching Figma design
("matching-boilerplate") shows the same homepage with generic placeholders.

## Stack

- Next.js 16 (App Router), React 19, TypeScript
- MongoDB + Mongoose
- NextAuth v5 (Auth.js) — passwordless magic-link sign-in via Nodemailer
- Tailwind CSS + shadcn/ui
- Zod + React Hook Form, Sonner toasts, react-markdown

Node.js >= 20.9.0 is required.

## Install

```bash
npm install
cp .env.template .env.local
# Edit .env.local: MONGODB_URI, NEXTAUTH_URL, AUTH_SECRET, EMAIL_SERVER, EMAIL_FROM
npm run dev
```

Then open http://localhost:3000.

## Environment variables

See `.env.template`:

- `MONGODB_URI` — MongoDB connection string
- `NEXTAUTH_URL` — e.g. http://localhost:3000
- `AUTH_SECRET` — generate a long random secret, never reuse the placeholder
- `EMAIL_SERVER` — SMTP server for magic links
- `EMAIL_FROM` — sender address for magic links

Never commit `.env.local` or any real secret.

## Make it yours

To create a new matching site from this boilerplate, replace the placeholders,
as in the Figma file:

1. Site name — replace `[Site Name]` everywhere (header, hero, "Why Choose",
   testimonials).
2. Domain — replace `[your-domain.com]` in links and metadata.
3. Primary color — `#2563EB` (blue). Change the hero accent and buttons to
   your brand color.
4. Primary dark / text — `#171717`. Background — `#FFFFFF`.
5. Provider type — replace `[providers]` (e.g. freelancers, coaches, tutors,
   drivers).
6. Client type — replace `[clients]` (e.g. businesses, individuals, families).
7. Offer types — replace `[offers]` (e.g. mission, job, service, booking).
8. Currency — set `[currency]` (e.g. EUR, USD) in prices and filters.
9. Logo — replace the `[Site Name]` text in the header with your logo.
10. Testimonials — replace the 3 example cards with real users.
11. Language — this template is in English. Translate the texts if your site
    is in another language.

## What is included

- Public offer listings with search/filter and pagination
- Public profiles (username, skills, rate, bio, links)
- Dashboard: manage your offers and profile
- Magic-link authentication, legal pages (Terms, Privacy), About and docs
  in `doc/` (architecture, data model, API, security, development, roadmap)

## Licence

GNU AGPL — see `LICENSE`.
