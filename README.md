# matching-boilerplate

A starter kit for building **matching / marketplace sites**: publish offers,
browse public profiles, search and filter, and sign in with passwordless magic
links.

The boilerplate is deliberately generic. Branding, domain, vocabulary
(providers, clients, offers), colors and currencies live in a single file:
[`src/lib/site-config.ts`](src/lib/site-config.ts).

## Stack

- Next.js 16 (App Router), React 19, TypeScript
- MongoDB + Mongoose
- NextAuth v5 (Auth.js) — passwordless magic-link sign-in via Nodemailer
- Tailwind CSS + shadcn/ui
- Zod + React Hook Form, Sonner toasts

Node.js `>= 20.9.0` is required.

## Create a new site from this boilerplate

1. **Copy the repository** (do not work directly in the boilerplate):

   ```bash
   git clone <your-boilerplate-repository-url> my-site
   cd my-site
   rm -rf .git
   git init -b main
   ```

2. **Configure the site** in `src/lib/site-config.ts`:

   | Field | What to change |
   | --- | --- |
   | `name`, `shortName` | Your site name |
   | `domain`, `url` | Your domain and absolute URL |
   | `description`, `tagline` | Default metadata and footer tagline |
   | `locale`, `language` | OpenGraph locale and HTML `lang` |
   | `logo` | Wordmark text/colors, or an image in `/public` |
   | `colors` | Primary, light, dark, text and background colors |
   | `provider`, `client`, `offer` | Vocabulary used across the UI |
   | `currency`, `currencies` | Default currency and selectable ones |
   | `links` | GitHub / contact links (hidden when empty) |
   | `analytics` | Optional Plausible configuration (disabled by default) |

3. **Set the environment variables** (see below).

4. **Replace the example content**:
   - `src/app/about/page.tsx`, `src/app/docs/page.tsx`
   - `src/app/privacy-policy/page.tsx`, `src/app/tos/page.tsx`
   - `src/components/Hero.tsx`, `src/components/Testimonials.tsx`
   - `public/` images and `src/assets/` avatars/logos

5. **Install and run**:

   ```bash
   npm install
   cp .env.template .env.local
   # Edit .env.local
   npm run dev
   ```

   Then open http://localhost:3000.

## Environment variables

See [`.env.template`](.env.template):

| Variable | Purpose |
| --- | --- |
| `MONGODB_URI` | MongoDB connection string |
| `NEXTAUTH_URL` | Public URL of the app, e.g. `http://localhost:3000` |
| `AUTH_SECRET` | Long random secret, never reuse the placeholder |
| `EMAIL_SERVER` | SMTP server used to send magic links |
| `EMAIL_FROM` | Sender address for magic links |

Optional public branding overrides: `NEXT_PUBLIC_SITE_NAME`,
`NEXT_PUBLIC_SITE_DOMAIN`, `NEXT_PUBLIC_SITE_URL`,
`NEXT_PUBLIC_SITE_DESCRIPTION`.

Never commit `.env.local` or any real secret.

## What is included

- Public offer listings with search/filter and pagination
- Public profiles (username, skills, rate, bio, links)
- Dashboard to manage your offers and profile
- Magic-link authentication
- Legal pages (Terms, Privacy), About and documentation in `doc/`

## Scripts

| Command | Effect |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Start the production build |
| `npm run lint` | ESLint |

## Deploy

Deploy to any Node-compatible Next.js host (Vercel, Dokploy, Nixpacks,
Railpack, a VPS, etc.). Provide the environment variables listed above and make
sure `engines.node` stays `>=20.9.0` for build providers.

## Documentation

Technical documentation lives in [`doc/`](doc/README.md):
architecture, data model, API, security, development and roadmap.

## Licence

GNU AGPL — see [`LICENSE`](LICENSE).
