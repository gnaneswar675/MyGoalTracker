# TCS NQT 2027 – Complete 60-Day Preparation Tracker

A production-ready Next.js 16 App Router preparation platform covering all 12 sprints (60 days) of TCS NQT 2027 syllabus with Clerk authentication, Supabase PostgreSQL persistence, Recharts analytics, interactive MCQs, Java coding drills, and mock test tracking—all inside a single landing page (`/`), with `/sign-in` and `/sign-up` for authentication.

## Quick Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Add your Clerk and Supabase keys to `.env`:
   - `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
   - `CLERK_SECRET_KEY`
   - `NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in`
   - `NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up`
   - `NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/`
   - `NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/`
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` (server-only)

3. **Run Supabase Migration:**
   Execute `supabase/migrations/001_initial_schema.sql` in your Supabase SQL Editor.

4. **Seed the 60-Day Syllabus:**
   ```bash
   npm run seed
   ```

5. **Run Development Server:**
   ```bash
   npm run dev
   ```

## Vercel Deployment
Push to GitHub, import into Vercel, add the environment variables from `.env` (never expose `SUPABASE_SERVICE_ROLE_KEY` as `NEXT_PUBLIC_`), and deploy.
