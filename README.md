# Mal Credit - Standalone Waitlist Page (Philippines Market Pilot)

A standalone, high-converting, mobile-first waitlist landing page built with **Next.js 15 (App Router)**, **Supabase (PostgreSQL)**, **TypeScript**, **Tailwind CSS**, and **Zod validation**, designed to capture early market appetite for **Mal Credit's** lending product launch in the Philippines.

---

## Features & Highlights

- **Mobile-First & High-Performance**: Optimized SSG/SSR page rendering targeting Lighthouse performance scores ≥ 85 on mobile.
- **Postgres / Supabase Integration**: Clean, typed database schema storing full name, email or phone, referral source, market region, timestamp, IP address, and user agent.
- **Robust Validation**: Zod client & server validation ensuring zero silent failures with clear field-level feedback.
- **Zero-Config Local Fallback**: Operates out of the box locally even before Supabase keys are configured.
- **Complete Technical SEO**: Dynamic `/sitemap.xml`, `/robots.txt`, OpenGraph & Twitter cards, and W3C-compliant JSON-LD structured data (`Organization`, `WebPage`, `FinancialProduct`).
- **Interactive Referral Loop**: Instant queue position assignment, unique referral code generation, and 1-click shareable referral link.

---

## 🚀 One-Command Quick Setup

### 1. Clone & Install Dependencies
```bash
npm install
```

### 2. Run Locally
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to test the live waitlist page.

---

## 🔑 Environment Variables

Copy `.env.example` to `.env.local` to connect your Supabase database:

```bash
cp .env.example .env.local
```

### Environment Variable Reference

| Variable | Description | Required / Default |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase Project API URL (e.g., `https://xyz.supabase.co`) | Optional (Uses local fallback if omitted) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public Supabase Anon API Key | Optional |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase Service Role Key for server-side operations | Recommended for production |
| `NEXT_PUBLIC_SITE_URL` | Canonical domain for SEO & referral link sharing | Default: `https://waitlist.malcredit.ph` |

---

## 🗄️ Database Schema & Supabase Migration

The database schema is located in [`supabase/schema.sql`](file:///Users/rizwan/Documents/Elevanware/Career-Mal/Market-waitlist/supabase/schema.sql).

### Table Structure: `public.waitlist_entries`

```sql
CREATE TABLE IF NOT EXISTS public.waitlist_entries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name VARCHAR(255) NOT NULL,
    contact VARCHAR(255) NOT NULL,
    contact_type VARCHAR(20) NOT NULL CHECK (contact_type IN ('email', 'phone')),
    referral_source VARCHAR(100) NOT NULL,
    market VARCHAR(100) NOT NULL,
    ip_address VARCHAR(45) DEFAULT NULL,
    user_agent TEXT DEFAULT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Performance Indexes
CREATE INDEX IF NOT EXISTS idx_waitlist_entries_contact ON public.waitlist_entries (contact);
CREATE INDEX IF NOT EXISTS idx_waitlist_entries_created_at ON public.waitlist_entries (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_waitlist_entries_market ON public.waitlist_entries (market);
```

### Migration Execution Steps
1. Log into your [Supabase Dashboard](https://supabase.com/dashboard).
2. Open the **SQL Editor** tab.
3. Paste the contents of `supabase/schema.sql` and click **Run**.
4. RLS (Row Level Security) policies are automatically configured to allow public anonymous registration while securing administrative data.

---

## 🌐 Live Deployment

### Deploy to Netlify
1. Connect your repository to Netlify.
2. Netlify will detect `netlify.toml`.
3. Set the environment variables in Netlify site settings.
4. Deploy!

### Deploy to Vercel
1. Import project into Vercel.
2. Vercel automatically detects Next.js configuration (`vercel.json`).
3. Add environment variables and click **Deploy**.

---

## 🔍 Technical SEO Checklist

- [x] **Title & Description**: Custom `<title>` and `<meta name="description">` optimized for search queries like "Philippines SME lending waitlist".
- [x] **Structured Data**: Microdata JSON-LD containing `Organization`, `WebPage`, and `FinancialProduct` schema embedded in layout `<head>`.
- [x] **XML Sitemap**: Dynamic sitemap generator at [`/sitemap.xml`](file:///Users/rizwan/Documents/Elevanware/Career-Mal/Market-waitlist/app/sitemap.ts).
- [x] **Robots Directive**: Custom [`/robots.txt`](file:///Users/rizwan/Documents/Elevanware/Career-Mal/Market-waitlist/app/robots.ts).
- [x] **OpenGraph & Twitter Cards**: Complete social media sharing tags.

---

## ⏱️ What I'd Do Next with 2 More Hours

If given 2 additional hours to extend this project, I would implement:

1. **OTP / SMS Verification for PH Mobile Numbers**: Integrate Semaphore or Twilio API to send 4-digit SMS verification codes to Philippines mobile numbers (`+63 9XX`), guaranteeing 100% verified applicant contacts.
2. **Automated Welcome Email & Drip Campaign**: Connect Resend or SendGrid API to immediately trigger a branded welcome email upon signup with a calendar invite for early pilot onboarding.
3. **Viral Referral Leaderboard & Queue Bumping**: Track referral conversions when a new user signs up using `?ref=MAL-XXXX` and automatically bump the referrer up 5 spots in the priority queue.
4. **Admin Analytics Dashboard**: Create a secure `/admin` route protected by Supabase Auth displaying real-time metrics, signup heatmaps by Philippine region (Metro Manila vs Cebu vs Davao), and CSV export for credit underwriting teams.
5. **Interactive Loan Calculator Widget**: Add a lightweight slider allowing visitors to estimate monthly repayments and business savings, driving higher conversion intent prior to signup.
