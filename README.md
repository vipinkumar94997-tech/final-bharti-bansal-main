# Dr. Bharti Bansal Neuro Clinic

Standalone production web application built with Next.js 15 App Router, Node.js, PostgreSQL, Prisma, JWT authentication, React, TypeScript, shadcn/ui, and Tailwind CSS.

## Local development

Install Node.js 20+ and dependencies:

```sh
npm install
npm run dev
```

Copy `.env.example` to `.env` before starting. When the configured local PostgreSQL port is unavailable, `npm run dev` automatically starts a persistent embedded PostgreSQL 17 database under `.local-postgres`, applies migrations, seeds required records, and then starts Next.js. If PostgreSQL or the included Docker Compose service is already running, that configured database is used instead.

Change the generated admin credentials and JWT secret before production deployment.

Uploaded files are stored under `public/uploads` by the authenticated Node.js upload route.

## Database

```sh
npm run db:generate
npm run db:migrate
npm run db:seed
```

The initial migration is committed under `prisma/migrations`; the seed creates the administrator and default clinic settings.

## Local development with an external database

Point `DATABASE_URL` at any PostgreSQL instance. The development command applies committed migrations and idempotent seed data before starting Next.js:

```sh
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production

Production requires a reachable PostgreSQL database configured through `DATABASE_URL`; the embedded database is development-only.

Create and run an optimized production build with:

```sh
npm run build
npm run start
```

All required environment variables are documented in `.env.example`.
