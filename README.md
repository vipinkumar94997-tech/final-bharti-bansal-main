# Dr. Bharti Bansal Neuro Clinic

Standalone production web application built with Next.js 15 App Router, Node.js, PostgreSQL, Prisma, JWT authentication, React, TypeScript, shadcn/ui, and Tailwind CSS.

## Local development

Install Node.js 20+ and PostgreSQL 17+, or use the included Docker Compose service:

```sh
npm install
docker compose up -d postgres
npm run db:migrate
npm run db:seed
npm run dev
```

Copy `.env.example` to `.env` before starting. The default values work with the included local PostgreSQL container. Change the generated admin credentials and JWT secret before production deployment.

Uploaded files are stored under `public/uploads` by the authenticated Node.js upload route.

## Database

```sh
npm run db:generate
npm run db:migrate
npm run db:seed
```

The initial migration is committed under `prisma/migrations`; the seed creates the administrator and default clinic settings.

## Local development without Docker

Point `DATABASE_URL` at any PostgreSQL instance, then run:

```sh
npm install
npm run db:migrate
npm run db:seed
npm run dev
```

Open `http://localhost:3000`.

## Production

Create and run an optimized production build with:

```sh
npm run build
npm run start
```

All required environment variables are documented in `.env.example`.
