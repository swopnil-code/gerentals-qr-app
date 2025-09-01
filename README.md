# GE Rentals QR Starter (Next.js + Supabase + SendGrid)

## Quick start
1. Create a Supabase project. Run the SQL in `supabase/schema.sql`. Upload manuals/photos to the `equipment-docs` bucket.
2. Import this repo to Vercel. Set env vars from `.env.example`. Deploy.
3. Visit `/unit/haulotte-1930e-unit-12` after seeding the sample row (included in the SQL).

## Local dev
```bash
npm i
cp .env.example .env.local
npm run dev
```

## Routes
- `GET /unit/[slug]` – public machine page (QR target)
- `POST /api/offhire` – create off-hire request, email per-equipment recipients
- `POST /api/service` – create service request, email per-equipment recipients

**Note:** API routes and server components use the Supabase service role on the server only. Do not expose it to the client.
