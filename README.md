# JoinTrack Pro — Phase 1

Multi-user SaaS foundation for a Telegram join-request tracking platform.

## Phase 1 features
- Public signup and login
- bcrypt password hashing
- Signed HTTP-only session cookie
- Automatic workspace creation for each new account
- Workspace owner membership
- Admin role bootstrap using ADMIN_EMAIL
- PostgreSQL + Prisma schema
- Responsive dashboard
- Dark / light theme toggle

Landing page builder, Telegram bot integration, request tracking and Meta CAPI are later phases. They are not active integrations in Phase 1.

## Stack
- Next.js 15 App Router
- TypeScript
- PostgreSQL
- Prisma 6
- bcryptjs + jose
- Vercel hosting

## Local setup
1. Install Node.js 20.9 or newer.
2. Run npm install.
3. Copy .env.example to .env.
4. Fill DATABASE_URL, DIRECT_URL, AUTH_SECRET, ADMIN_EMAIL and APP_URL.
5. Run npx prisma generate.
6. Run npx prisma db push to create the initial database tables.
7. Run npm run dev.
8. Open http://localhost:3000/register.

Generate AUTH_SECRET with: openssl rand -base64 32.

## Vercel deployment
1. Import this GitHub repository into Vercel.
2. Add the environment variables from .env.example.
3. Use a PostgreSQL provider such as Neon. Use its pooled URL for DATABASE_URL and direct URL for DIRECT_URL when available.
4. Before first deployment, run npx prisma db push locally against the production database, or use a migration workflow.
5. Deploy with the Next.js preset. The build script runs prisma generate && next build.
6. Set APP_URL to the deployed HTTPS URL.

## Admin bootstrap
Set ADMIN_EMAIL to the email address that should receive the ADMIN role. Register using that exact email. Do not expose this environment variable publicly.

## Before public production launch
Add email verification, password reset, rate limiting, CSRF/origin protection, admin route guards and screens, automated tests, monitoring and database backups. Add workspace-scoped authorization to every future data endpoint.
