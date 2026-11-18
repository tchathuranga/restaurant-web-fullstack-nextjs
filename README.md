# Sri Vihar Website

Public website for the Sri Vihar restaurant: menu, news, promotions, gallery, branches, vacancies and contact forms. Content is managed in the separate dashboard app, which shares this database.

Built with Next.js 16 (App Router), React 19, Tailwind CSS 4, Prisma 7 and MariaDB/MySQL. Form emails are sent through Resend.

## Getting started

```bash
npm install
```

Copy `.env.example` to `.env.local` and fill in the values. The tables are created from the dashboard repo (`npm run db:deploy` there).

```bash
npm run dev
```

Open http://localhost:3000.

## Scripts

| Script | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build (webpack, raised memory limit) |
| `npm start` | Runs the production build through `server.js` (used by cPanel) |
| `npm run lint` | ESLint |

## Project structure

```
prisma/              Schema only; migrations live in the dashboard repo
server.js            Startup file for cPanel's Node.js app runner
src/
  app/               Pages and API routes
    api/             Read-only data endpoints and the three form-email endpoints
  components/        UI, grouped by page (common, home, food-menu, ...)
  constants/         Navigation, built-in branches and subcategory tables
  hooks/             Shared client hooks (branches, menu categories)
  server/            Server-only code: database, mailer, error helper
  services/          Browser-side API calls, all through apiClient.ts
  types/             Shared TypeScript types
  generated/         Prisma client (generated, not committed)
```

Rules of thumb:

- Code in `src/server` must never be imported by a client component.
- Components load data through `src/services` or a hook. The form components post directly to their email endpoint.
- Form emails go through `src/server/mailer.ts`, which escapes visitor input.

## Email

The contact and job forms email `SEND_EMAIL_TO`. If `RESEND_API_KEY` or `SEND_EMAIL_TO` is missing, the forms return an error. Resend only delivers from a verified domain, so set `RESEND_FROM` to an address on a domain you verified there.

## Database

The Prisma schema is duplicated from the dashboard repo. Keep the two copies identical.
