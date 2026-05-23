# CraftdIn App

This folder now contains two things:

- The original static HTML prototype files.
- A new Next.js + Supabase app scaffold in `app/`, `components/`, `lib/`, and `supabase/`.

## Setup

1. Install Node.js from https://nodejs.org if `npm` is not available on your computer.
2. Copy `.env.example` to `.env.local`.
3. Put your Supabase values into `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_public_key
```

4. Open Supabase, go to SQL Editor, paste `supabase/schema.sql`, and run it.
5. Install and run:

```bash
npm install
npm run dev
```

6. Open `http://localhost:3000`.

## How submissions work

- Server submissions go to `server_listings`.
- Talent submissions go to `talent_profiles`.
- Hiring submissions go to `hiring_posts`.
- New submissions are saved with `status = pending`.
- Public pages only show records where `status = approved`.
- To publish a listing, change its `status` to `approved` in Supabase.

## Current MVP scope

Included:

- Supabase login/register
- Database-backed server submissions
- Database-backed talent profile submissions
- Database-backed hiring post submissions
- Public approved listing browsers
- Dashboard entry point
- Row-level security policies

Not yet included:

- Image upload storage
- In-app admin approval dashboard
- Messaging
- Reviews/reputation submissions
- Payments/escrow integration
